import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMarketData } from "./useMarketData";

export interface FundingHistoryData {
  market: string;
  size: number;
  action: string;
  fee_amount: number;
  transaction_unix_ms: number;
  is_rebate: boolean;
}

export interface SimplifiedFundingHistory extends FundingHistoryData {
  pair: string | null;
}

export interface WebSocketFundingHistoryDataResponse {
  topic: string;
  trade: FundingHistoryData;
}

export const useFundingHistory = (limit = 50) => {
  const [wsConnected, setWsConnected] = useState(false);
  const { data: marketsData } = useMarketData();
  const [fundingHistory, setFundingHistory] = useState<SimplifiedFundingHistory[]>([]);
  const [connectionAttempts, setConnectionAttempts] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(null);

  const userAddress =
    "0xa433bd7d95818679cc3de85d7bd67314433e1db04ac5fa585e215a8145c8b865";
  const topic = `user_funding_rate_history:${userAddress}`;

  // Add pair to a funding history item using the latest marketsData
  const addPairToFunding = useCallback((funding: FundingHistoryData) => {
    const marketInfo = marketsData?.find(
      (m) => m.market_addr?.toLowerCase() === funding.market.toLowerCase()
    );
    return { ...funding, pair: marketInfo?.pair ?? null };
  }, [marketsData]);

  // Fetch funding history with useQuery
  const {
    data: fetchedFunding,
    isLoading: loading,
    error: queryError,
  } = useQuery({
    queryKey: ["fundingHistory", userAddress, limit],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        user: userAddress,
        limit: limit.toString(),
      });

      const response = await fetch(
        `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/funding_rate_history?${queryParams}`
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const fundingHistoryData: FundingHistoryData[] = await response.json();
      return fundingHistoryData;
    },
    staleTime: 30000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: false,
  });

  const error = queryError instanceof Error ? queryError.message : null;

  // Initialize fundingHistory from fetched data
  useEffect(() => {
    if (fetchedFunding) {
      setFundingHistory(fetchedFunding.map(addPairToFunding));
    }
  }, [fetchedFunding, addPairToFunding]);

  // Add new funding from WebSocket
  const addNewFunding = useCallback((newFunding: FundingHistoryData) => {
    setFundingHistory((prev) => {
      const updated = [addPairToFunding(newFunding), ...prev].slice(0, limit);
      return updated;
    });
  }, [limit, addPairToFunding]);

  // Connect to WebSocket
  const connectWebSocket = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (wsRef.current?.readyState === WebSocket.OPEN) return;
    if (wsRef.current) wsRef.current.close();

    setConnectionAttempts((prev) => prev + 1);

    const websocket = new WebSocket(
      "wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/"
    );

    websocket.onopen = () => {
      console.log("Funding WebSocket connected");
      setWsConnected(true);
      setConnectionAttempts(0);
      websocket.send(JSON.stringify({ Subscribe: { topic } }));
    };

    websocket.onmessage = (event) => {
      try {
        const data: WebSocketFundingHistoryDataResponse = JSON.parse(event.data);
        if (data.topic === topic && data.trade) addNewFunding(data.trade);
      } catch (err) {
        console.error("WebSocket message parse error:", err);
      }
    };

    websocket.onclose = (event) => {
      console.log("Funding WebSocket disconnected:", event.code, event.reason);
      setWsConnected(false);

      if (event.code !== 1000 && connectionAttempts < 5) {
        reconnectTimeoutRef.current = setTimeout(connectWebSocket, 3000);
      } else if (connectionAttempts >= 5) {
        console.error("Max funding WS reconnection attempts reached");
      }
    };

    websocket.onerror = (err) => {
      console.error("Funding WebSocket error:", err);
      setWsConnected(false);
    };

    wsRef.current = websocket;
  }, [topic, addNewFunding, connectionAttempts]);

  // Connect WebSocket after initial data is fetched
  useEffect(() => {
    if (!loading && fetchedFunding) {
      connectWebSocket();
    }

    return () => {
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      if (wsRef.current) wsRef.current.close(1000, "Component unmounting");
    };
  }, [loading, fetchedFunding]);

  // Update pair info when marketsData changes
  useEffect(() => {
    if (marketsData && fundingHistory.length > 0) {
      setFundingHistory((prevHistory) => prevHistory.map(addPairToFunding));
    }
  }, [marketsData, addPairToFunding]);

  const reconnectWebSocket = useCallback(() => {
    setConnectionAttempts(0);
    connectWebSocket();
  }, [connectWebSocket]);

  return {
    wsConnected,
    fundingHistory,
    loading,
    error,
    connectionAttempts,
    reconnectWebSocket,
  };
};