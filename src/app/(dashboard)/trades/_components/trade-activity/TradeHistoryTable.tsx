import React from "react";
import { Xs } from "@/components/typography";
import { ChevronDown, Share } from "lucide-react";
import { useUserTrades } from "@/hooks/useUserTrades";

const TradeHistoryTable = ({ selectedPair }: { selectedPair: string }) => {
    
    const { userTrades, loading, error } = useUserTrades();
    
    const filteredUserTrades = selectedPair && selectedPair !== "all"
        ? userTrades.filter(p => p?.pair && p.pair.toLowerCase() === selectedPair.toLowerCase())
        : userTrades;

    const Header = () => (
        <div className="grid grid-cols-8">
            <Xs weight="regular" className="text-subtlest flex gap-1 items-center">
                Coin/side <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">Direction</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Size</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Price</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Trade value</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Closed PnL</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Fee</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Date</Xs>
        </div>
    );

    const Row = ({ item }: { item: typeof userTrades[number] }) => {

        const action = (item.action ?? "").toLowerCase();
        const directionColor =
            action === "openlong" || action === "closelong"
                ? "text-green-500"
                : "text-red-500";



        return (
            <div className="grid grid-cols-8">
                {/* Pair & leverage */}
                <div className="flex gap-1 items-center">
                    <span className="flex size-2 rounded-full bg-success" />
                    <Xs>{item.pair}</Xs>
                </div>

                {/* Direction */}
                <div className="flex items-center justify-center">
                    <Xs className={`text-center ${directionColor}`}>{item.action}</Xs>
                </div>

                <div className="flex items-center justify-center">
                    <Xs className="text-center">{item.size}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{item.price}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{item.trade_value}</Xs>
                </div>
                <div className="flex gap-1 items-center justify-center">
                    <Xs
                    // className={`text-center ${item.closed_pnl?.startsWith("-")
                    //     ? "text-destructive"
                    //     : "text-success"
                    //     }`}
                    >
                        {/* {item.closed_pnl} */}
                        {"-"}
                    </Xs>
                    <Share size={14} />
                </div>
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{item.fee_amount}</Xs>
                </div>
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{new Date(item.transaction_unix_ms).toLocaleString()}</Xs>
                </div>
            </div>
        );
    };



    if (loading) {
        return <div className="text-center py-6 text-subtlest">Loading orders...</div>;
    }

    if (error) {
        return (
            <div className="text-center py-6 text-red-500">
                Failed to load positions. <button className="underline">Retry</button>
            </div>
        );
    }

    if (!filteredUserTrades || filteredUserTrades.length === 0) {
        return <div className="text-center py-6 text-subtlest">No order available.</div>;
    }


    return (
        <div className="space-y-3">
            <Header />
            <div className="space-y-3">
                {filteredUserTrades.map((item, idx) => (
                    <Row key={idx} item={item} />
                ))}
            </div>
        </div>
    );
};

export default TradeHistoryTable;
