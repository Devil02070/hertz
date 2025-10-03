"use client";
import { Label10, Xs } from "@/components/typography";
import { OrderBookEntry } from "@/types/trade";
import { useAutoAnimate } from '@formkit/auto-animate/react'

type OrderData = {
    type: "success" | "error" | "spread";
    price: string;
    size: string;
    total: string;
    width?: number;
};

export const Order = ({ asksMap, bidsMap, market, isOrderWsConnected }: { asksMap: Map<string, OrderBookEntry[]>, bidsMap: Map<string, OrderBookEntry[]>, market: string, isOrderWsConnected: boolean }) => {
    // Find the key that starts with market_depth:{market}
    const expectedPrefix = `market_depth:${market}`;

    // Get the actual key from the map (handles :1 or other suffixes)
    const askKey = Array.from(asksMap.keys()).find(key => key.startsWith(expectedPrefix));
    const bidKey = Array.from(bidsMap.keys()).find(key => key.startsWith(expectedPrefix));

    const asks = askKey ? asksMap.get(askKey) || [] : [];
    const bids = bidKey ? bidsMap.get(bidKey) || [] : [];



    // Get max size among bids and asks for percentage bar
    const maxSize = Math.max(
        ...asks.map(a => a.size),
        ...bids.map(b => b.size),
        0
    );

    const formatOrders = (data: { price: number; size: number }[], type: "success" | "error"): OrderData[] =>
        data.map(d => ({
            type,
            price: d.price.toFixed(2),
            size: d.size.toFixed(4),
            total: (d.price + d.size).toFixed(4),
            width: maxSize ? (d.size / maxSize) * 100 : 0
        }));

    const formattedBids = formatOrders(bids, "success"); // green
    const formattedAsks = formatOrders(asks, "error");   // red

    const spread: OrderData | undefined =
        asks[0] && bids[0]
            ? {
                type: "spread",
                price: "Spread",
                size: (asks[0].price - bids[0].price).toFixed(2),
                total: "100%",
                width: 100
            }
            : undefined;

    const orders: OrderData[] = [
        ...formattedBids,
        ...(spread ? [spread] : []),
        ...formattedAsks
    ];

    return (
        <div className="space-y-3">
            <div className="w-full px-2 flex justify-between">
                <Label10 className="text-subtlest">Price</Label10>
                <Label10 className="text-subtlest">Size (ETH)</Label10>
                <Label10 className="text-subtlest">Total (ETH)</Label10>
            </div>

            {
                isOrderWsConnected ? (
                    orders.length > 0 ? (
                        <div className="space-y-1">
                            {orders.map((order, idx) => (
                                <OrderRow key={idx} {...order} />
                            ))}
                        </div>
                    ) : (
                        <div className="h-[606px] flex items-center justify-center">
                            <Xs className="text-subtlest">No order book data available</Xs>
                        </div>
                    )
                ) : (
                    <div className="h-[606px] flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                    </div>
                )
            }
        </div>
    );
};

const OrderRow = ({ type, price, size, total, width = 0 }: OrderData) => {
    const isSpread = type === "spread";
    const [parent] = useAutoAnimate({ duration: 500 })

    const bgClass =
        type === "success"
            ? "bg-success/30"
            : type === "error"
                ? "bg-error/30"
                : "bg-gray-16";

    const textClass =
        type === "success" ? "text-success" : type === "error" ? "text-error" : "";

    const shadowClass = isSpread
        ? "shadow-[inset_0_4px_4px_0_rgba(255,255,255,0.06)]"
        : "";

    return (
        <div
            className={`w-full relative rounded-[3px] p-1 flex justify-between ${shadowClass}`}
            ref={parent}
        >
            {!isSpread && (
                <div
                    className={`absolute top-0 left-0 h-full rounded-l-[3px] ${bgClass}`}
                    style={{ width: `${width}%` }}
                />
            )}
            <div className="relative flex justify-between w-full px-1">
                <Xs weight="regular" className={textClass}>{price}</Xs>
                <Xs weight="regular">{size}</Xs>
                <Xs weight="regular">{total}</Xs>
            </div>
        </div>
    );
};