"use client";
import { Label12, Xs } from "@/components/typography";
import React from "react";

// Dummy portfolio data
const demoPortfolio = [
    {
        trader: "0xabc1..7890",
        balance: 15230.45,
        allocatedFunds: 5000.0,
        totalPnl: 1240.5,
        position: "Long",
    },
    {
        trader: "0xdef4..1234",
        balance: 9875.2,
        allocatedFunds: 3000.0,
        totalPnl: -450.75,
        position: "Short",
    },
    {
        trader: "0x789g..5678",
        balance: 20340.0,
        allocatedFunds: 10000.0,
        totalPnl: 3320.0,
        position: "Long",
    },
    {
        trader: "0x1122..3344",
        balance: 5025.9,
        allocatedFunds: 2000.0,
        totalPnl: -125.4,
        position: "Short",
    },
];

function PortfolioTable() {
    const Header = () => (
        <div className="grid grid-cols-6 gap-4">
            <Xs weight="regular" className="text-subtlest">
                Trader
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Balance
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Allocated funds
            </Xs>
            <Xs weight="regular" className="text-subtlest text-center">
                Total PnL
            </Xs>
            <Xs weight="regular" className="text-subtlest text-right">
                Position
            </Xs>
            <Xs weight="regular" className="text-subtlest text-right">
                Actions
            </Xs>
        </div>
    );

    const Row = ({
        trader,
        balance,
        allocatedFunds,
        totalPnl,
        position,
    }: (typeof demoPortfolio)[0]) => (
        <div className="grid grid-cols-6 gap-4 items-center">
            {/* Trader */}
            <Xs>{trader}</Xs>

            {/* Balance */}
            <Xs className="text-center">${balance.toLocaleString()}</Xs>

            {/* Allocated funds */}
            <Xs className="text-center">${allocatedFunds.toLocaleString()}</Xs>

            {/* Total PnL */}
            <Xs
                className={`text-center ${totalPnl < 0 ? "text-red-500" : "text-green-500"
                    }`}
            >
                ${totalPnl.toLocaleString()}
            </Xs>

            {/* Position */}
            <Xs className="text-right">{position}</Xs>

            {/* Actions */}
            <div className="flex justify-end">
                <Label12 weight="regular" className="text-[#CF8BFD] underline">Manage</Label12>
            </div>
        </div>
    );

    return (
        <div className="space-y-3 max-w-7xl mx-auto mt-6">
            <div className="space-y-3 rounded-[8px] border p-2">
                <Header />
                <div className="space-y-3">
                    {demoPortfolio.map((item, i) => (
                        <Row key={i} {...item} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PortfolioTable;
