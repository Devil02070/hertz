import { H3, Label12 } from '@/components/typography';
import React from 'react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import PortfolioTable from './portfolio-table';


function Portfolio() {
    return (
        <div>
            {/* heading */}
            <div className='flex w-full justify-between items-center'>
                <H3>Portfolio / Active Copy trades</H3>

                <div className='flex gap-4 items-center '>
                    <Select>
                        <SelectTrigger size="sm">
                            <Label12>
                                <SelectValue placeholder="Token" className="w-fit" />
                            </Label12>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value="all">All</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="short">Eth</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="long">Long</SelectItem>
                                <SelectSeparator />
                                <SelectItem value="active">Active</SelectItem>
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
            </div>

            {/* table */}
            <PortfolioTable />
        </div>
    );
}

export default Portfolio;