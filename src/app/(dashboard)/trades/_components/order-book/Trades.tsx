import { Label10, Xs } from '@/components/typography';
import { TradeData } from '@/hooks/useTrades';
import React from 'react';

interface TradesProps {
    limit?: number;
    trades: TradeData[];
    wsConnected: boolean;
    tradesError?: string | null;
    isTradesLoading: boolean;
}

const Trades: React.FC<TradesProps> = ({ trades, tradesError, isTradesLoading }: TradesProps) => {
    const getTradeType = (action: string, isProfitable: boolean) => {
        if (action.toLowerCase().includes('long') || action.toLowerCase().includes('buy')) {
            return 'success';
        } else if (action.toLowerCase().includes('short') || action.toLowerCase().includes('sell')) {
            return 'error';
        }
        return isProfitable ? 'success' : 'error';
    };

    // Helper function to format price
    const formatPrice = (price: number) => {
        return price.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Helper function to format size
    const formatSize = (size: number) => {
        return size.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 4
        });
    };

    // Helper function to format time
    const formatTime = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    if (isTradesLoading) {
        return (
            <div className='space-y-3'>
                <div className='w-full px-2 flex justify-between'>
                    <Label10 className='text-subtlest'>Price</Label10>
                    <Label10 className='text-subtlest'>Size (ETH)</Label10>
                    <Label10 className='text-subtlest'>Time</Label10>
                </div>
                <div className='flex justify-center py-4'>
                    <Xs className='text-subtlest'>Loading trades...</Xs>
                </div>
            </div>
        );
    }

    if (tradesError) {
        return (
            <div className='space-y-3'>
                <div className='w-full px-2 flex justify-between'>
                    <Label10 className='text-subtlest'>Price</Label10>
                    <Label10 className='text-subtlest'>Size (ETH)</Label10>
                    <Label10 className='text-subtlest'>Time</Label10>
                </div>
                <div className='flex justify-center py-4'>
                    <Xs className='text-error'>Error: {tradesError}</Xs>
                </div>
            </div>
        );
    }

    return (
        <div className='space-y-3 '>
            {/* Headers */}
            <div className='w-full px-2 flex justify-between'>
                <Label10 className='text-subtlest'>Price</Label10>
                <Label10 className='text-subtlest'>Size (ETH)</Label10>
                <Label10 className='text-subtlest'>Time</Label10>
            </div>

            {/* Connection Status Indicator (optional) */}
            {/* {!wsConnected && (
                <div className='flex justify-center'>
                    <Xs className='text-warning'>• Disconnected</Xs>
                </div>
            )} */}

            <div className='space-y-1 h-[584px] overflow-y-scroll hide-scrollbar'>
                {trades.length > 0 ? (
                    trades.map((trade, idx) => (
                        <TradeRow
                            key={`${trade.transaction_version}-${idx}`}
                            type={getTradeType(trade.action, trade.is_profit)}
                            price={formatPrice(trade.price)}
                            size={formatSize(trade.size)}
                            time={formatTime(trade.transaction_unix_ms)}
                        />
                    ))
                ) : (
                    <div className='flex justify-center py-4'>
                        <Xs className='text-subtlest'>No trades available</Xs>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Trades;

const TradeRow = ({
    type,
    price,
    size,
    time
}: {
    type: string;
    price: string;
    size: string;
    time: string;
}) => {
    const isSpread = type === 'spread';
    const textClass = type === 'success' ? 'text-success' : type === 'error' ? 'text-error' : '';
    const shadowClass = isSpread ? 'shadow-[inset_0_4px_4px_0_rgba(255,255,255,0.06)]' : '';

    return (
        <div className={`w-full relative rounded-[3px] p-1 flex justify-between ${shadowClass}`}>
            <div className="relative flex justify-between w-full px-1">
                <Xs weight='regular' className={textClass}>{price}</Xs>
                <Xs weight='regular'>{size}</Xs>
                <Xs weight='regular'>{time}</Xs>
            </div>
        </div>
    );
};