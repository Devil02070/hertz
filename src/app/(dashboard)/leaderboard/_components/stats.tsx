import { H3, Label12 } from '@/components/typography';
import { Gift } from 'lucide-react';
import React from 'react';


function Stats() {
    return (
        <section className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto'>
            <div className='rounded-2xl space-y-4 border bg-gray-02 p-4'>
                <Label12>Total Points</Label12>
                <div className='flex gap-2 items-center'>
                    <H3 weight='bold'>0</H3>
                    <Gift size={15} />
                </div>
            </div>
            <div className='rounded-2xl space-y-4 border bg-gray-02 p-4'>
                <Label12>Your Rank</Label12>
                <div className='flex gap-2 items-center'>
                    <H3 weight='bold'>#5100th</H3>
                </div>
            </div>
            <div className='rounded-2xl space-y-4 border bg-gray-02 p-4'>
                <Label12>Trader Points</Label12>
                <div className='flex gap-2 items-center'>
                    <H3 weight='bold'>0</H3>
                    <Gift size={15} />
                </div>
            </div>
            <div className='rounded-2xl space-y-4 border bg-gray-02 p-4'>
                <Label12>Referral Points</Label12>
                <div className='flex gap-2 items-center'>
                    <H3 weight='bold'>0</H3>
                    <Gift size={15} />
                </div>
            </div>
            <div className='rounded-2xl space-y-4 border bg-gray-02 p-4'>
                <Label12>Earning Froming Copiers</Label12>
                <div className='flex gap-2 items-center'>
                    <H3 weight='bold'>0</H3>
                    <Gift size={15} />
                </div>
            </div>
        </section>
    );
}

export default Stats;