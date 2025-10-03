import React, { useEffect, useState } from 'react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label12 } from '@/components/typography';
import { useMarketData } from '@/hooks/useMarketData';

interface TradesFilterProps {
    setSelectedPair: (pair: string) => void
}

function TradesFilter({ setSelectedPair }: TradesFilterProps) {
    const { data, isLoading, error } = useMarketData();

    const [pairs, setPairs] = useState<string[]>([]);

    useEffect(() => {
        if (data && data.length) {
            const uniquePairs = Array.from(new Set(data.map(item => item.pair)));
            setPairs(uniquePairs);
        }
    }, [data]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error loading market data</div>;


    return (
        <div className="flex gap-2 items-center">
            <Select onValueChange={(value) => setSelectedPair(value)}>
                <SelectTrigger size="sm">
                    <Label12>
                        <SelectValue placeholder="Token" className="w-fit" />
                    </Label12>
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="all">All</SelectItem>
                        <SelectSeparator />
                        {pairs.map((pair) => (
                            <SelectItem key={pair} value={pair.toLowerCase()}>
                                {pair.toUpperCase()}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            <Select>
                <SelectTrigger size="sm">
                    <Label12>
                        <SelectValue placeholder="Filter" className="w-fit" />
                    </Label12>
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="all">All</SelectItem>
                        <SelectSeparator />
                        <SelectItem value="short">Short</SelectItem>
                        <SelectSeparator />
                        <SelectItem value="long">Long</SelectItem>
                        <SelectSeparator />
                        <SelectItem value="active">Active</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    );
}

export default TradesFilter;