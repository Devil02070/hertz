import { Label12, Sm } from '@/components/typography'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React from 'react'

const LimitBuy = () => {
    return (
        <div className='mt-4 space-y-6'>
            <div className='space-y-1'>
                <div className='flex  justify-between'>
                    <Label12>Available to trade</Label12>
                    <Sm weight='regular' className='text-[#BC90F0] underline'>Deposit</Sm>
                </div>

                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Balance</Label12>
                    <Sm>12060.00 USDC</Sm>
                </div>
                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Current Position</Label12>
                    <Sm>0.00 ETH</Sm>
                </div>
            </div>


            {/* inputs and slider */}

            <div className='space-y-3'>
                <div className='space-y-1'>
                    <Label12 weight='regular' className='text-subtlest'>Limit Price</Label12>
                    <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">

                        <input
                            placeholder=""
                            value={0.00}
                            readOnly
                            className="bg-transparent flex-1 w-full h-full px-3 text-2xl 
               focus:outline-none focus:ring-0"
                        />

                        <button className='bg-gray-08 rounded-[8px]  p-2 h-fit'>
                            <Label12 className="text-[#BC90F0]">Mid</Label12>
                        </button>
                    </div>
                </div>

                <div className='space-y-1'>
                    <Label12 weight='regular' className='text-subtlest'>Order size</Label12>
                    <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">

                        <input
                            placeholder=""
                            value={0.00}
                            readOnly
                            className="bg-transparent flex-1 w-full h-full px-3 text-2xl 
               focus:outline-none focus:ring-0"
                        />

                        <Tabs defaultValue="account" className="w-fit">
                            <TabsList className='w-fit'>
                                <TabsTrigger value="account">ETH</TabsTrigger>
                                <TabsTrigger value="password">USD</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </div>

                <Slider />
            </div>

            {/* switch buttons */}
            <RadioGroup defaultValue="comfortable">
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="default" id="r1" />
                    <Label12>Reduce Only</Label12>
                </div>
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="comfortable" id="r2" />
                    <Label12>Take Profit / stop loss</Label12>
                </div>
            </RadioGroup>

            {/* button */}
            <Button className='w-full'>Place Order</Button>

            {/* Details */}

            <div className='space-y-4'>
                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Leverage</Label12>
                    <Label12>20x</Label12>
                </div>

                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Liquidation Price</Label12>
                    <Label12>12060.00 USDC</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Order value</Label12>
                    <Label12>0.00 ETH</Label12>
                </div>
                <div className='flex  justify-between'>
                    <Label12 className='text-subtlest'>Margin required</Label12>
                    <Label12>0.00 ETH</Label12>
                </div>
            </div>
        </div>
    )
}

export default LimitBuy
