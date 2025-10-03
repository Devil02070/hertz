import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Trades from './Trades';
import { Order } from './Orders';
import { useTrades } from '@/hooks/useTrades';
import { useMarketStore } from '@/store/market';
import { useOrderBook } from '@/hooks/useOrderBook';

const OrderBook = () => {
  const { market, } = useMarketStore();
  const { trades, loading: isTradesLoading, error: tradesError, wsConnected } = useTrades(market, 50);
  const { asksMap, bidsMap, wsConnected: isOrderWsConnected, loading } = useOrderBook(market);

  return (
    <div className="bg-gray-01 p-2 border rounded-[12px] h-full">
      <Tabs defaultValue="order-book" className="w-full">
        <div className='bg-gray-03 p-2 rounded-[12px] border'>
          <TabsList className='w-full'>
            <TabsTrigger value="order-book">Order book</TabsTrigger>
            <TabsTrigger value="trades">Trades</TabsTrigger>
          </TabsList>

          <div className='flex mt-3 justify-end'>
            <Tabs defaultValue="account" className="w-fit">
              <TabsList className='w-fit'>
                <TabsTrigger value="account">ETH</TabsTrigger>
                <TabsTrigger value="password">USD</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <TabsContent value="order-book" className='min-h-[606px]'>
          <Order asksMap={asksMap} bidsMap={bidsMap} market={market} isOrderWsConnected={isOrderWsConnected && !loading} />
        </TabsContent>

        <TabsContent value="trades" >
          <Trades trades={trades} isTradesLoading={isTradesLoading} tradesError={tradesError} wsConnected={wsConnected} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default OrderBook


