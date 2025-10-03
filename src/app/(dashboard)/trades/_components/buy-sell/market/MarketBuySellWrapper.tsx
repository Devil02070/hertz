import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MarketBuy from './MarketBuy';
import MarketSell from './MarketSell';

const MarketBuySellWrapper = () => {
    return (
        <div>
            <Tabs defaultValue="buy" className="w-full">
                <div>
                    <TabsList className='w-full'>
                        <TabsTrigger value="buy" className='text-success'>Buy/Long</TabsTrigger>
                        <TabsTrigger value="sell">Sell/Short</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="buy">
                    <MarketBuy />
                </TabsContent>

                <TabsContent value="sell">
                    <MarketSell />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default MarketBuySellWrapper
