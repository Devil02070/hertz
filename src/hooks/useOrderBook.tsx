import { OrderBookEntry, WebSocketOrderBookResponse } from "@/types/trade";
import { useCallback, useEffect, useRef, useState } from "react";

export const useOrderBook = (market: string) => {
    const [wsConnected, setWsConnected] = useState(false);
    const [loading, setLoading] = useState(true);
    const [bidsMap, setBidsMap] = useState<Map<string, OrderBookEntry[]>>(new Map());
    const [asksMap, setAsksMap] = useState<Map<string, OrderBookEntry[]>>(new Map());
    const wsRef = useRef<WebSocket | null>(null);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const connectionAttemptsRef = useRef(0);

    const connectWebSocket = useCallback(() => {
        if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
        }

        if (loadingTimeoutRef.current) {
            clearTimeout(loadingTimeoutRef.current);
            loadingTimeoutRef.current = null;
        }

        if (wsRef.current?.readyState === WebSocket.OPEN) return;
        if (wsRef.current) wsRef.current.close();

        connectionAttemptsRef.current += 1;

        if (connectionAttemptsRef.current === 1) setLoading(true);
        setWsConnected(false);

        const websocket = new WebSocket(
            "wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/"
        );

        websocket.onopen = () => {
            const subscribeMessage = {
                Subscribe: { topic: `market_depth:${market}` }
            };
            websocket.send(JSON.stringify(subscribeMessage));

            loadingTimeoutRef.current = setTimeout(() => {
                setLoading(false);
            }, 10000);
        };

        websocket.onmessage = event => {
            try {
                const data: WebSocketOrderBookResponse = JSON.parse(event.data);

                const expectedTopicPrefix = `market_depth:${market}`;
                if (data.topic?.startsWith(expectedTopicPrefix) && data.asks && data.bids) {

                    const topBids = data.bids.slice(0, 10);
                    const topAsks = data.asks.slice(0, 10);

                    setBidsMap(prev => new Map(prev).set(data.topic, topBids));
                    setAsksMap(prev => new Map(prev).set(data.topic, topAsks));

                    setLoading(false);
                    setWsConnected(true);

                    if (loadingTimeoutRef.current) {
                        clearTimeout(loadingTimeoutRef.current);
                        loadingTimeoutRef.current = null;
                    }

                    connectionAttemptsRef.current = 0;
                }
            } catch (error) {
                console.error("WebSocket message parse error:", error);
            }
        };

        websocket.onclose = event => {
            setWsConnected(false);

            if (loadingTimeoutRef.current) {
                clearTimeout(loadingTimeoutRef.current);
                loadingTimeoutRef.current = null;
            }

            if (event.code !== 1000 && connectionAttemptsRef.current < 5) {
                const delay = Math.min(1000 * Math.pow(2, connectionAttemptsRef.current), 10000);
                reconnectTimeoutRef.current = setTimeout(connectWebSocket, delay);
            } else {
                setLoading(false);
            }
        };

        websocket.onerror = () => setWsConnected(false);

        wsRef.current = websocket;
    }, [market]);

    useEffect(() => {
        setBidsMap(new Map());
        setAsksMap(new Map());
        setLoading(true);
        setWsConnected(false);
        connectionAttemptsRef.current = 0;

        connectWebSocket();

        return () => {
            if (reconnectTimeoutRef.current) {
                clearTimeout(reconnectTimeoutRef.current);
                reconnectTimeoutRef.current = null;
            }
            if (loadingTimeoutRef.current) {
                clearTimeout(loadingTimeoutRef.current);
                loadingTimeoutRef.current = null;
            }
            if (wsRef.current) {
                wsRef.current.close(1000, "Component unmounting");
                wsRef.current = null;
            }
        };
    }, [market, connectWebSocket]);

    return {
        wsConnected,
        loading,
        bidsMap,
        asksMap,
        connectionAttempts: connectionAttemptsRef.current,
        reconnect: connectWebSocket
    };
};
