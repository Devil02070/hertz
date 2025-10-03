"use client"
import type React from "react"

import { useCandlestick } from "@/hooks/useCandleStick"
import LightweightChart from "./LightWeightCandleChart"
import SelectInterval from "./SelectInterval"
import type { Time } from "lightweight-charts"
import SelectTimePeriod from "./SelectTimePeriodButton"
import { useQueryState } from "nuqs"

export const CandleStickChart = () => {

  const [interval,] = useQueryState("interval", {
    defaultValue: "1m",
  });
  const { candlesticks, loading, error, refetch } = useCandlestick(interval)
  const candlestickData = candlesticks.map((candle) => ({
    time: Math.floor(candle.t / 1000) as Time,
    open: candle.o,
    high: candle.h,
    low: candle.l,
    close: candle.c,
  }))

  if (error) {
    return (
      <div className="h-full w-full bg-black overflow-hidden min-h-0 border rounded-md">
        <SelectInterval />
        <div className="   p-4 h-[630px]  flex flex-col items-center justify-center ">
          <h3 className="text-error font-medium">Error loading chart data</h3>
          <p className="text-error text-sm mt-1">{error}</p>
          <button
            onClick={refetch}
            className="mt-2 px-3 py-1 bg-red-100 hover:bg-red-200 text-error rounded text-sm "
          >
            Retry
          </button>
        </div>
        <SelectTimePeriod />
      </div>
    )
  }

  return (
    <div className="w-full overflow-hidden border rounded-lg">
      <SelectInterval />
      <div className="relative">
        {loading && (
          <div className="absolute inset-0 bg-black  flex items-center justify-center z-10 ">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>

            </div>
          </div>
        )}

        {candlestickData.length > 0 ? (
          <LightweightChart
            data={candlestickData}
            seriesType="candlestick"
            className="h-[630px] w-full overflow-hidden"
          />
        ) : (
          <div className="border rounded-lg p-8 text-center text-gray-500 h-[671px] flex items-center justify-center min-h-0">
            No candlestick data available
          </div>
        )}
      </div>
      <SelectTimePeriod />
    </div>
  )
}