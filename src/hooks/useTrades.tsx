import { useCallback, useEffect, useRef, useState } from "react";

export interface TradeData {
  account: string;
  market: string;
  action: string;
  size: number;
  price: number;
  is_profit: boolean;
  realized_pnl_amount: number;
  is_funding_positive: boolean;
  realized_funding_amount: number;
  is_rebate: boolean;
  fee_amount: number;
  transaction_unix_ms: number;
  transaction_version: number;
}

export interface WebSocketTradeResponse {
  topic: string;
  trade: TradeData;
}

export const useTrades = (marketAddress: string, limit: number = 50) => {
  const [wsConnected, setWsConnected] = useState(false);
  const [trades, setTrades] = useState<TradeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(null);
  const [connectionAttempts, setConnectionAttempts] = useState(0);

  const topic = `market_trade_history:${marketAddress}`;

  const fetchTradeHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const queryParams = new URLSearchParams({
        market: marketAddress,
        limit: limit.toString()
      });

      const response = await fetch(
        `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/market_trade_history?${queryParams}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const tradeData: TradeData[] = await response.json();

      // Sort by timestamp (most recent first)
      const sortedTrades = tradeData.sort((a, b) => b.transaction_unix_ms - a.transaction_unix_ms);

      setTrades(sortedTrades);

    } catch (err) {
      console.error("Failed to fetch trade history:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch trades");
      setTrades([]);
    } finally {
      setLoading(false);
    }
  }, [marketAddress, limit]);

  // Function to add new trade from WebSocket
  const addNewTrade = useCallback((newTrade: TradeData) => {
    setTrades(prev => {
      // Add new trade at the beginning and maintain limit
      const updated = [newTrade, ...prev].slice(0, limit);
      return updated;
    });
  }, [limit]);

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
          topic: topic
        }
      };

      websocket.send(JSON.stringify(subscribeMessage));
    };

    websocket.onmessage = (event) => {
      try {
        const data: WebSocketTradeResponse = JSON.parse(event.data);

        if (data.topic === topic && data.trade) {
          addNewTrade(data.trade);
        }
      } catch (error) {
        console.error("WebSocket trade message parse error:", error);
      }
    };

    websocket.onclose = (event) => {
      console.log("Trades WebSocket disconnected:", event.code, event.reason);
      setWsConnected(false);

      if (event.code !== 1000 && connectionAttempts < 5) {
        console.log(`Reconnecting trades WS in 3 seconds... (attempt ${connectionAttempts + 1}/5)`);
        reconnectTimeoutRef.current = setTimeout(() => {
          connectWebSocket();
        }, 3000);
      } else if (connectionAttempts >= 5) {
        console.error("Max trade WS reconnection attempts reached");
        setError("Failed to connect to trades WebSocket after 5 attempts");
      }
    };

    websocket.onerror = (error) => {
      console.error("Trades WebSocket error:", error);
      setWsConnected(false);
    };

    wsRef.current = websocket;
  }, [connectionAttempts, topic, addNewTrade, marketAddress]);

  // Initialize: fetch initial data then connect WebSocket
  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      if (mounted) {
        await fetchTradeHistory();
      }
      if (mounted) {
        connectWebSocket();
      }
    };

    initialize();

    return () => {
      mounted = false;
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close(1000, "Component unmounting");
      }
    };
  }, [marketAddress, limit]);

  const reconnectWebSocket = useCallback(() => {
    setConnectionAttempts(0);
    connectWebSocket();
  }, [connectWebSocket]);

  return {
    wsConnected,
    trades,
    loading,
    error,
    connectionAttempts,
    reconnect: reconnectWebSocket,
    refetch: fetchTradeHistory
  };
};