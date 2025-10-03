"use client";

import React, { useState, useEffect } from "react";
import { useQueryState } from "nuqs";
import { Label12, Xs } from "@/components/typography";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export const TIME_RANGES = [
    { label: "5y", value: { years: 5 }, interval: "1d" },
    { label: "1y", value: { years: 1 }, interval: "1d" },
    { label: "6m", value: { months: 6 }, interval: "1h" },
    { label: "3m", value: { months: 3 }, interval: "1h" },
    { label: "1m", value: { months: 1 }, interval: "15m" },
    { label: "5d", value: { days: 5 }, interval: "1m" },
    { label: "1d", value: { days: 1 }, interval: "1m" },
];

export function subtractDuration(
    fromDate: Date,
    { days, months, years }: { days?: number; months?: number; years?: number }
) {
    const date = new Date(fromDate);
    if (years) date.setFullYear(date.getFullYear() - years);
    if (months) date.setMonth(date.getMonth() - months);
    if (days) date.setDate(date.getDate() - days);
    return date;
}

function Timer() {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // 24-hour format
    const formattedTime = currentTime.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });

    const utcOffset = "+5.5";

    return (
        <Xs className="text-sm text-subtlest">
            {formattedTime} (UTC {utcOffset})
        </Xs>
    );
}


export default function SelectTimePeriod() {
    const [, setSelectedPeriod] = useQueryState("period", { defaultValue: "1d" });
    const [, setInterval] = useQueryState("interval", { defaultValue: "1m" });

    const [selectedLabel, setSelectedLabel] = useState<string>("1d");
    const [, setCurrentInterval] = useState<string>("1m");

    const handleRangeClick = (range: typeof TIME_RANGES[number]) => {
        setSelectedLabel(range.label);
        setCurrentInterval(range.interval);
        setSelectedPeriod(range.label);
        setInterval(range.interval);
    };

    const getTooltipText = (range: typeof TIME_RANGES[number]) => {
        const { label, interval } = range;
        let intervalText = "";

        if (interval.endsWith("m")) intervalText = `${interval.replace("m", "")} minute${interval === "1m" ? "" : "s"}`;
        if (interval.endsWith("h")) intervalText = `${interval.replace("h", "")} hour${interval === "1h" ? "" : "s"}`;
        if (interval.endsWith("d")) intervalText = `${interval.replace("d", "")} day${interval === "1d" ? "" : "s"}`;

        return `${label} period in ${intervalText} interval`;
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="p-1 flex justify-between bg-black items-center">
                <div className="flex justify-between gap-2 bg-black items-center">
                    {TIME_RANGES.map((range) => {
                        const isSelected = selectedLabel === range.label;
                        return (
                            <div
                                key={range.label}
                                onClick={() => handleRangeClick(range)}
                                className={`cursor-pointer px-2 py-[6px] rounded-[4px] 
                                    ${isSelected
                                        ? "bg-gray-03 shadow-[0_4px_4px_0_rgba(255,255,255,0.06)_inset] text-white"
                                        : "bg-transparent text-subtlest"
                                    }`}
                            >
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Label12>{range.label}</Label12>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>{getTooltipText(range)}</p>
                                    </TooltipContent>
                                </Tooltip>
                            </div>
                        );
                    })}
                </div>

                {/* Timer */}
                <Timer />
            </div>
        </div>
    );
}
