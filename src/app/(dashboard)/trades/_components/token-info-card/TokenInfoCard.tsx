"use client"
import { Label10, Xs } from '@/components/typography'
import { ChevronUp } from 'lucide-react'
import React from 'react'
import TokenInfoMarketDropDown from './TokenInfoMarketDropDown'
import { CombinedMarketData } from '@/types/trade'
import { useMarketData } from '@/hooks/useMarketData'

const TokenInfoCard = () => {

    const { data: positions, market, isLoading, error, wsConnected, hasAssetContexts, assetContextsLoading } = useMarketData()

    const index =
        positions?.findIndex((pos: CombinedMarketData) => pos.market_addr === market) ?? 0;

    const safeIndex = index >= 0 ? index : 0;

    const position = positions?.[safeIndex];

    return (
        <div className='bg-gray-03 overflow-hidden flex flex-col md:flex-row justify-between  md:items-center p-2 space-y-2 rounded-[12px]'>
            <div className='flex gap-4 items-center'>
                <div>
                    <TokenInfoMarketDropDown
                        positions={positions}
                        isLoading={isLoading}
                        error={error}
                        wsConnected={wsConnected}
                        hasAssetContexts={hasAssetContexts}
                        assetContextsLoading={assetContextsLoading}
                        safeIndex={safeIndex}
                        position={position}
                    />
                </div>
            </div>

            {isLoading ? (
                <div className='h-10 w-lg rounded-[12px] bg-gray-24 animate-pulse'></div>
            ) : position ? (
                <div className='flex gap-5'>
                    <div className='space-y-[3px]'>
                        <Label10 className='text-subtlest'>Mark Price</Label10>
                        <Xs weight='semibold'>${position.last_price}</Xs>
                    </div>
                    <div className='space-y-[3px]'>
                        <Label10 className='text-subtlest'>Oracle</Label10>
                        <Xs weight='semibold'>${position.oracle_price}</Xs>
                    </div>
                    <div className='space-y-[3px]'>
                        <Label10 className='text-subtlest'>24h change</Label10>
                        <Xs weight='semibold' className='text-green-500 flex items-center gap-1'>
                            {position.price_change_pct_24h}{' '}
                            <ChevronUp className='text-green-500' size={14} />
                        </Xs>
                    </div>
                    <div className='space-y-[3px]'>
                        <Label10 className='text-subtlest'>Open interest</Label10>
                        <Xs weight='semibold'>${position.open_int}</Xs>
                    </div>
                    <div className='space-y-[3px]'>
                        <Label10 className='text-subtlest'>1hr Funding</Label10>
                        <Xs weight='semibold'>0.0012%</Xs>
                    </div>
                    <div className='space-y-[3px] text-right'>
                        <Label10 className='text-subtlest'>Next Funding</Label10>
                        <Xs weight='semibold'>52:00</Xs>
                    </div>
                </div>
            ) : (
                <div>No data</div>
            )}
        </div>
    );
};

export default TokenInfoCard;
