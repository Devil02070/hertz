import React, { useState } from "react";
import { Label10, Label12, PLg, Xs } from "../typography";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@radix-ui/react-dialog";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";


function EditTpSlModal() {
    const [leverage, setLeverage] = useState<number>(1);
    const maxLeverage = 20;


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseFloat(e.target.value);
        if (isNaN(value)) value = 0;
        if (value > maxLeverage) value = maxLeverage;
        if (value < 0) value = 0;
        setLeverage(value);
    };



    const handleSubmit = () => {
        console.log("Selected leverage:", leverage);
    };

    return (
        <Dialog >
            <DialogTrigger>
                <Label12 weight='regular' className='text-[#BC90F0] underline'>Est: 0.00% | Max: 0.5%</Label12>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader className="border-b pb-3">
                    <DialogTitle>
                        <PLg weight="semibold">Edit TP/SL</PLg>
                    </DialogTitle>
                </DialogHeader>


                <div className="w-full bg-gray-04 space-y-3 p-2 rounded-[8px]">
                    <div className="flex gap-1 items-center">
                        <span className="flex size-2 rounded-full bg-success "></span>
                        <Xs>APT/USD</Xs>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Size</Label12>
                            <Label12>$4.5643</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Entry price</Label12>
                            <Label12>-0.6232%</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Market price</Label12>
                            <Label12>2006.222</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Liquidation Price:</Label12>
                            <Label12 className="text-error">-$0.0101</Label12>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2  gap-6">
                    {/* Input Box */}
                    <div className="space-y-1">
                        <Label12 weight="regular" className="text-subtlest">
                            TP Price
                        </Label12>
                        <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">
                            <input
                                placeholder="0.00"
                                value={leverage}
                                onChange={handleInputChange}
                                className="bg-transparent flex-1 h-full w-[100px] px-3 text-2xl focus:outline-none focus:ring-0"
                            />
                            <Tabs defaultValue="%" className="w-fit">
                                <TabsList className='w-fit'>
                                    <TabsTrigger value="%">%</TabsTrigger>
                                    <TabsTrigger value="$">$</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                        <Label10 className="text-[#93AFFF]">+$10 | 25% gain</Label10>
                    </div>
                    <div className="space-y-1">
                        <Label12 weight="regular" className="text-subtlest">
                            SL price
                        </Label12>
                        <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">
                            <input
                                placeholder="0.00"
                                value={leverage}
                                onChange={handleInputChange}
                                className="bg-transparent flex-1 w-[100px] h-full px-3 text-2xl focus:outline-none focus:ring-0"
                            />
                            <Tabs defaultValue="%" className="w-fit">
                                <TabsList className='w-fit'>
                                    <TabsTrigger value="%">%</TabsTrigger>
                                    <TabsTrigger value="$">$</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                        <Label10 className="text-[#93AFFF]" >+$10 | 25% gain</Label10>
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant={"outline"} className="w-[50%]">
                            Cancel
                        </Button>
                    </DialogClose>
                    <Button onClick={handleSubmit} className="w-[50%]">
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default React.memo(EditTpSlModal);
