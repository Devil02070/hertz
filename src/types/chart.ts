import {
    ChartOptions,
    DeepPartial,
    Time,
} from "lightweight-charts";

export type SeriesType =
    | "area"
    | "line"
    | "candlestick"
    | "bar"
    | "histogram"
    | "baseline";

export interface AreaData {
    time: Time;
    value: number;
}

export interface LineData {
    time: Time;
    value: number;
}

export interface CandlestickData {
    time: Time;
    open: number;
    high: number;
    low: number;
    close: number;
}

export interface BarData {
    time: Time;
    open: number;
    high: number;
    low: number;
    close: number;
}

export interface HistogramData {
    time: Time;
    value: number;
}

export interface BaselineData {
    time: Time;
    value: number;
}

export type ChartData =
    | AreaData[]
    | LineData[]
    | CandlestickData[]
    | BarData[]
    | HistogramData[]
    | BaselineData[];

export interface LightweightChartProps {
    data: ChartData;
    seriesType?: SeriesType;
    height?: number;
    chartOptions?: DeepPartial<ChartOptions>;
    className?: string;
}
