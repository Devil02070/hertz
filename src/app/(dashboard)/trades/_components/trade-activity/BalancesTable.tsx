import React from "react";
import { Xs } from "@/components/typography";
import { ChevronDown, Repeat } from "lucide-react";


const BalancesTable = () => {
    const positions = [
        {
            pair: "APT/USD",
            total_bal: "10x",
            available_bal: "565.25",
            pnl: "$4,565.25",
        },
        {
            pair: "APT/USD",
            total_bal: "10x",
            available_bal: "565.25",
            pnl: "$4,565.25",
        },
        {
            pair: "APT/USD",
            total_bal: "10x",
            available_bal: "565.25",
            pnl: "$4,565.25",
        },
    ];

    const Header = () => (
        <div className="grid grid-cols-5">
            <Xs weight="regular" className="text-subtlest w-fit flex gap-1 items-center">
                Coin/side <ChevronDown size={14} />
            </Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Total balance</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Available Balance</Xs>
            <Xs weight="regular" className="text-subtlest w-fit text-center">Est. PnL</Xs>
            <Xs weight="regular" className="text-subtlest w-full text-right">Actions</Xs>
        </div>
    );

    const Row = ({ item }: { item: typeof positions[number] }) => (
        <div className="grid grid-cols-5">
            {/* Pair & leverage */}
            <div className="flex w-fit gap-1 items-center">
                <span className="flex size-2 rounded-full bg-success" />
                <Xs>{item.pair}</Xs>
            </div>

            <div className="flex w-fit items-center justify-center">
                <Xs className="text-center">{item.available_bal}</Xs>
            </div>
            <div className="flex w-fit items-center justify-center">
                <Xs className="text-center">{item.total_bal}</Xs>
            </div>
            <div className="flex w-fit items-center justify-center">
                <Xs className="text-center">{item.pnl}</Xs>
            </div>



            {/* Actions */}
            <div className="flex w-full items-center justify-end gap-2">
                {/* <BuyMarketPositionModal />
                <BuyLimitPositionModal /> */}
                <Repeat size={14} />
            </div>
        </div>
    );

    return (
        <div className="space-y-3">
            <Header />
            <div className="space-y-3">
                {positions.map((item, idx) => (
                    <Row key={idx} item={item} />
                ))}
            </div>
        </div>
    );
};

export default React.memo(BalancesTable);
