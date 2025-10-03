import { H3, Xs } from "@/components/typography";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { ChevronDown } from "lucide-react";
import React from "react";
import type { LeaderboardData } from "@/hooks/useLeaderboard";

function LeaderBoardTable() {
    const { data: leaderboard, isLoading, isError, error } = useLeaderboard();

    const Header = () => (
        <div className="grid grid-cols-8">
            <Xs weight="regular" className="text-subtlest w-fit flex gap-1 items-center">
                Rank <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Trader</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Account Value</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Volume (All time)</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-right">PNL (All time)</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-right">ROI (All time)</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-right">Followers</Xs>
            <Xs weight="regular" className="text-subtlest w-full text-right">Points earned</Xs>
        </div>
    );

    const Row = ({ item }: { item: LeaderboardData }) => {
        const roiNegative = item.roi < 0;
        return (
            <div className="grid grid-cols-8">
                <Xs className="flex w-fit gap-1 items-center">{item.rank}</Xs>

                <div className="flex w-fit items-center justify-center">
                    <Xs className="text-center">{item.account.slice(0, 5)}</Xs>
                </div>

                <div className="flex w-fit items-center justify-center">
                    <Xs className="text-center">${item.account_value.toLocaleString()}</Xs>
                </div>

                <div className="flex w-fit items-center justify-center">
                    <Xs className="text-center">${item.volume.toLocaleString()}</Xs>
                </div>

                <div className="flex w-fit items-center justify-center">
                    <Xs className={`text-center ${roiNegative ? "text-red-500" : "text-green-500"}`}>${item.realized_pnl.toLocaleString()}</Xs>
                </div>

                <div className="flex w-fit items-center justify-center">
                    <Xs
                        className={`text-center ${roiNegative ? "text-red-500" : "text-green-500"}`}
                    >
                        {(item.roi * 100).toFixed(2)}%
                    </Xs>
                </div>

                {/* Followers + Points aren’t in API response → dummy placeholders */}
                <div className="flex w-fit items-center justify-center">
                    <Xs className="text-center">-</Xs>
                </div>

                <div className="flex w-full gap-2">
                    <Xs className="text-right w-full">-</Xs>
                </div>
            </div>
        );
    };

    const LoadingSkelton = () => {
        return (
            <div className="space-y-2">
                <div className="h-6 mx-2 rounded-[8px] w-full animate-pulse bg-gray-24"></div>
                <div className="h-6 mx-2 rounded-[8px] w-full animate-pulse bg-gray-24"></div>
                <div className="h-6 mx-2 rounded-[8px] w-full animate-pulse bg-gray-24"></div>
            </div>
        )
    }


    if (isError) return <>Error: {error?.message}</>;

    return (
        <div className="space-y-3 max-w-7xl mx-auto mt-6">
            <H3>Leaderboard</H3>
            <div className="space-y-3 rounded-[8px] border p-2">
                <Header />
                {
                    isLoading ? <LoadingSkelton /> : <div className="space-y-3">
                        {leaderboard?.items.map((item) => (
                            <Row key={item.rank} item={item} />
                        ))}
                    </div>
                }
            </div>
        </div>
    );
}

export default LeaderBoardTable;
