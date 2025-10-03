import { CACHE_DURATION } from "@/lib/constants";
import { fetchAssetContexts, fetchMarkets } from "@/services/markets";
import { useMarketStore } from "@/store/market";
import { CombinedMarketData, WebSocketPrice, WebSocketResponse } from "@/types/trade";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useMemo, useState, useEffect, useRef } from "react";

export const useMarketData = () => {
    const [wsData, setWsData] = useState<Map<string, WebSocketPrice>>(new Map());
    const [wsConnected, setWsConnected] = useState(false);
    const wsRef = useRef<WebSocket | null>(null);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [connectionAttempts, setConnectionAttempts] = useState(0);

    const { market, setMarket, setIsMarketsLoading } = useMarketStore();

    const { data: markets, isLoading: marketsLoading, error: marketsError } = useQuery({
        queryKey: ["markets"],
        queryFn: fetchMarkets,
        staleTime: CACHE_DURATION,
        gcTime: CACHE_DURATION,
    });

    const { data: assetContexts, isLoading: assetContextsLoading, error: assetContextsError } = useQuery({
        queryKey: ["assetContexts"],
        queryFn: fetchAssetContexts,
        staleTime: 5 * 60 * 1000,
        retry: 3,
        retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
    });

    // Update global loading state whenever markets loading state changes
    useEffect(() => {
        setIsMarketsLoading(marketsLoading);
    }, [marketsLoading, setIsMarketsLoading]);

    const combinedData: CombinedMarketData[] = useMemo(() => {
        if (!markets) return [];

        return markets.map((m) => {
            const assetContext = assetContexts?.find(ac => ac.market === m.market_name);
            const wsPrice = wsData.get(m.market_addr);

            let formattedPriceChange = "";
            if (assetContext?.price_change_pct_24h !== undefined) {
                const changeValue = assetContext.price_change_pct_24h;
                formattedPriceChange = changeValue >= 0
                    ? `+${changeValue.toFixed(2)}`
                    : `${changeValue.toFixed(2)}`;
            }

            return {
                pair: m.market_name.replace("Equity.US.", "").replace("/USD", "/USD"),
                market_addr: m.market_addr,
                oracle_price: assetContext?.oracle_price,
                last_price: wsPrice ? wsPrice.mark_px.toFixed(2) : "",
                volume_24h: assetContext?.volume_24h?.toLocaleString() ?? "",
                price_change_pct_24h: formattedPriceChange,
                open_int: m.max_open_interest.toLocaleString(),
                leverage: `${m.max_leverage}x`,
                max_leverage: m.max_leverage,
            };
        });
    }, [markets, assetContexts, wsData]);

    const initializedRef = useRef(false);

    useEffect(() => {
        if (!initializedRef.current && combinedData.length > 0) {
            setMarket(combinedData[0].market_addr);
            initializedRef.current = true;
        }
    }, [combinedData, setMarket]);

    const connectWebSocket = useCallback(() => {
        if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
        }

        if (wsRef.current?.readyState === WebSocket.OPEN) return;

        if (wsRef.current) wsRef.current.close();

        setConnectionAttempts(prev => prev + 1);

        const websocket = new WebSocket("wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/");

        websocket.onopen = () => {
            setWsConnected(true);
            setConnectionAttempts(0);
            websocket.send(JSON.stringify({ Subscribe: { topic: "all_market_prices" } }));
        };

        websocket.onmessage = (event) => {
            try {
                const data: WebSocketResponse = JSON.parse(event.data);
                if (data.topic === "all_market_prices" && data.prices) {
                    const priceMap = new Map<string, WebSocketPrice>();
                    data.prices.forEach(price => priceMap.set(price.market, price));
                    setWsData(priceMap);
                }
            } catch { }
        };

        websocket.onclose = (event) => {
            setWsConnected(false);
            if (event.code !== 1000 && connectionAttempts < 5) {
                reconnectTimeoutRef.current = setTimeout(connectWebSocket, 3000);
            }
        };

        websocket.onerror = () => setWsConnected(false);

        wsRef.current = websocket;
    }, [connectionAttempts]);

    useEffect(() => {
        connectWebSocket();
        return () => {
            if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
            if (wsRef.current) wsRef.current.close(1000, "Component unmounting");
        };
    }, []);

    const reconnectWebSocket = useCallback(() => {
        setConnectionAttempts(0);
        connectWebSocket();
    }, [connectWebSocket]);

    return {
        data: combinedData,
        market,
        setMarket,
        isLoading: marketsLoading,
        error: marketsError,
        wsConnected,
        connectionAttempts,
        reconnectWebSocket,
        wsDataSize: wsData.size,
        assetContextsLoading,
        assetContextsError,
        hasAssetContexts: !!assetContexts,
    };
};