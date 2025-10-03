"use client"
import React, { useState, useEffect } from 'react'
import { Label16 } from '../typography'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
    label: string;
    href: string;
}

const Navigation = () => {
    const pathname = usePathname(); // get current path
    const [activeItem, setActiveItem] = useState<string>("");

    const navItems: NavItem[] = [
        { label: 'Trades', href: '/trades' },
        { label: 'Leaderboard', href: '/leaderboard' },
        { label: 'Copy Trading', href: '/copy-trading' }
    ];

    const activeStyles = {
        boxShadow: "0 1px 25px 0 color(display-p3 0 0 0), 0 10px 30px -12px color(display-p3 1 1 1 / 0.32) inset"
    };

    useEffect(() => {
        const active = navItems.find(item => item.href === pathname);
        if (active) setActiveItem(active.label);
    }, [pathname]);

    return (
        <div className='flex items-center gap-3 justify-start'>
            {navItems.map((item) => (
                <Link
                    key={item.label}
                    href={item.href}
                    className={`
                        py-2 px-3 rounded-3xl cursor-pointer transition-all duration-300 ease-in-out
                        no-underline block
                        ${activeItem === item.label
                            ? 'bg-gray-24 flex items-center justify-center'
                            : 'hover:bg-gray-24/60'
                        }
                    `}
                    style={activeItem === item.label ? activeStyles : {}}
                >
                    <Label16>{item.label}</Label16>
                </Link>
            ))}
        </div>
    )
}

export default Navigation
