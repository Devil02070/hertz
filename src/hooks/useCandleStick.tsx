import { subtractDuration, TIME_RANGES } from "@/app/(dashboard)/trades/_components/chart/SelectTimePeriodButton";
import { useMarketStore } from "@/store/market";
import { CandlestickData, WebSocketCandlestickResponse } from "@/types/trade";
import { useQueryState } from "nuqs";
import { useCallback, useEffect, useRef, useState } from "react";

export const useCandlestick = (
  interval: string,
) => {
  const [wsConnected, setWsConnected] = useState(false);
  const [candlesticks, setCandlesticks] = useState<CandlestickData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const { marketsLoading: isMarketDataLoading, market: marketAddress } = useMarketStore()
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(null);
  const [connectionAttempts, setConnectionAttempts] = useState(0);
  const [selectedPeriod,] = useQueryState("period", { defaultValue: "1d" });

  const currentRange = TIME_RANGES.find(r => r.label === selectedPeriod) || TIME_RANGES[6];
  const endTime = Date.now();
  const startTime = subtractDuration(new Date(endTime), currentRange.value).getTime();

  // console.log(endTime, startTime)
  // console.log(currentRange)
  const topic = `market_candlestick:${marketAddress}:${interval}`;

  // Cache to prevent repeated API calls
  const cacheRef = useRef<{
    key: string;
    data: CandlestickData[];
    timestamp: number;
  } | null>(null);

  // Function to fetch historical data
  const fetchHistoricalData = useCallback(async (forceRefresh = false) => {
    const cacheKey = `${marketAddress}-${interval}`;
    const now = Date.now();
    const CACHE_DURATION = 60000;

    // Check if we have cached data and it's still fresh
    if (!forceRefresh && cacheRef.current &&
      cacheRef.current.key === cacheKey &&
      (now - cacheRef.current.timestamp) < CACHE_DURATION) {
      console.log("Using cached candlestick data");
      setCandlesticks(cacheRef.current.data);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // const endTime = Date.now();
      // const startTime = endTime - (24 * 60 * 60 * 1000);
      // const startTime = "1758868847329"
      // const endTime = "1758955247329"

      const queryParams = new URLSearchParams({
        market: marketAddress,
        interval: interval,
        startTime: startTime.toString(),
        endTime: endTime.toString()
      });

      const response = await fetch(
        `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/candlesticks?${queryParams}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const historicalData: CandlestickData[] = await response.json();

      // Sort by timestamp to ensure correct order
      const sortedData = historicalData.sort((a, b) => a.t - b.t);

      // Cache the data
      cacheRef.current = {
        key: cacheKey,
        data: sortedData,
        timestamp: now
      };

      setCandlesticks(sortedData);

    } catch (err) {
      console.error("Failed to fetch historical candlestick data:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch data");
      setCandlesticks([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, [marketAddress, interval]);

  // Function to update or add a new candlestick
  const updateCandlestick = useCallback((newCandle: CandlestickData) => {
    setCandlesticks(prev => {
      const existingIndex = prev.findIndex(candle => candle.t === newCandle.t);

      if (existingIndex >= 0) {
        // Update existing candle (for live updates of current candle)
        const updated = [...prev];
        updated[existingIndex] = newCandle;
        return updated;
      } else {
        // Add new candle and keep array sorted
        const updated = [...prev, newCandle].sort((a, b) => a.t - b.t);

        // Optional: Limit the number of candles to prevent memory issues
        // Keep only the last 5000 candles for example
        if (updated.length > 5000) {
          return updated.slice(-5000);
        }

        return updated;
      }
    });
  }, []);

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
      console.log("WebSocket connected");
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
        const data: WebSocketCandlestickResponse = JSON.parse(event.data);

        if (data.topic === topic && data.candle) {
          updateCandlestick(data.candle);
        }
      } catch (error) {
        console.error("WebSocket candlestick message parse error:", error);
      }
    };

    websocket.onclose = (event) => {
      console.log("WebSocket disconnected:", event.code, event.reason);
      setWsConnected(false);

      if (event.code !== 1000 && connectionAttempts < 5) {
        console.log(`Reconnecting in 3 seconds... (attempt ${connectionAttempts + 1}/5)`);
        reconnectTimeoutRef.current = setTimeout(() => {
          connectWebSocket();
        }, 3000);
      } else if (connectionAttempts >= 5) {
        console.error("Max reconnection attempts reached");
        setError("Failed to connect to WebSocket after 5 attempts");
      }
    };

    websocket.onerror = (error) => {
      console.error("WebSocket error:", error);
      setWsConnected(false);
    };

    wsRef.current = websocket;
  }, [connectionAttempts, topic, updateCandlestick]);

  // Initialize: fetch historical data first, then connect WebSocket
  useEffect(() => {

    if (isMarketDataLoading) {
      return;
    }

    let mounted = true;

    const initialize = async () => {
      if (mounted) {
        await fetchHistoricalData();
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
  }, [marketAddress, interval, isMarketDataLoading]);

  const reconnectWebSocket = useCallback(() => {
    setConnectionAttempts(0);
    connectWebSocket();
  }, [connectWebSocket]);

  // Manual refetch function that bypasses cache
  const refetchData = useCallback(() => {
    return fetchHistoricalData(true);
  }, [fetchHistoricalData]);

  // Create a Map for backward compatibility with your existing code
  const candlesticksMap = new Map<string, CandlestickData>();
  if (candlesticks.length > 0) {
    // Store the latest candle in the map with the topic as key
    candlesticksMap.set(topic, candlesticks[candlesticks.length - 1]);
  }

  return {
    wsConnected,
    candlesticks, // Array of all candlesticks
    candlesticksMap, // Map for backward compatibility
    currentCandle: candlesticks[candlesticks.length - 1],
    loading,
    error,
    connectionAttempts,
    reconnect: reconnectWebSocket,
    refetch: refetchData,
    isMarketDataLoading
  };
};