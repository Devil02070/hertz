import { Label12 } from '@/components/typography'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from 'react'
import LimitBuySellWrapper from './limit/LimitBuySellWrapper';
import MarketBuySellWrapper from './market/MarketBuySellWrapper';
import { Select, SelectContent, SelectGroup, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select';
import LeverageModal from '@/components/modals/leverage-modal';
import { useMarketStore } from '@/store/market';

const BuySellContainer = () => {
    const { market, } = useMarketStore();
    return (
        <div className="bg-gray-01 space-y-2 p-2 border h-full rounded-[12px]">
            <div className='flex justify-between items-center'>
                <LeverageModal market={market} />
                <Select>
                    <SelectTrigger
                        size="sm"
                    >
                        <Label12>
                            <SelectValue placeholder="Isolated" className="w-fit" />
                        </Label12>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="all">Isolated</SelectItem>
                            <SelectSeparator />

                            <SelectItem value="eth">Cross</SelectItem>

                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <Tabs defaultValue="limit" className="w-full">
                <div>
                    <TabsList className='w-full'>
                        <TabsTrigger value="market">Market</TabsTrigger>
                        <TabsTrigger value="limit">Limit</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="market">
                    <MarketBuySellWrapper />
                </TabsContent>

                <TabsContent value="limit">
                    <LimitBuySellWrapper />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default BuySellContainer
