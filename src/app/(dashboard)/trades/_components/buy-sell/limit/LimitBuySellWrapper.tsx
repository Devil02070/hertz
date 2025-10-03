import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LimitBuy from './LimitBuy';
import LimitSell from './LimitSell';

const LimitBuySellWrapper = () => {
    return (
        <div>
            <Tabs defaultValue="buy" className="w-full">
                <div>
                    <TabsList className='w-full'>
                        <TabsTrigger value="buy" className='text-success'>Buy/Long</TabsTrigger>
                        <TabsTrigger value="sell" className='text-error'>Sell/Short</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="buy">
                    <LimitBuy />
                </TabsContent>

                <TabsContent value="sell">
                    <LimitSell />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default LimitBuySellWrapper
