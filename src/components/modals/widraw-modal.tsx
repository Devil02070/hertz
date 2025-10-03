import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label12, PLg, Xs } from "../typography"
import { DialogDescription } from "@radix-ui/react-dialog"

export function WithdrawDialog() {
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button>Withdraw</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-center"><PLg weight="semibold">Withdraw USDC to Aptos</PLg></DialogTitle>
                        <DialogDescription><Xs className="text-subtlest">USDC will be sent over Aptos network to your address.</Xs></DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className='space-y-1'>
                            <Label12 weight='regular' className='text-subtlest'>Amount</Label12>
                            <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">

                                <input
                                    placeholder=""
                                    value={0.00}
                                    readOnly
                                    className="bg-transparent flex-1 h-full px-3 text-2xl 
                           focus:outline-none focus:ring-0"
                                />

                                <button className='bg-gray-08 rounded-[8px]  p-2 h-fit'>
                                    <Label12 className="text-[#BC90F0]">Max</Label12>
                                </button>
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="flex flex-col">
                        <Button type="submit" className="w-full">Withdraw to Aptos</Button>

                    </DialogFooter>
                    <Xs className="text-subtlest">Note : if any USDC will be sent over Aptos network to your address.</Xs>
                </DialogContent>
            </form>
        </Dialog>
    )
}
