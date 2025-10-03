import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MarketStore {
    market: string;
    interval: string;
    marketsLoading: boolean;
    isDragMode: boolean;
    setMarket: (market: string) => void;
    setInterval: (interval: string) => void;
    setIsMarketsLoading: (loading: boolean) => void;
    setIsDragMode: (isDragMode: boolean) => void;
}

export const useMarketStore = create<MarketStore>()(
    persist(
        (set) => ({
            market: "",
            interval: "1m",
            marketsLoading: false,
            isDragMode: false,
            setMarket: (market: string) => set({ market }),
            setInterval: (interval: string) => set({ interval }),
            setIsMarketsLoading: (loading: boolean) =>
                set({ marketsLoading: loading }),
            setIsDragMode: (isDragMode: boolean) => set({ isDragMode }),
        }),
        {
            name: "market-storage",
        }
    )
);
