import { CACHE_DURATION, MARKETS_CACHE_KEY } from "@/lib/constants";
import { AssetContext, CachedMarkets, Market } from "@/types/trade";

export const fetchMarkets = async (): Promise<Market[]> => {
    // Check localStorage first
    const cached = localStorage.getItem(MARKETS_CACHE_KEY);
    if (cached) {
        try {
            const parsedCache: CachedMarkets = JSON.parse(cached);
            const now = Date.now();

            // If cache is still valid (less than 24 hours old)
            if (now - parsedCache.timestamp < CACHE_DURATION) {
                return parsedCache.data;
            }
        } catch (error) {
            console.warn("Failed to parse cached markets data:", error);
        }
    }

    const response = await fetch(
        "https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/markets"
    );
    if (!response.ok) {
        throw new Error("Failed to fetch Markets");
    }

    const data = await response.json();

    try {
        const cacheData: CachedMarkets = {
            data,
            timestamp: Date.now(),
        };
        localStorage.setItem(MARKETS_CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
        console.warn("Failed to cache markets data:", error);
    }

    return data;
};

export const fetchAssetContexts = async (): Promise<AssetContext[]> => {
    const response = await fetch(
        "https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app/api/v1/asset_contexts"
    );
    if (!response.ok) {
        throw new Error("Failed to fetch asset contexts");
    }
    return response.json();
};
