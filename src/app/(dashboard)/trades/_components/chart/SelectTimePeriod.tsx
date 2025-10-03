"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Calendar as UICalendar } from "@/components/ui/calendar"
import { CalendarIcon, Clock } from "lucide-react"
import { format } from "date-fns"

export interface CalendarValue {
    type: "range" | "single"
    startDate?: Date
    endDate?: Date
    singleDate?: Date
    startTime?: string
    endTime?: string
    singleTime?: string
}

interface CalendarDialogProps {
    value?: CalendarValue | null
    onChange?: (value: CalendarValue | null) => void
}

export function CalendarDialog({ value, onChange }: CalendarDialogProps) {
    const [open, setOpen] = useState(false)
    const [activeTab, setActiveTab] = useState<"date" | "custom">("custom")

    // Range state
    const [rangeStart, setRangeStart] = useState<Date | undefined>(value?.startDate)
    const [rangeEnd, setRangeEnd] = useState<Date | undefined>(value?.endDate)
    const [startTime, setStartTime] = useState(value?.startTime || "00:00")
    const [endTime, setEndTime] = useState(value?.endTime || "14:15")

    // Single date state
    const [singleDate, setSingleDate] = useState<Date | undefined>(value?.singleDate)
    const [singleTime, setSingleTime] = useState(value?.singleTime || "09:00")

    const handleRangeSelect = (range: { from?: Date; to?: Date } | undefined) => {
        setRangeStart(range?.from)
        setRangeEnd(range?.to)
    }

    const handleApply = () => {
        if (activeTab === "custom" && rangeStart && rangeEnd) {
            // combine date + time into milliseconds
            const startMillis = new Date(
                `${format(rangeStart, "yyyy-MM-dd")}T${startTime}`
            ).getTime()
            const endMillis = new Date(
                `${format(rangeEnd, "yyyy-MM-dd")}T${endTime}`
            ).getTime()

            console.log("Custom range start:", startMillis)
            console.log("Custom range end:", endMillis)

            onChange?.({
                type: "range",
                startDate: rangeStart,
                endDate: rangeEnd,
                startTime,
                endTime,
            })
        } else if (activeTab === "date" && singleDate) {
            // here we fix: startTime always "00:00", endTime = selected time
            const startMillis = new Date(
                `${format(singleDate, "yyyy-MM-dd")}T00:00`
            ).getTime()
            const endMillis = new Date(
                `${format(singleDate, "yyyy-MM-dd")}T${singleTime}`
            ).getTime()

            console.log("Single date start:", startMillis)
            console.log("Single date end:", endMillis)
            onChange?.({
                type: "range",
                startDate: singleDate,
                endDate: singleDate,
                startTime: "00:00",
                endTime: singleTime,
            })
        }
        setOpen(false)
    }


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 hover:bg-accent hover:text-accent-foreground transition-colors bg-transparent"
                >
                    <CalendarIcon className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[420px] w-[95vw] max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-4 border-b">
                    <h2 className="text-lg font-semibold">Go to</h2>
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={(value) => setActiveTab(value as "date" | "custom")}
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="date" className="transition-all">
                            Date
                        </TabsTrigger>
                        <TabsTrigger value="custom" className="transition-all">
                            Custom Range
                        </TabsTrigger>
                    </TabsList>

                    {/* custom range */}
                    <TabsContent value="custom" className="space-y-4 mt-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-3 rounded-lg border transition-colors">
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate">
                                        {rangeStart
                                            ? format(rangeStart, "yyyy/MM/dd")
                                            : "Start Date"}
                                    </div>
                                </div>
                                <CalendarIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <label htmlFor="start-time" className="sr-only">
                                        Start time
                                    </label>
                                    <Input
                                        id="start-time"
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                        className="h-8 px-2 text-sm border border-input bg-background hover:bg-accent/50 focus:bg-background focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors"
                                        aria-label="Start time"
                                        title="Select start time (24-hour format)"
                                    />
                                </div>
                                <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            </div>

                            <div className="flex items-center gap-3 p-3 rounded-lg border transition-colors">
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate">
                                        {rangeEnd ? format(rangeEnd, "yyyy/MM/dd") : "End Date"}
                                    </div>
                                </div>
                                <CalendarIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <label htmlFor="end-time" className="sr-only">
                                        End time
                                    </label>
                                    <Input
                                        id="end-time"
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                        className="h-8 px-2 text-sm border border-input bg-background hover:bg-accent/50 focus:bg-background focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors"
                                        aria-label="End time"
                                        title="Select end time (24-hour format)"
                                    />
                                </div>
                                <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-center">
                            <UICalendar
                                mode="range"
                                selected={{
                                    from: rangeStart,
                                    to: rangeEnd,
                                }}
                                onSelect={handleRangeSelect}
                                className="rounded-md border w-full"
                            />
                        </div>
                    </TabsContent>

                    {/* single date */}
                    <TabsContent value="date" className="space-y-4 mt-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-3 rounded-lg border transition-colors">
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate">
                                        {singleDate
                                            ? format(singleDate, "yyyy/MM/dd")
                                            : "Select Date"}
                                    </div>
                                </div>
                                <CalendarIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <label htmlFor="single-time" className="sr-only">
                                        Time
                                    </label>
                                    <Input
                                        id="single-time"
                                        type="time"
                                        value={singleTime}
                                        onChange={(e) => setSingleTime(e.target.value)}
                                        className="
                      h-8 px-2 text-sm border 
                      bg-background text-white 
                      focus:bg-white focus:ring-2 focus:ring-ring focus:ring-offset-2 
                      transition-colors 
                      [color-scheme:dark]
                      [&::-webkit-calendar-picker-indicator]:filter-invert-0
                    "
                                        aria-label="Select time"
                                        title="Select time (24-hour format)"
                                    />
                                </div>
                                <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-center">
                            <UICalendar
                                mode="single"
                                selected={singleDate}
                                onSelect={setSingleDate}
                                className="rounded-md border w-full"
                            />
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="flex justify-between gap-3 pt-4 border-t">
                    <Button
                        variant="outline"
                        onClick={() => setOpen(false)}
                        className="flex-1 sm:flex-none hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleApply}
                        className="flex-1 sm:flex-none transition-colors"
                        disabled={
                            (activeTab === "custom" && (!rangeStart || !rangeEnd)) ||
                            (activeTab === "date" && !singleDate)
                        }
                    >
                        Go To
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
