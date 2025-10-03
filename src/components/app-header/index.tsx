"use client"
import React, { useState } from 'react'
import Logo from '../Logo'
import Navigation from './Navigation'
import Actions from './Actions'
import { Menu, X } from 'lucide-react'

const AppHeader = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <nav className='py-2.5 flex justify-between items-center px-5 w-full bg-gray-01 relative'>
            {/* logo */}
            <Logo />

            {/* Desktop navigation - hidden on mobile */}
            <div className='hidden lg:flex'>
                <Navigation />
            </div>

            {/* Desktop actions - hidden on mobile */}
            <div className='hidden lg:flex'>
                <Actions />
            </div>

            {/* Mobile menu button */}
            <button 
                className='lg:hidden p-2 hover:bg-gray-24/60 rounded-lg transition-colors'
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile menu overlay */}
            {isMobileMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div 
                        className='fixed inset-0 bg-black/50 z-40 lg:hidden'
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    
                    {/* Mobile menu */}
                    <div className='fixed top-[70px] left-0 right-0 bg-gray-01 z-50 lg:hidden border-t border-gray-24 shadow-lg'>
                        <div className='flex flex-col p-5 gap-6'>
                            {/* Mobile Navigation */}
                            <div onClick={() => setIsMobileMenuOpen(false)}>
                                <Navigation />
                            </div>
                            
                            {/* Mobile Actions */}
                            <div onClick={() => setIsMobileMenuOpen(false)}>
                                <Actions />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </nav>
    )
}

export default AppHeader