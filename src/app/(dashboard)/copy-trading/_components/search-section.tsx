"use client"
import { P, Xs } from "@/components/typography";
import { Copy, Search } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const demoTraders = [
    {
        trader: "Alex",
        wallet: "0xabc1..7890",
        balance: 15230.45,
        totalPnl: 1240.5,
        winRate: "80%",
        copiedBy: 8,
    },
    {
        trader: "Sophia",
        wallet: "0xdef4..1234",
        balance: 9875.2,
        totalPnl: -450.75,
        winRate: "65%",
        copiedBy: 3,
    },
    {
        trader: "Daniel",
        wallet: "0x789g..5678",
        balance: 20340.0,
        totalPnl: 3320.0,
        winRate: "72%",
        copiedBy: 12,
    },
    {
        trader: "Maya",
        wallet: "0x1122..3344",
        balance: 5025.9,
        totalPnl: -125.4,
        winRate: "54%",
        copiedBy: 1,
    },
];

function SearchSection() {
    const [query, setQuery] = useState("");

    // filter traders by name or wallet
    const filteredTraders = demoTraders.filter(
        (t) =>
            t.trader.toLowerCase().includes(query.toLowerCase()) ||
            t.wallet.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <Dialog>
                <DialogTrigger asChild>
                    <div className="max-w-xl rounded-[8px] mt-10 flex items-center p-2 gap-4 mx-auto bg-gray-03 cursor-pointer">
                        <Search size={14} />
                        <P className="text-subtlest">Search by username or wallet address</P>
                    </div>
                </DialogTrigger>
                <DialogContent className="w-full">
                    <div className="max-w-xl rounded-[8px] flex items-center p-2 gap-4 mx-auto bg-gray-03 ">
                        <Search size={14} />
                        <input
                            className="text-subtlest placeholder:text-subtlest bg-transparent border-none outline-none focus:ring-0 focus:outline-none focus:border-none w-full"
                            placeholder="Search by username or wallet address"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <TraderTable traders={filteredTraders} />
                </DialogContent>
            </Dialog>
        </div>
    );
}

export default SearchSection;

const TraderTable = ({ traders }: { traders: typeof demoTraders }) => {
    const Header = () => (
        <div className="grid grid-cols-7 gap-4">
            <Xs weight="regular" className="text-subtlest">Symbol</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Wallet address</Xs>
            <Xs weight="regular" className="text-subtlest text-center">Balance</Xs>
            <Xs weight="regular" className="text-subtlest text-center">PnL</Xs>
            <Xs weight="regular" className="text-subtlest text-right">Win rate</Xs>
            <Xs weight="regular" className="text-subtlest text-right">Copied by</Xs>
        </div>
    );

    const Row = ({
        trader,
        wallet,
        balance,
        totalPnl,
        winRate,
        copiedBy,
    }: (typeof demoTraders)[0]) => (
        <div className="grid grid-cols-7 gap-4 items-center">
            {/* Symbol */}
            <Xs>{trader}</Xs>

            {/* Wallet */}
            <Xs className="text-center flex gap-1 items-center">
                {wallet} <Copy size={12} />
            </Xs>

            {/* Balance */}
            <Xs className="text-center">${balance.toLocaleString()}</Xs>

            {/* Total PnL */}
            <Xs
                className={`text-center ${totalPnl < 0 ? "text-red-500" : "text-green-500"}`}
            >
                {totalPnl.toLocaleString()}
            </Xs>

            {/* Win rate */}
            <Xs className="text-right">{winRate}</Xs>

            {/* Copied by */}
            <Xs className="text-right">{copiedBy}</Xs>

            <Button>Start Copy trade</Button>
        </div>
    );

    return (
        <div className="space-y-3 max-w-7xl mx-auto mt-6">
            <div className="space-y-3 rounded-[8px] border p-2">
                <Header />
                <div className="space-y-3">
                    {traders.length > 0 ? (
                        traders.map((item, i) => <Row key={i} {...item} />)
                    ) : (
                        <P className="text-center text-subtlest py-4">
                            No traders found
                        </P>
                    )}
                </div>
            </div>
        </div>
    );
};
