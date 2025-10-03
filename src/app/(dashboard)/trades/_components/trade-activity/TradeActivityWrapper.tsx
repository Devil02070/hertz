import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React, { useState } from 'react';
import PositionsTable from "./PositionsTable";
import OrdersTable from "./OrdersTable";
import BalancesTable from "./BalancesTable";
import TradeHistoryTable from "./TradeHistoryTable";
import FundingHistoryTable from "./FundingHistoryTable";
import TradesFilter from "./TradesFilter";

const TradeActivityWrapper = () => {

    const [selectedPair, setSelectedPair] = useState("")

    return (
        <div className='bg-gray-03 overflow-hidden p-2 space-y-2 rounded-[12px] h-full'>

            <Tabs defaultValue="positions" className="w-full">
                <div className="flex justify-between w-full">
                    <TabsList className=''>
                        <TabsTrigger value="positions">Positions</TabsTrigger>
                        <TabsTrigger value="open-order">Open Orders</TabsTrigger>
                        <TabsTrigger value="balance">Balance</TabsTrigger>
                        <TabsTrigger value="trade-history">Trade History</TabsTrigger>
                        <TabsTrigger value="funding-history">Funding History</TabsTrigger>
                    </TabsList>
                    <TradesFilter setSelectedPair={setSelectedPair} />
                </div>

                <TabsContent value="positions">
                    <PositionsTable selectedPair={selectedPair} />
                </TabsContent>

                <TabsContent value="open-order">
                    <OrdersTable selectedPair={selectedPair} />
                </TabsContent>

                <TabsContent value="balance">
                    <BalancesTable />
                </TabsContent>

                <TabsContent value="trade-history">
                    <TradeHistoryTable selectedPair={selectedPair} />
                </TabsContent>

                <TabsContent value="funding-history">
                    <FundingHistoryTable selectedPair={selectedPair} />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default TradeActivityWrapper;
