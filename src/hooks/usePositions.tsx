import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMarketData } from "./useMarketData"; // your market data hook

export interface PositionData {
    market: string;
    user: string;
    size: number;
    entry_price: number;
    estimated_liquidation_price: number;
    unrealized_funding: number;
    is_deleted: boolean;
    user_leverage: number;
}

export interface SimplifiedPosition {
    market: string;
    value: number | null;
    entryPrice: number | null;
    markPrice: number | null;
    estimatedLiqPrice: number | null;
    estPnL: number | null;
    funding: number | null;
    size: number | null;
    pair: string | null;
    user_leverage: number | null;
}

export const usePositions = (userAddress: string) => {
    const { data: marketsData } = useMarketData();
    const [positions, setPositions] = useState<SimplifiedPosition[]>([]);
    const [, setLoading] = useState(true);
    const [error,] = useState<string | null>(null);

    const wsRef = useRef<WebSocket | null>(null);
    const marketsDataRef = useRef(marketsData);

    // Update markets data ref when it changes
    useEffect(() => {
        marketsDataRef.current = marketsData;
    }, [marketsData]);

    // Helper to simplify positions - now stable reference
    const simplifyPositions = useCallback(
        (data: PositionData[]): SimplifiedPosition[] => {
            return data
                .filter(p => !p.is_deleted)
                .map(p => {
                    const marketInfo = marketsDataRef.current?.find(m => m.market_addr === p.market);
                    const markPrice = marketInfo?.last_price ? Number(marketInfo.last_price) : null;
                    const pair = marketInfo?.pair ?? null;
                    const value = markPrice !== null ? p.size * markPrice : null;
                    const estPnL = markPrice !== null ? p.size * (markPrice - p.entry_price) : null;

                    return {
                        market: p.market,
                        value,
                        entryPrice: p.entry_price ?? null,
                        markPrice,
                        estimatedLiqPrice: p.estimated_liquidation_price ?? null,
                        estPnL,
                        funding: p.unrealized_funding ?? null,
                        size: p.size,
                        pair,
                        user_leverage: p.user_leverage ?? null,
                    };
                });
        },
        []
    );

    const { data: fetchedPositions, isLoading: queryLoading, refetch: queryRefetch } = useQuery({
        queryKey: ['positions', userAddress],
        queryFn: async () => {
            if (!userAddress) return [];

            const queryParams = new URLSearchParams({ user: userAddress });
            const response = await fetch(
                `https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/user_positions?${queryParams}`
            );

            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data: PositionData[] = await response.json();
            return simplifyPositions(data);
        },
        enabled: !!userAddress,
        staleTime: Infinity, // Don't refetch automatically
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    // Set initial positions from query
    useEffect(() => {
        if (fetchedPositions) {
            setPositions(fetchedPositions);
            setLoading(false);
        }
    }, [fetchedPositions]);

    // Update loading state based on query - only show loading on initial fetch, not when data exists
    useEffect(() => {
        if (queryLoading && !fetchedPositions) {
            setLoading(true);
        } else if (fetchedPositions) {
            setLoading(false);
        }
    }, [queryLoading, fetchedPositions]);

    // Connect WebSocket for live updates - now stable
    const connectWebSocket = useCallback(() => {
        if (!userAddress) return;
        if (wsRef.current) wsRef.current.close();

        const ws = new WebSocket(
            "wss://trading-api-ws-dev-netna-us-central1-410192433417.us-central1.run.app/"
        );

        ws.onopen = () => {
            console.log("WebSocket connected");
            ws.send(JSON.stringify({ Subscribe: { topic: `user_positions:${userAddress}` } }));
        };

        ws.onmessage = event => {
            try {
                const data = JSON.parse(event.data);
                if (data.topic === `user_positions:${userAddress}` && data.positions) {
                    setPositions(prev => {
                        const incoming = simplifyPositions(data.positions);

                        const updated = prev.map(pos => {
                            const match = incoming.find(p => p.market === pos.market);
                            return match ? { ...pos, ...match } : pos;
                        });

                        // Add any new markets that weren't in prev
                        const newOnes = incoming.filter(p =>
                            !prev.some(pos => pos.market === p.market)
                        );

                        return [...updated, ...newOnes];
                    });
                    setLoading(false); // Ensure loading is false after first WS update
                }
            } catch (err) {
                console.error("WS parse error:", err);
            }
        };

        ws.onerror = err => console.error("WS error:", err);

        ws.onclose = () => console.log("WebSocket disconnected");

        wsRef.current = ws;
    }, [userAddress, simplifyPositions]);

    // Initial fetch + WS connect - only run once per userAddress
    useEffect(() => {
        if (!userAddress) {
            setPositions([]);
            setLoading(false);
            return;
        }

        // Reset state for new user
        setLoading(true);
        connectWebSocket();

        return () => {
            if (wsRef.current) {
                wsRef.current.close(1000, "Component unmount");
                wsRef.current = null;
            }
        };
    }, [userAddress, connectWebSocket]);

    // Update existing positions when market data changes (without re-fetching)
    useEffect(() => {
        if (positions.length > 0 && marketsData) {
            setPositions(currentPositions =>
                currentPositions.map(position => {
                    const marketInfo = marketsData.find(m => m.market_addr === position.market);
                    const markPrice = marketInfo?.last_price ? Number(marketInfo.last_price) : null;
                    const pair = marketInfo?.pair ?? null;
                    const value = markPrice !== null && position.size !== null ? position.size * markPrice : null;
                    const estPnL = markPrice !== null && position.size !== null && position.entryPrice !== null
                        ? position.size * (markPrice - position.entryPrice) : null;

                    return {
                        ...position,
                        markPrice,
                        pair,
                        value,
                        estPnL
                    };
                })
            );
        }
    }, [marketsData]);

    // Manual refetch function (if needed)
    const refetch = useCallback(async () => {
        await queryRefetch();
    }, [queryRefetch]);

    return {
        positions,
        loading: queryLoading,
        error,
        refetch,
    };
};