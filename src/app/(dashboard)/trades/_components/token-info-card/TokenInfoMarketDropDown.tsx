import { Label10, Xs } from "@/components/typography";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWatchlist } from "@/providers/WatchListContextProvider";
import { useMarketStore } from "@/store/market";
import { CombinedMarketData } from "@/types/trade";
import { ChevronDown, Search, Star } from "lucide-react";
import { useQueryState } from "nuqs";
import { useState } from "react";

const TokenInfoMarketDropDown = ({ positions, isLoading, error, wsConnected, hasAssetContexts, assetContextsLoading, safeIndex, position }: { positions: CombinedMarketData[], isLoading: boolean, error: Error | null, wsConnected: boolean, hasAssetContexts: boolean, assetContextsLoading: boolean, safeIndex: number, position: CombinedMarketData }) => {
    const [open, setOpen] = useState(false);

    const { add, watchlist } = useWatchlist()
    const isStared = position?.market_addr ? watchlist.some(item => position.market_addr === item.market_addr) : false
    return (
        <div>
            <DropdownMenu open={open} onOpenChange={setOpen}>
                {isLoading ? (
                    <div className="h-10 w-32 bg-gray-24 animate-pulse rounded-[8px]" />
                ) : (
                    <DropdownMenuTrigger asChild>
                        <div className="flex items-center gap-2 p-2 border bg-background rounded-[8px] cursor-pointer">
                            <Star
                                className="cursor-pointer"
                                size={16}
                                fill={isStared ? "#F6B40E" : "none"}
                                onPointerDown={(e) => {
                                    e.stopPropagation();
                                    if (position) {
                                        add({
                                            market_addr: position.market_addr,
                                            price_change_pct_24h: position.price_change_pct_24h,
                                            tokenName: position.pair
                                        });
                                    }
                                }}
                                color={isStared ? "#F6B40E" : "#fff"}
                            />

                            <div className="flex gap-2 items-center">
                                {position.pair}
                                <ChevronDown size={16} />
                            </div>
                        </div>
                    </DropdownMenuTrigger>
                )}

                <DropdownMenuContent align="start" className="p-2">
                    <TokenInfoMarketDropdownContent
                        positions={positions}
                        isLoading={isLoading}
                        error={error}
                        wsConnected={wsConnected}
                        hasAssetContexts={hasAssetContexts}
                        assetContextsLoading={assetContextsLoading}
                        onSelectItem={() => setOpen(false)}
                    />
                </DropdownMenuContent>
            </DropdownMenu>
        </div>

    );
};

export default TokenInfoMarketDropDown;

const TokenInfoMarketDropdownContent = ({ positions, isLoading, error, wsConnected, hasAssetContexts, assetContextsLoading, onSelectItem }: { positions: CombinedMarketData[], isLoading: boolean, error: Error | null, wsConnected: boolean, hasAssetContexts: boolean, assetContextsLoading: boolean, onSelectItem: () => void }) => {
    const [searchTerm, setSearchTerm] = useState("");
    return (
        <div className="min-w-4xl space-y-4">
            {/* search bar */}
            <div className="bg-gray-03 rounded-[8px] flex p-2 items-center">
                <Search size={16} className="" />
                <input
                    placeholder="Search"
                    className="bg-transparent flex-1 h-full px-3 text-xl focus:outline-none focus:ring-0"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* watchlist */}
            <div className="space-y-4">
                {/* MarketTable */}
                <TokenInfoMarketTable searchTerm={searchTerm} positions={positions} isLoading={isLoading} error={error} wsConnected={wsConnected} hasAssetContexts={hasAssetContexts} assetContextsLoading={assetContextsLoading} onSelectItem={onSelectItem} />
            </div>
        </div>
    );
};

const TokenInfoMarketTable = ({ searchTerm, positions, isLoading, error, wsConnected, hasAssetContexts, assetContextsLoading, onSelectItem }: { searchTerm: string, positions: CombinedMarketData[], isLoading: boolean, error: Error | null, wsConnected: boolean, hasAssetContexts: boolean, assetContextsLoading: boolean, onSelectItem?: () => void; }) => {

    if (isLoading) {
        return <div className="text-center py-4">Loading market data...</div>;
    }

    if (error) {
        return <div className="text-center py-4 text-error">Error loading market data</div>;
    }

    const filteredPositions = positions.filter((item: CombinedMarketData) =>
        item.pair.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const Header = () => (
        <div className="grid grid-cols-5">
            <Xs weight="regular" className="text-subtlest flex gap-1 items-center">
                Symbol <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Last price
                {!wsConnected && <span className="text-error ml-1">●</span>}
                {wsConnected && <span className="text-success ml-1">●</span>}
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Volume
                {assetContextsLoading && <span className="text-yellow-500 ml-1">●</span>}
                {hasAssetContexts && <span className="text-success ml-1">●</span>}
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                24hr change
                {assetContextsLoading && <span className="text-yellow-500 ml-1">●</span>}
                {hasAssetContexts && <span className="text-success ml-1">●</span>}
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Open interest
            </Xs>
        </div>
    );

    const Row = ({ item }: { item: typeof positions[number] }) => {
        const { add, watchlist } = useWatchlist();
        const [, setMarketToUrl] = useQueryState('market')
        const { setMarket } = useMarketStore();

        const priceChangeStr = item.price_change_pct_24h || "";
        const hasValidPriceChange = priceChangeStr.length > 0;

        const isPositive = priceChangeStr.startsWith('+');
        const isNegative = priceChangeStr.startsWith('-') || (parseFloat(priceChangeStr) < 0);
        const isInWatchlist = watchlist.some(w => w.tokenName === item.pair);
        return (
            <div className="grid grid-cols-5 cursor-pointer" onClick={() => {
                setMarket(item.market_addr)
                setMarketToUrl(item.market_addr)
                onSelectItem?.();
            }}>
                <div className="flex gap-1 items-center">
                    <Star
                        color={isInWatchlist ? '#F6B40E' : '#999999'}
                        fill={isInWatchlist ? '#F6B40E' : 'none'}
                        size={16}
                        className="cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation();
                            add({ price_change_pct_24h: item.price_change_pct_24h, tokenName: item.pair, market_addr: item.market_addr });
                        }}
                    />
                    <Xs>{item.pair}</Xs>
                    <div className="p-1 rounded-[6px] bg-gray-00 h-fit">
                        <Label10>{item.leverage}</Label10>
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    {item.last_price ? (
                        <Xs className="text-center">${item.last_price}</Xs>
                    ) : (
                        <Xs className="text-subtlest"></Xs>
                    )}
                </div>

                <div className="flex items-center justify-center">
                    {item.volume_24h ? (
                        <Xs className="text-center">{item.volume_24h}</Xs>
                    ) : (
                        <span className="text-subtlest"></span>
                    )}
                </div>

                <div className="flex items-center justify-center">
                    {hasValidPriceChange ? (
                        <Xs
                            className={`text-center ${isPositive ? "text-success" : isNegative ? "text-error" : ""
                                }`}
                        >
                            {priceChangeStr}%
                        </Xs>
                    ) : (
                        <Xs className="text-subtlest"></Xs>
                    )}
                </div>

                <div className="flex items-center justify-center">
                    <Xs className="text-center">${item.open_int}</Xs>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-3">
            <Header />
            <div className="space-y-3">
                {filteredPositions.map((item: CombinedMarketData, idx: number) => (
                    <Row key={`${item.market_addr}-${idx}`} item={item} />
                ))}
                {filteredPositions.length === 0 && (
                    <div className="text-center py-4 text-subtlest">No markets found</div>
                )}
            </div>
        </div>
    );
};