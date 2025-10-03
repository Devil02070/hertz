"use client"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import AccountEquityCard from "./account-equity"
import BuySellContainer from "./buy-sell/BuySellContainer"
import { CandleStickChart } from "./chart/chart"
import OrderBook from "./order-book/OrderBook"
import TokenInfoCard from "./token-info-card/TokenInfoCard"
import TradeActivityWrapper from "./trade-activity/TradeActivityWrapper"
import MarketWatchList from "@/components/MarketWatchList"
import { usePersistedLayout } from "@/hooks/usePersistedLayout"
import { Responsive, WidthProvider } from "react-grid-layout"
import { defaultLayouts } from "@/lib/tradesLayout"

const ResponsiveGridLayout = WidthProvider(Responsive)

export const Trades = () => {

    const { layouts, isDragMode, updateLayouts, enableDragMode } = usePersistedLayout(defaultLayouts)

    return (
        <>
            <div className={`${isDragMode ? "xl:hidden" : "block"}`}>
                <MarketWatchList />
                <div className="space-y-4">
                    {/* top section */}
                    <div className="grid grid-cols-5 gap-4">
                        {/* chart and header container container 3 cols*/}
                        <div className="col-span-5 lg:col-span-3 space-y-4">
                            <TokenInfoCard />
                            <CandleStickChart />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 col-span-5 lg:col-span-2">
                            <div className=" col-span-2 md:col-span-1">
                                <OrderBook />
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <BuySellContainer />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                        <div className="lg:col-span-4">
                            <TradeActivityWrapper />
                        </div>
                        <AccountEquityCard />
                    </div>

                </div>
            </div>

            <div className={`w-full relative min-h-screen ${isDragMode ? " xl:block hidden " : "hidden"
                }`} >

                <style jsx global>{`

.react-grid-item {
                    transition: none !important;
                }

                .drag-handle {
                    position: absolute;
                    top: 12px;
                    left: 0;
                    right: 0;
                    height: 12px;
                    background:transparent;
                    
                    cursor: grab;
                    transition: all 0.2s ease;
                    z-index: 10;
                    
                    
                }
                .drag-handle:active {
                    cursor: grabbing;
                    
                }
                .react-grid-item > div {
                    position: relative;
                    top:-12px
                }
                .component-content {
                    position: relative;
                    z-index: 1;
                }
            `}</style>

                <div>
                    <MarketWatchList />
                    <ResponsiveGridLayout
                        layouts={Object.keys(layouts).length ? layouts : defaultLayouts}
                        onLayoutChange={(_, allLayouts) => updateLayouts(allLayouts)}
                        onDragStart={enableDragMode}
                        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                        cols={{ lg: 16, md: 12, sm: 8, xs: 4, xxs: 2 }}
                        rowHeight={25}
                        isDraggable
                        isResizable
                        margin={[16, 16]}
                        containerPadding={[0, 0]}
                        useCSSTransforms
                        compactType="vertical"
                        preventCollision={false}
                        autoSize
                        draggableHandle=".drag-handle"
                        style={{ minHeight: "calc(100vh - 80px)" }}
                    >
                        <div key="token-info">
                            <div className="drag-handle" />
                            <TokenInfoCard />
                        </div>
                        <div key="chart">
                            <div className="drag-handle" />
                            <CandleStickChart />
                        </div>
                        <div key="orderbook">
                            <div className="drag-handle" />
                            <OrderBook />
                        </div>
                        <div key="trade-activity">
                            <div className="drag-handle" />
                            <TradeActivityWrapper />
                        </div>
                        <div key="buy-sell">
                            <div className="drag-handle" />
                            <BuySellContainer />
                        </div>
                        <div key="account-equity">
                            <div className="drag-handle" />
                            <AccountEquityCard />
                        </div>
                    </ResponsiveGridLayout>
                </div>
            </div>
        </>
    )

}