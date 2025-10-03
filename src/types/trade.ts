import { Layout } from "react-grid-layout";

export interface Market {
    market_addr: string;
    market_name: string;
    sz_decimals: number;
    px_decimals: number;
    max_leverage: number;
    max_open_interest: number;
}

export interface AssetContext {
    market: string;
    volume_24h: number;
    price_change_pct_24h: number;
    funding_index: number;
    open_interest: number;
    mark_price: number;
    mid_price: number;
    oracle_price: number;
    previous_day_price: number;
    price_history: number[];
}

export interface WebSocketPrice {
    market: string;
    oracle_px: number;
    mark_px: number;
    mid_px: number;
    funding_index: number;
    funding_rate_bps: number;
    is_funding_positive: boolean;
    transaction_unix_ms: number;
    open_interest: number;
}

export interface WebSocketResponse {
    topic: string;
    prices: WebSocketPrice[];
}

export interface CombinedMarketData {
    pair: string;
    market_addr: string;
    last_price: string;
    volume_24h: string;
    price_change_pct_24h: string;
    open_int: string;
    leverage: string;
    max_leverage: number;
    oracle_price: number | undefined;
}

export interface CachedMarkets {
    data: Market[];
    timestamp: number;
}

export interface OrderBookEntry {
    price: number;
    size: number;
}

export interface WebSocketOrderBook {
    topic: string;
    bids: OrderBookEntry[];
    asks: OrderBookEntry[];
}

export interface WebSocketOrderBookResponse {
    topic: string;
    bids: OrderBookEntry[];
    asks: OrderBookEntry[];
}

// Types for candlestick data
export interface CandlestickData {
    t: number; // Start time (timestamp in milliseconds)
    T: number; // End time (timestamp in milliseconds)
    o: number; // Open price
    h: number; // High price
    l: number; // Low price
    c: number; // Close price
    v: number; // Volume
    i: string; // Interval (1m, 15m, 1h, 4h, 1d)
}

export interface WebSocketCandlestickResponse {
    topic: string;
    candle: CandlestickData;
}

export type CandlestickInterval =
    | "1m"
    | "5m"
    | "15m"
    | "30m"
    | "1h"
    | "2h"
    | "4h"
    | "8h"
    | "1d";

export type Breakpoints = "lg" | "md" | "sm";

export type Layouts = Record<Breakpoints, Layout[]>;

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

// Simplified and computed position for frontend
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
