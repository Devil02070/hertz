import React, { useState, useEffect } from "react";
import { Label12, Label10, PLg, Xs } from "../typography";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface SellLimitPositionModalProps {
    open: boolean;
    onClose: () => void;
    pair: string | null;
}

const SellLimitPositionModal: React.FC<SellLimitPositionModalProps> = ({ open, onClose, pair }) => {
    const [leverage, setLeverage] = useState<number>(1);
    const maxLeverage = 20;

    useEffect(() => {
        // Reset leverage when modal opens for a new pair
        if (open) setLeverage(1);
    }, [open, pair]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseFloat(e.target.value);
        if (isNaN(value)) value = 0;
        if (value > maxLeverage) value = maxLeverage;
        if (value < 0) value = 0;
        setLeverage(value);
    };

    const handleSliderChange = (value: number[]) => {
        setLeverage(value[0]);
    };

    const handleSubmit = () => {
        console.log("Closing position for", pair, "with leverage", leverage);
        // Add your submit logic here
        onClose(); // Close modal
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader className="border-b pb-3">
                    <DialogTitle>
                        <PLg weight="semibold">Close position (Limit)</PLg>
                    </DialogTitle>
                </DialogHeader>

                <div className="w-full bg-gray-04 space-y-3 p-2 rounded-[8px]">
                    <div className="flex gap-1 items-center">
                        <span className="flex size-2 rounded-full bg-error"></span>
                        <Xs>{pair}</Xs>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Market price</Label12>
                            <Label12>$4.5643</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Est. slippage</Label12>
                            <Label12>-0.6232%</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Order size</Label12>
                            <Label12>2006.222</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Est. PnL</Label12>
                            <Label12 className="text-error">-$0.0101</Label12>
                        </div>
                        <div className="flex justify-between">
                            <Label12 weight="regular" className="text-subtlest">Position</Label12>
                            <Label12>0.15881</Label12>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6">
                    {/* Limit price input */}
                    <div className="space-y-1">
                        <Label12 weight="regular" className="text-subtlest">
                            Limit price (USD)
                        </Label12>
                        <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">
                            <input
                                type="number"
                                placeholder="0.00"
                                value={leverage}
                                onChange={handleInputChange}
                                className="bg-transparent flex-1 h-full px-3 text-2xl focus:outline-none focus:ring-0"
                            />
                        </div>
                    </div>

                    {/* Amount input */}
                    <div className="space-y-1">
                        <Label12 weight="regular" className="text-subtlest">
                            Amount
                        </Label12>
                        <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">
                            <input
                                type="number"
                                placeholder="0.00"
                                className="bg-transparent flex-1 h-full px-3 text-2xl focus:outline-none focus:ring-0"
                            />
                        </div>
                    </div>

                    {/* Slider */}
                    <div className="flex gap-2 items-center">
                        <Slider
                            value={[leverage]}
                            onValueChange={handleSliderChange}
                            max={maxLeverage}
                            min={0}
                            step={1}
                            className="flex-1"
                        />
                        <Label10>{leverage.toFixed(1)}x</Label10>
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" className="w-[50%]">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit} className="text-error w-[50%]">Close Position</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default React.memo(SellLimitPositionModal);
