import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMarketData } from "./useMarketData"; 

export interface OpenOrderData {
    parent: string;
    market: string;
    order_id: string;
    client_order_id?: string;
    status: string;
    orig_size: number;
    remaining_size: number;
    size_delta: number;
    price: number;
    is_buy: boolean;
    is_reduce_only: boolean;
    details: string;
    trigger_condition: string;
    tp_order_id?: string;
    tp_trigger_price?: number;
    tp_limit_price?: number;
    sl_order_id?: string;
    sl_trigger_price?: number;
    sl_limit_price?: number;
    transaction_version: number;
    unix_ms: number;
}

export interface SimplifiedOpenOrder {
    orderId: string;
    parent: string | null;
    market: string;
    clientOrderId: string | null;
    status: string | null;
    size: number | null;
    originalSize: number | null;
    tradeValue: number | null;
    markPrice: number | null;
    isBuy: boolean | null;
    reduceOnly: boolean | null;
    condition: string | null;
    expire: Date | null;
    pair: string | null;
}

const fetchOpenOrders = async (userAddress: string): Promise<OpenOrderData[]> => {
    const queryParams = new URLSearchParams({ user: userAddress });
    const response = await fetch(
        `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/open_orders?${queryParams}`
    );

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
};

export const useOpenOrders = (userAddress: string) => {
    const { data: marketsData } = useMarketData();
    const [orders, setOrders] = useState<SimplifiedOpenOrder[]>([]);
    const wsRef = useRef<WebSocket | null>(null);
    const marketsDataRef = useRef(marketsData);

    useEffect(() => {
        marketsDataRef.current = marketsData;
    }, [marketsData]);

    const simplifyOrders = useCallback(
        (data: OpenOrderData[]): SimplifiedOpenOrder[] => {
            return data.map(o => {
                const marketInfo = marketsDataRef.current?.find(m => m.market_addr === o.market);
                const markPrice = marketInfo?.last_price ? Number(marketInfo.last_price) : null;
                const pair = marketInfo?.pair ?? null;
                const tradeValue = markPrice !== null ? o.remaining_size * markPrice : null;

                return {
                    orderId: o.order_id,
                    parent: o.parent ?? null,
                    market: o.market,
                    clientOrderId: o.client_order_id ?? null,
                    status: o.status ?? null,
                    size: o.remaining_size ?? null,
                    originalSize: o.orig_size ?? null,
                    tradeValue,
                    markPrice,
                    isBuy: o.is_buy ?? null,
                    reduceOnly: o.is_reduce_only ?? null,
                    condition: o.trigger_condition ?? null,
                    expire: o.unix_ms ? new Date(o.unix_ms) : null,
                    pair,
                };
            });
        },
        []
    );

    // Use useQuery for initial data fetching
    const {
        data: fetchedOrders,
        isLoading,
        error: queryError,
        refetch
    } = useQuery({
        queryKey: ['openOrders', userAddress],
        queryFn: () => fetchOpenOrders(userAddress),
        enabled: !!userAddress,
        refetchOnWindowFocus: false,
        staleTime: 30000, // Consider data fresh for 30 seconds
    });

    // Set initial orders from useQuery
    useEffect(() => {
        if (fetchedOrders) {
            setOrders(simplifyOrders(fetchedOrders));
        }
    }, [fetchedOrders, simplifyOrders]);

    // Connect to WebSocket for live updates
    const connectWebSocket = useCallback(() => {
        if (!userAddress) return;
        if (wsRef.current) wsRef.current.close();

        const ws = new WebSocket(
            "wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/"
        );

        ws.onopen = () => {
            console.log("WebSocket connected for open orders");
            ws.send(JSON.stringify({ Subscribe: { topic: `user_open_orders:${userAddress}` } }));
        };

        ws.onmessage = event => {
            try {
                const data = JSON.parse(event.data);
                if (data.topic === `user_open_orders:${userAddress}` && data.orders) {
                    console.log("Received open orders WS update OpenOrder:", data.orders);
                    setOrders(simplifyOrders(data.orders));
                }
            } catch (err) {
                console.error("WS parse error:", err);
            }
        };

        ws.onerror = err => console.error("WS error:", err);
        ws.onclose = () => console.log("WebSocket disconnected for open orders");

        wsRef.current = ws;
    }, [userAddress, simplifyOrders]);

    // Connect WebSocket when userAddress is available
    useEffect(() => {
        if (!userAddress) {
            setOrders([]);
            return;
        }

        connectWebSocket();

        return () => {
            if (wsRef.current) {
                wsRef.current.close(1000, "Component unmount");
                wsRef.current = null;
            }
        };
    }, [userAddress, connectWebSocket]);

    // Update tradeValue and markPrice when market data changes
    useEffect(() => {
        if (orders.length > 0 && marketsData) {
            setOrders(currentOrders =>
                currentOrders.map(order => {
                    const marketInfo = marketsData.find(m => m.market_addr === order.market);
                    const markPrice = marketInfo?.last_price ? Number(marketInfo.last_price) : null;
                    const pair = marketInfo?.pair ?? null;
                    const tradeValue = markPrice !== null && order.size !== null ? order.size * markPrice : null;
                    return {
                        ...order,
                        markPrice,
                        pair,
                        tradeValue,
                    };
                })
            );
        }
    }, [marketsData]);

    return {
        orders,
        loading: isLoading,
        error: queryError instanceof Error ? queryError.message : null,
        refetch
    };
};