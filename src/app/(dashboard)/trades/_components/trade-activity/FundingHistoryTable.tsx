import React from "react";
import { Xs } from "@/components/typography";
import { ChevronDown, Share } from "lucide-react";
import { useFundingHistory } from "@/hooks/useFundingHistory";

const FundingHistoryTable = ({ selectedPair }: { selectedPair: string }) => {
    const { fundingHistory: funding, loading, error } = useFundingHistory();

    const filteredFundingHistory = selectedPair && selectedPair !== "all"
        ? funding.filter(p => p?.pair && p.pair.toLowerCase() === selectedPair.toLowerCase())
        : funding;

    const Header = () => (
        <div className="grid grid-cols-6">
            <Xs weight="regular" className="text-subtlest flex gap-1 items-center">
                Coin/side <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">Direction</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Position Size</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Payment</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Rate</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Date</Xs>
        </div>
    );

    const Row = ({ item }: { item: typeof funding[number] }) => {
        // const isNegativePayment = item.payment?.startsWith("-");
        const isNegativePayment = false;
        const directionColor =
            item.action?.toLowerCase().includes("open") ||
                item.action?.toLowerCase().includes("long")
                ? "text-success"
                : "text-error";

        return (
            <div className="grid grid-cols-6">
                {/* Pair */}
                <div className="flex gap-1 items-center">
                    <span className="flex size-2 rounded-full bg-success" />
                    <Xs className="text-white">{item.pair}</Xs>
                </div>

                {/* Direction */}
                <div className="flex items-center justify-center">
                    <Xs className={`text-center ${directionColor}`}>{item.action}</Xs>
                </div>

                {/* Position size */}
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{item.size}</Xs>
                </div>

                {/* Payment */}
                <div className="flex gap-1 items-center justify-center">
                    <Xs
                        className={`text-center ${isNegativePayment ? "text-error" : "text-success"
                            }`}
                    >
                        {/* {item.payment} */}
                        {"-"}
                    </Xs>
                    <Share size={14} />
                </div>

                {/* Rate */}
                <div className="flex items-center justify-center">
                    <Xs className="text-center">{"-"}</Xs>
                </div>

                {/* Date */}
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

    if (!filteredFundingHistory || filteredFundingHistory.length === 0) {
        return <div className="text-center py-6 text-subtlest">No order available.</div>;
    }

    return (
        <div className="space-y-3">
            <Header />
            <div className="space-y-3">
                {filteredFundingHistory.map((item, idx) => (
                    <Row key={idx} item={item} />
                ))}
            </div>
        </div>
    );
};

export default FundingHistoryTable;
