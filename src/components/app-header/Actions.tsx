import React from 'react'
import { Button } from '../ui/button'
import { Gift, Settings } from 'lucide-react'
import ConnectWalletDropDown from '../connect-wallet-dropdown'
import { DepositDialog } from '../modals/deposite-modal'
import { WithdrawDialog } from '../modals/widraw-modal'
import SettingsDropDown from '../settings-dropdown'

const Actions = () => {
    return (
        <div className='flex text-right gap-2'>
            <DepositDialog />
            <WithdrawDialog />
            <Button variant={"outline"}>1000 <Gift /></Button>
            <ConnectWalletDropDown />
            <SettingsDropDown />
        </div>
    )
}

export default Actions
