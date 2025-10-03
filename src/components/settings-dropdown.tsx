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
import { Settings } from 'lucide-react'
import { usePersistedLayout } from '@/hooks/usePersistedLayout'
import { defaultLayouts } from '@/lib/tradesLayout'


const SettingsDropDown = () => {

    const { enableDragMode, reset, isDragMode } = usePersistedLayout(defaultLayouts)

    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Button size={"icon"}>
                    <Settings />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Settings</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {
                    !isDragMode ?
                        <DropdownMenuItem className='flex justify-between' onClick={enableDragMode}>
                            Enable Drag Mode
                        </DropdownMenuItem>
                        :
                        <DropdownMenuItem className='flex justify-between' onClick={reset}>
                            Disable Drag Mode
                        </DropdownMenuItem>
                }

            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default SettingsDropDown
