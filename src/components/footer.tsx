import React from 'react';
import { Label12 } from './typography';
import { Copy } from 'lucide-react';
import { Button } from './ui/button';
import { RiTwitterXFill } from "react-icons/ri";
import { PiDiscordLogo, PiTelegramLogoDuotone } from "react-icons/pi";

function Footer() {
    return (
        <footer className='p-4 lg:p-2'>
            {/* Mobile Layout (< lg) */}
            <div className='flex flex-col gap-4 lg:hidden'>
                {/* Status */}
                <div className='flex justify-center'>
                    <Label12 className='text-success flex items-center gap-1'>
                        Status <span className='flex size-2 rounded-full bg-success'></span>
                    </Label12>
                </div>

                {/* Referral code */}
                <div className='rounded-[8px] border p-2 flex justify-center'>
                    <div className='flex gap-2 items-center'>
                        <Label12>Referral code</Label12>
                        <div className='flex p-[5px] items-center bg-gray-24 rounded-[8px] gap-2'>
                            <Label12>179cvFE</Label12>
                            <Copy size={15} />
                        </div>
                    </div>
                </div>

                {/* Button */}
                <div className='flex justify-center'>
                    <Button className='w-full sm:w-auto'>
                        Promote your copy trade
                    </Button>
                </div>

                {/* Links */}
                <div className='flex flex-col sm:flex-row gap-3 items-center justify-center flex-wrap'>
                    <Label12 weight='medium' className='text-subtlest'>Terms and conditions</Label12>
                    <Label12 weight='medium' className='text-subtlest'>Privacy policy</Label12>
                    <Label12 weight='medium' className='text-subtlest'>Docs</Label12>
                    <Label12 weight='medium' className='text-subtlest'>Feedback</Label12>
                </div>

                {/* Social links */}
                <div className='text-subtlest flex gap-4 justify-center text-xl'>
                    <RiTwitterXFill />
                    <PiDiscordLogo />
                    <PiTelegramLogoDuotone />
                </div>
            </div>

            {/* Desktop Layout (>= lg) */}
            <div className='hidden lg:flex items-center justify-between mx-4'>
                {/* links */}
                <div className='flex gap-8'>
                    <div>
                        <Label12 className='text-success flex items-center gap-1'>
                            Status <span className='flex size-2 rounded-full bg-success'></span>
                        </Label12>
                    </div>

                    <div className='flex gap-3 items-center'>
                        <Label12 weight='medium' className='text-subtlest'>Terms and conditions</Label12>
                        <Label12 weight='medium' className='text-subtlest'>Privacy policy</Label12>
                        <Label12 weight='medium' className='text-subtlest'>Docs</Label12>
                        <Label12 weight='medium' className='text-subtlest'>Feedback</Label12>
                    </div>
                </div>

                {/* refer code */}
                <div className='rounded-[8px] border p-1 flex'>
                    <div className='flex gap-2 items-center'>
                        <Label12>Referral code</Label12>
                        <div className='flex p-[5px] items-center bg-gray-24 rounded-[8px] gap-2'>
                            <Label12>179cvFE</Label12>
                            <Copy size={15} />
                        </div>
                    </div>
                </div>

                {/* button */}
                <div>
                    <Button>
                        Promote your copy trade
                    </Button>
                </div>

                {/* social links */}
                <div className='text-subtlest flex gap-4'>
                    <RiTwitterXFill />
                    <PiDiscordLogo />
                    <PiTelegramLogoDuotone />
                </div>
            </div>
        </footer>
    );
}

export default Footer;