import { DepositDialog } from '@/components/modals/deposite-modal'
import { Label12 } from '@/components/typography'
import React from 'react'

const AccountEquityCard = () => {
    return (
        <div className="bg-gray-01 w-full space-y-2 p-2 border rounded-[12px] h-full">
            <div className='space-y-4'>

                <div>
                    <Label12>Account Equity</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>Balance</Label12>
                    <div className='flex gap-2 items-center'>
                        <Label12>$0.00</Label12>
                        <DepositDialog isButtonTrigger={false} />
                    </div>
                </div>

                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>Equity</Label12>
                    <Label12>$0.00</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>PnL (Unrealized)</Label12>
                    <Label12>-$0.00</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>Funding cost (Unrealized)</Label12>
                    <Label12>$0.00</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>Cross-margin ratio</Label12>
                    <Label12>0.00%</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 weight='regular' className='text-subtlest'>Maintenance margin</Label12>
                    <Label12>$0.00</Label12>
                </div>
            </div>
        </div>
    )
}

export default AccountEquityCard
