import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { Label10, Label12, PLg, Xs } from "../typography";
import { Slider } from "../ui/slider";
import { useMarketData } from "@/hooks/useMarketData";

function LeverageModal({ market }: { market: string }) {
    const { data, isLoading } = useMarketData();
    const [leverage, setLeverage] = useState(0);
    const [isUserChanging, setIsUserChanging] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const input = inputRef.current;
        if (input) {
            const length = input.value.length;
            input.setSelectionRange(length, length); // cursor at end, no text selected
        }
    }, []);
    // Get current market from API
    const currentMarket = data?.find((m) => m.market_addr === market);

    // Max leverage from API or fallback
    const maxLeverage = currentMarket?.max_leverage
        ? parseFloat(currentMarket.max_leverage.toString().replace("x", ""))
        : 50;

    // Update leverage from API if user hasn't changed recently OR API changed
    useEffect(() => {
        if (currentMarket?.leverage) {
            const apiLeverage = parseFloat(
                currentMarket.leverage.toString().replace("x", "")
            );

            if (!isUserChanging || apiLeverage !== leverage) {
                setLeverage(apiLeverage);
                setIsUserChanging(false);
            }
        }
    }, [currentMarket?.leverage]);

    const handleSliderChange = (value: number[]) => {
        setIsUserChanging(true);
        setLeverage(value[0]);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsUserChanging(true);
        const value = e.target.value;

        if (value === "") {
            setLeverage(0);
            return;
        }

        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
            const clampedValue = Math.min(Math.max(numValue, 0), maxLeverage);
            setLeverage(clampedValue);
        }
    };

    const handleSubmit = () => {
        console.log("Submitted leverage:", leverage);
        // Add your submit logic here
    };

    if (isLoading) {
        return <div className="w-15 h-9 rounded-lg bg-gray-24 animate-pulse"></div>;
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>{leverage}x</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-center">
                        <PLg weight="semibold">Set leverage for trade</PLg>
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        <Xs className="text-subtlest">
                            Control the leverage used for DYDX positions. Maximum leverage is {maxLeverage}x.
                        </Xs>
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6">
                    <div className="space-y-1">
                        <Label12 weight="regular" className="text-subtlest">
                            Enter Leverage
                        </Label12>
                        <div className="flex items-center bg-gray-03 rounded-[8px] h-11 px-1">
                            <input
                                placeholder="0.00"
                                value={leverage}
                                onChange={handleInputChange}
                                className="bg-transparent flex-1 h-full px-3 text-2xl focus:outline-none focus:ring-0"
                            />
                        </div>
                    </div>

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
                    <Button onClick={handleSubmit} className="w-full">
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default LeverageModal;
