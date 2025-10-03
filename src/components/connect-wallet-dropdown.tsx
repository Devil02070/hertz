import React from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from './ui/button'
import { ChevronUp, Copy, LogOut } from 'lucide-react'


const ConnectWalletDropDown = () => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger><Button variant={"outline"}>3kdix...94kk <ChevronUp /></Button></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className='flex justify-between'>Copy Address <Copy /></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className='flex justify-between'>Copy Sub Address <Copy /></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className='flex justify-between text-error focus:text-error'>Logout <LogOut className='text-error' /></DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default ConnectWalletDropDown
