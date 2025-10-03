import { H3, Label10, Label12, Label16 } from "@/components/typography";
import { Marquee } from "./marquee";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const traders = [
    {
        name: "Sandy",
        wallet: "CAH0..55XS5",
        balance: 106.25,
        pnl: 6.05,
        winRate: 80,
        copiedBy: 8,
    },
    {
        name: "Alex",
        wallet: "0x8a3..ad4e",
        balance: 542.15,
        pnl: -2.45,
        winRate: 72,
        copiedBy: 15,
    },
    {
        name: "Maya",
        wallet: "0x99c..23a1",
        balance: 1240.89,
        pnl: 12.3,
        winRate: 91,
        copiedBy: 22,
    },
    {
        name: "Leo",
        wallet: "0x4b2..dd92",
        balance: 84.67,
        pnl: -1.8,
        winRate: 65,
        copiedBy: 5,
    },
];

function TopTradersCards() {
    return (
        <div>
            <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                    <H3>Top Traders</H3>
                    <Select>
                        <SelectTrigger size="sm">
                            <Label12>
                                <SelectValue placeholder="Filter" className="w-fit" />
                            </Label12>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value="all">All</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="short">7D</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="long">15D</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="active">1M</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <Label12 className="underline text-[#CF8BFD]">View all</Label12>
            </div>

            <Marquee pauseOnHover>
                {traders.map((trader, i) => (
                    <TraderCard key={i} trader={trader} />
                ))}
            </Marquee>
        </div>
    );
}

export default TopTradersCards;

type Trader = {
    name: string;
    wallet: string;
    balance: number;
    pnl: number;
    winRate: number;
    copiedBy: number;
};

const TraderCard = ({ trader }: { trader: Trader }) => {
    const isPositive = trader.pnl >= 0;

    return (
        <div className="rounded-2xl space-y-4 border bg-gray-02 p-4 min-w-[300px]">
            {/* name */}
            <div className="flex gap-1 items-center">
                <Label16>{trader.name}</Label16>
                <RiVerifiedBadgeLine color="#C9A2F8" />
            </div>

            {/* wallet address */}
            <div className="space-y-1">
                <Label10 className="text-subtlest">Wallet Address</Label10>
                <div className="flex items-center gap-2">
                    <Label16 weight="medium">{trader.wallet}</Label16>
                    <Copy size={15} />
                </div>
            </div>

            {/* balance */}
            <div className="space-y-1">
                <Label10 className="text-subtlest">Balance</Label10>
                <Label16 weight="medium">${trader.balance.toFixed(2)}</Label16>
            </div>

            {/* pnl */}
            <div className="space-y-1">
                <Label10 className="text-subtlest">PnL</Label10>
                <H3
                    weight="semibold"
                    className={isPositive ? "text-success" : "text-red-500"}
                >
                    {isPositive ? "+" : ""}
                    {trader.pnl}%
                </H3>
            </div>

            {/* win rate + copied by */}
            <div className="space-y-1 flex justify-between">
                <div>
                    <Label10 className="text-subtlest">Win rate</Label10>
                    <H3 weight="semibold">{trader.winRate}%</H3>
                </div>
                <div className="text-right">
                    <Label10 className="text-subtlest">Copied by</Label10>
                    <H3 weight="semibold">{trader.copiedBy}</H3>
                </div>
            </div>

            <Button className="w-full">Start Copy Trading</Button>
        </div>
    );
};
