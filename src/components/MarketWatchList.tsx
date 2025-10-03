"use client";
import React, { useRef, useState, useLayoutEffect } from "react";
import { Sm, Xs } from "@/components/typography";
import { ChevronUp, ChevronDown, X, MoreVertical, Star } from "lucide-react";
import { useWatchlist, WatchItem } from "@/providers/WatchListContextProvider";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const MarketWatchList = () => {
    const { watchlist, remove, loading } = useWatchlist();
    const [visibleCount, setVisibleCount] = useState(8);
    const [isMounted, setIsMounted] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    React.useEffect(() => setIsMounted(true), []);

    useLayoutEffect(() => {
        if (!isMounted || !containerRef.current) return;

        const calc = () => {
            const w = containerRef.current!.offsetWidth;
            if (w === 0) return;
            const itemWidth = 120;
            const available = w * 0.7;
            const max = Math.max(1, Math.floor(available / itemWidth));
            setVisibleCount(Math.min(max, watchlist.length));
        };

        calc();
        window.addEventListener("resize", calc);
        return () => window.removeEventListener("resize", calc);
    }, [watchlist, isMounted]);

    if (loading || !isMounted) {
        return <div className="w-full h-9 animate-pulse rounded-lg" />;
    }

    if (watchlist.length === 0) {
        return (
            <div className="flex items-center gap-3 mb-4">
                <Star color="#F6B40E" fill="#F6B40E" size={14} />
            </div>
        );
    }

    const visibleItems = watchlist.slice(0, visibleCount);
    const hiddenItems = watchlist.slice(visibleCount);

    const renderWatchItem = (item: WatchItem, showRemove = true) => {
        const priceChange = parseFloat(item.price_change_pct_24h);
        const isPositive = priceChange >= 0;
        return (
            <div key={item.tokenName} className="flex gap-2 items-center rounded whitespace-nowrap">
                <Xs className="font-medium">{item.tokenName}</Xs>
                <Sm className={`flex items-center gap-1 ${isPositive ? "text-green-500" : "text-red-500"}`}>
                    {item.price_change_pct_24h}%
                    {isPositive ? (
                        <ChevronUp size={14} className="text-green-500" />
                    ) : (
                        <ChevronDown size={14} className="text-red-500" />
                    )}
                </Sm>
                {showRemove && (
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            e.preventDefault();
                            remove(item.tokenName);
                        }}
                        className="cursor-pointer hover:text-red-500 transition-colors p-1 -m-1"
                    >
                        <X size={15} />
                    </button>
                )}
            </div>
        );
    };

    return (
        <div ref={containerRef} className="flex justify-between items-center mb-4 w-full">
            <div className="flex items-center gap-3 min-w-0 flex-1">
                <Star color="#F6B40E" fill="#F6B40E" size={14} className="flex-shrink-0" />
                <div className="flex gap-4 items-center overflow-hidden">
                    {visibleItems.map(item => renderWatchItem(item))}
                </div>
            </div>

            {hiddenItems.length > 0 && (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center justify-center size-7 rounded cursor-pointer hover:bg-gray-24 transition-colors border border-gray-24 flex-shrink-0 ml-2">
                            <MoreVertical size={16} className="text-gray-100" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel>More items ({hiddenItems.length})</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {hiddenItems.map(item => {
                            const priceChange = parseFloat(item.price_change_pct_24h);
                            const isPositive = priceChange >= 0;
                            return (
                                <DropdownMenuItem
                                    key={item.tokenName}
                                    onSelect={e => e.preventDefault()}
                                    className="flex items-center gap-2 p-2 cursor-default"
                                >
                                    <Xs className="flex-1">{item.tokenName}</Xs>
                                    <Sm className={`flex items-center gap-1 ${isPositive ? "text-green-500" : "text-red-500"}`}>
                                        {item.price_change_pct_24h}%
                                        {isPositive ? (
                                            <ChevronUp size={14} className="text-green-500" />
                                        ) : (
                                            <ChevronDown size={14} className="text-red-500" />
                                        )}
                                    </Sm>
                                    <button
                                        className="cursor-pointer hover:text-red-500 transition-colors ml-2 p-1"
                                        onClick={e => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            remove(item.tokenName);
                                        }}
                                    >
                                        <X size={15} />
                                    </button>
                                </DropdownMenuItem>
                            );
                        })}
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </div>
    );
};

export default MarketWatchList;
