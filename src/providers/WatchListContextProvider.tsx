"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useMarketData } from "@/hooks/useMarketData"; // <-- import here

// shape of each watchlist item
export interface WatchItem {
  market_addr: string;
  tokenName: string;
  price_change_pct_24h: string; // string because you were storing formatted
}

export interface WatchlistContextType {
  watchlist: WatchItem[];
  add: (item: WatchItem) => void;
  remove: (tokenName: string) => void;
  clear: () => void;
  loading: boolean;
}

const WatchlistContext = createContext<WatchlistContextType | null>(null);

export const WatchlistProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [watchlist, setWatchlist] = useState<WatchItem[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ get market data from your hook
  const { data: marketData, isLoading: marketsLoading } = useMarketData();

  // load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored));
      } catch {
        localStorage.removeItem("watchlist");
      }
    }
    setLoading(false);
  }, []);

  // persist to localStorage on every change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }
  }, [watchlist, loading]);

  const add = (item: WatchItem) => {
    setWatchlist((prev) => {
      if (prev.some((w) => w.tokenName === item.tokenName)) return prev;
      return [...prev, item];
    });
  };

  const remove = (tokenName: string) => {
    setWatchlist((prev) => prev.filter((w) => w.tokenName !== tokenName));
  };

  const clear = () => {
    setWatchlist([]);
    localStorage.removeItem("watchlist");
  };

  // 🔄 Update the price_change_pct_24h from live data when available
  useEffect(() => {
    if (!marketsLoading && marketData?.length) {
      setWatchlist((prev) =>
        prev.map((item) => {
          // find matching market by market_addr (or pair)
          const live = marketData.find(
            (m) => m.market_addr === item.market_addr
          );
          // fallback to stored if not found
          return live && live.price_change_pct_24h
            ? {
                ...item,
                price_change_pct_24h: live.price_change_pct_24h,
              }
            : item;
        })
      );
    }
  }, [marketData, marketsLoading]);

  return (
    <WatchlistContext.Provider
      value={{ watchlist, add, remove, clear, loading }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const ctx = useContext(WatchlistContext);
  if (!ctx)
    throw new Error("useWatchlist must be used inside WatchlistProvider");
  return ctx;
};
