import React, { useState } from "react";
import { Label10, Label12, Xs } from "@/components/typography";
import { ChevronDown, Repeat, Share } from "lucide-react";
import { SimplifiedPosition, usePositions } from "@/hooks/usePositions";
import BuyLimitPositionModal from "@/components/modals/buy-limit-position-modal";
import SellLimitPositionModal from "@/components/modals/sell-limit-position-modal";
import SellMarketPositionModal from "@/components/modals/sell-market-position-modal";
import BuyMarketPositionModal from "@/components/modals/buy-market-position-modal";

const PositionsTable = ({
    selectedPair
}: {
    selectedPair: string
}) => {



    const { positions, loading, error } = usePositions(
        "0x1824d7cd50be70f4c3a8a6ac266d35e928b665fb91ef74d1b5165645e01e997a"
    );

    const [openLimitModalFor, setOpenLimitModalFor] = useState<{
        type: "buy" | "sell";
        pair: string | null
    } | null>(null)


    const [openMarketModalFor, setOpenMarketModalFor] = useState<{
        type: "buy" | "sell";
        pair: string | null
    } | null>(null)

    const formatNumber = (num: number | string) => {
        const n = Number(num);
        if (isNaN(n)) return "-";
        if (Math.abs(n) > 1000000) return (n / 1000000).toFixed(2) + "M";
        if (Math.abs(n) > 1000) return (n / 1000).toFixed(2) + "K";
        return n.toFixed(2);
    };

    const filteredPositions = selectedPair && selectedPair !== "all"
        ? positions.filter(p => p?.pair && p.pair.toLowerCase() === selectedPair.toLowerCase())
        : positions;

    const Header = () => (
        <div className="grid grid-cols-10">
            <Xs weight="regular" className="text-subtlest flex gap-1 items-center">
                Coin/side <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">Size</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Value</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Entry price</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Mark price</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Est. Liq. price</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Est. PnL</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Margin</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Funding</Xs>
            <Xs weight="regular" className="text-subtlest text-right">Actions</Xs>
        </div>
    );

    type RowProps = { item: SimplifiedPosition };

    const Row = React.memo(({ item }: RowProps) => {
        const isProfit = (item.entryPrice ?? 0) > (item.estimatedLiqPrice ?? 0);

        return (
            <div className="grid grid-cols-10 items-center gap-2">
                <div className="flex gap-1 items-center">
                    <span className={`flex w-2 h-2 rounded-full ${isProfit ? "bg-success" : "bg-error"}`} />
                    <Xs>{item.pair}</Xs>
                    <div className="p-1 rounded-[6px] bg-gray-00 h-fit">
                        <Label10>{item.user_leverage}x</Label10>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>{formatNumber(item.size ?? 0)}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${item.value}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${item.entryPrice}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${item.markPrice}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${item.estimatedLiqPrice?.toFixed(3)}</Xs>
                </div>
                <div className="flex items-center gap-2 justify-center">
                    <Xs className={`text-center ${isProfit ? "text-success" : "text-red-500"}`}>
                        {item.estPnL?.toFixed(4)}
                    </Xs>
                    <Share size={14} />
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${formatNumber(Number(item.estimatedLiqPrice) * Number(item.size))}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs>${item.funding?.toFixed(6)}</Xs>
                </div>
                <div className="flex items-center justify-end gap-2">
                    <button
                        className="text-[#BC90F0] underline"
                        onClick={() => setOpenMarketModalFor({ type: isProfit ? "buy" : "sell", pair: item.pair })}
                    >
                        <Label12 className="text-right text-[#BC90F0] underline cursor-pointer">
                            Market
                        </Label12>
                    </button>
                    <button
                        className="text-[#BC90F0] underline"
                        onClick={() => setOpenLimitModalFor({ type: isProfit ? "buy" : "sell", pair: item.pair })}
                    >
                        <Label12 className="text-right text-[#BC90F0] underline cursor-pointer">
                            Limit
                        </Label12>
                    </button>
                    <Repeat size={14} />
                </div>
            </div>
        );
    }, (prev, next) => {
        return JSON.stringify(prev.item) === JSON.stringify(next.item);
    });

    Row.displayName = 'Row';

    if (loading) return <div className="text-center py-6 text-subtlest">Loading positions...</div>;
    if (error) return (
        <div className="text-center py-6 text-red-500">
            Failed to load positions. <button className="underline">Retry</button>
        </div>
    );
    if (!filteredPositions || filteredPositions.length === 0)
        return <div className="text-center py-6 text-subtlest">No positions available.</div>;

    return (
        <div className="space-y-3">
            <Header />
            <div className="space-y-3">
                {filteredPositions.map((item, idx) => (
                    <Row key={idx} item={item} />
                ))}
            </div>

            {
                openLimitModalFor && openLimitModalFor.type === "buy" && (
                    <BuyLimitPositionModal
                        open={true}
                        onClose={() => setOpenLimitModalFor(null)}
                        pair={openLimitModalFor.pair}
                    />
                )
            }

            {openLimitModalFor && openLimitModalFor.type === "sell" && (
                <SellLimitPositionModal
                    open={true}
                    onClose={() => setOpenLimitModalFor(null)}
                    pair={openLimitModalFor.pair}
                />
            )}

            {openMarketModalFor && openMarketModalFor.type === "sell" && (
                <SellMarketPositionModal
                    open={true}
                    onClose={() => setOpenMarketModalFor(null)}
                    pair={openMarketModalFor.pair}
                />
            )}

            {openMarketModalFor && openMarketModalFor.type === "buy" && (
                <BuyMarketPositionModal
                    open={true}
                    onClose={() => setOpenMarketModalFor(null)}
                    pair={openMarketModalFor.pair}
                />
            )}
        </div>
    );
};

export default PositionsTable;
