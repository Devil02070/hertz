"use client";

import React from "react";
import { Label12 } from "@/components/typography";
import { useQueryState } from "nuqs";

const intervals = ["1m", "5m", "15m", "1h", "4h", "1d"];

const SelectInterval = () => {
    const [selected, setSelectedInterval] = useQueryState("interval", {
        defaultValue: "1m",
    });

    return (
        <>
            <div className="p-1 flex gap-2 bg-black items-center">
                {intervals.map((interval) => {
                    const isSelected = interval === selected;
                    return (
                        <div
                            key={interval}
                            onClick={() => setSelectedInterval(interval)}
                            className={`cursor-pointer px-2 py-[6px] rounded-[4px]  
              ${isSelected ? "bg-gray-03 shadow-[0_4px_4px_0_rgba(255,255,255,0.06)_inset] text-white" : "bg-transparent text-subtlest"}`}
                        >
                            <Label12>{interval}</Label12>
                        </div>
                    );
                })}
            </div>
            {/* <CalendarDialog /> */}
           
        </>
    );
};

export default SelectInterval;
