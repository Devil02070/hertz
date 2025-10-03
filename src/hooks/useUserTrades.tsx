import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMarketData } from "./useMarketData";

export interface UserTradeData {
  market: string;
  size: number;
  price: number;
  trade_value: number;
  action: string;
  is_profit: string;
  fee_amount: number;
  transaction_unix_ms: number;
}

// extended version with `pair`
export interface SimplifiedUserTrade extends UserTradeData {
  pair: string | null;
}

export interface WebSocketUserTradeResponse {
  topic: string;
  trade: UserTradeData;
}

export const useUserTrades = (limit = 50) => {
  const { data: marketsData } = useMarketData();
  const [wsConnected, setWsConnected] = useState(false);
  const [userTrades, setUserTrades] = useState<SimplifiedUserTrade[]>([]);
  const [connectionAttempts, setConnectionAttempts] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(null);

  const userAddress =
    "0xa433bd7d95818679cc3de85d7bd67314433e1db04ac5fa585e215a8145c8b865";
  const topic = `user_trade_history:${userAddress}`;

  // helper: add pair from marketsData
  const addPair = useCallback(
    (trade: UserTradeData): SimplifiedUserTrade => {
      const marketInfo = marketsData?.find(
        (m) => m.market_addr === trade.market
      );
      return {
        ...trade,
        pair: marketInfo?.pair ?? null,
      };
    },
    [marketsData]
  );

  // Fetch user trade history with useQuery
  const {
    data: fetchedTrades,
    isLoading: loading,
    error: queryError,
  } = useQuery({
    queryKey: ["userTradeHistory"],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        user: userAddress,
        limit: limit.toString(),
      });

      const response = await fetch(
        `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/trade_history?${queryParams}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const userTradesData: UserTradeData[] = await response.json();
      return userTradesData;
    },
    enabled: !!userAddress,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });

  const error = queryError instanceof Error ? queryError.message : null;

  // Initialize userTrades from fetched data
  useEffect(() => {
    if (fetchedTrades) {
      setUserTrades(fetchedTrades.map(addPair));
    }
  }, [fetchedTrades, addPair]);

  const addNewUserTrade = useCallback(
    (newTrade: UserTradeData) => {
      setUserTrades((prev) => {
        const updated = [addPair(newTrade), ...prev].slice(0, limit);
        return updated;
      });
    },
    [limit, addPair]
  );

  const connectWebSocket = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    if (wsRef.current) {
      wsRef.current.close();
    }

    setConnectionAttempts((prev) => prev + 1);

    const websocket = new WebSocket(
      "wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/"
    );

    websocket.onopen = () => {
      console.log("Trades WebSocket connected");
      setWsConnected(true);
      setConnectionAttempts(0);

      const subscribeMessage = {
        Subscribe: {
          topic: topic,
        },
      };

      websocket.send(JSON.stringify(subscribeMessage));
    };

    websocket.onmessage = (event) => {
      try {
        const data: WebSocketUserTradeResponse = JSON.parse(event.data);

        if (data.topic === topic && data.trade) {
          addNewUserTrade(data.trade);
        }
      } catch (error) {
        console.error("WebSocket trade message parse error:", error);
      }
    };

    websocket.onclose = (event) => {
      console.log("Trades WebSocket disconnected:", event.code, event.reason);
      setWsConnected(false);

      if (event.code !== 1000 && connectionAttempts < 5) {
        console.log(
          `Reconnecting trades WS in 3 seconds... (attempt ${connectionAttempts + 1
          }/5)`
        );
        reconnectTimeoutRef.current = setTimeout(() => {
          connectWebSocket();
        }, 3000);
      } else if (connectionAttempts >= 5) {
        console.error("Max trade WS reconnection attempts reached");
      }
    };

    websocket.onerror = (error) => {
      console.error("Trades WebSocket error:", error);
      setWsConnected(false);
    };
    wsRef.current = websocket;
  }, [connectionAttempts, topic, addNewUserTrade]);

  // Connect WebSocket after initial data is fetched
  useEffect(() => {
    if (!loading && fetchedTrades) {
      connectWebSocket();
    }

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close(1000, "Component unmounting");
      }
    };
  }, [loading, fetchedTrades]);

  // update pair info when marketsData changes
  useEffect(() => {
    if (marketsData && userTrades.length > 0) {
      setUserTrades((prevTrades) => prevTrades.map(addPair));
    }
  }, [marketsData, addPair]);

  const reconnectWebSocket = useCallback(() => {
    setConnectionAttempts(0);
    connectWebSocket();
  }, [connectWebSocket]);

  return {
    wsConnected,
    userTrades,
    loading,
    error,
    connectionAttempts,
  };
};