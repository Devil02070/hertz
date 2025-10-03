/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"
import type { LightweightChartProps } from "@/types/chart"
import {
    createChart,
    type IChartApi,
    type ISeriesApi,
    CandlestickSeries,
    type ChartOptions,
    type DeepPartial,
    ColorType,
} from "lightweight-charts"
import { useEffect, useRef, useState, useCallback } from "react"
import { useQueryState } from "nuqs"

const LightweightChart: React.FC<LightweightChartProps> = ({
    data,
    chartOptions = {},
    className = "h-[635px]",
}) => {
    const chartContainerRef = useRef<HTMLDivElement>(null)
    const chartRef = useRef<IChartApi | null>(null)
    const seriesRef = useRef<ISeriesApi<any> | null>(null)
    const [isClient, setIsClient] = useState(false)
    const [isWatchListOpen,] = useQueryState("watchlist")

    const getDefaultChartOptions = (containerWidth: number, containerHeight: number): DeepPartial<ChartOptions> => ({
        layout: {
            textColor: "#333",
            background: {
                type: ColorType.Solid,
                color: "",
            },
        },
        width: containerWidth,
        height: containerHeight,
        rightPriceScale: {
            borderColor: "#363636",
        },
        timeScale: {
            borderColor: "#363636",
        },
        grid: {
            vertLines: {
                visible: false,
            },
            horzLines: {
                visible: false,
            },
        },
        ...chartOptions,
    })

    const seriesOptions = {
        upColor: "#00AE00",
        downColor: "#F94639",
        borderVisible: false,
        wickUpColor: "#00AE00",
        wickDownColor: "#F94639",
    }

    const handleResize = useCallback((entries: ResizeObserverEntry[]) => {
        if (!chartRef.current) return

        for (const entry of entries) {
            const { width, height } = entry.contentRect
            const newWidth = Math.max(Math.floor(width), 100)
            const newHeight = Math.max(Math.floor(height), 100)

            try {
                chartRef.current.resize(newWidth, newHeight)
            } catch (error) {
                console.warn("Chart resize failed:", error)
            }
        }
    }, [isWatchListOpen])

    useEffect(() => {
        setIsClient(true)
    }, [])

    useEffect(() => {
        if (!isClient || !chartContainerRef.current) return

        const container = chartContainerRef.current
        const containerWidth = container.clientWidth
        const containerHeight = container.clientHeight

        const width = Math.max(containerWidth, 100)
        const height = Math.max(containerHeight, 100)

        const chart = createChart(container, getDefaultChartOptions(width, height))
        chartRef.current = chart

        const series = chart.addSeries(CandlestickSeries, seriesOptions)
        seriesRef.current = series

        series.setData(data)
        chart.timeScale().fitContent()

        const resizeObserver = new ResizeObserver((entries) => {
            requestAnimationFrame(() => handleResize(entries))
        })

        resizeObserver.observe(container)

        return () => {
            resizeObserver.disconnect()
            chart.remove()
        }
    }, [isClient, handleResize, isWatchListOpen])

    useEffect(() => {
        if (seriesRef.current && data) {
            seriesRef.current.setData(data)
        }
    }, [data])

    useEffect(() => {
        if (chartRef.current && chartContainerRef.current) {
            const containerWidth = chartContainerRef.current.clientWidth
            const containerHeight = chartContainerRef.current.clientHeight
            chartRef.current.applyOptions(getDefaultChartOptions(containerWidth, containerHeight))
        }
    }, [chartOptions, handleResize, isWatchListOpen])

    if (!isClient) {
        return <div>Loading chart...</div>
    }

    return (
        <div className={className}>
            <div
                ref={chartContainerRef}
                style={{
                    width: "100%",
                    height: "630px",
                    position: "relative",
                }}
            />
        </div>
    )
}

export default LightweightChart;