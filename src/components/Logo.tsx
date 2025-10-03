import Image from 'next/image'
import React from 'react'
import { H1, H2 } from './typography'
import {League_Spartan} from 'next/font/google'

const font = League_Spartan({ subsets: ['latin'], weight: '400' })

const Logo = () => {
    return (
        <div>
            <H2 className={`${font.className} italic`}>Hertz</H2>
        </div>
    )
}

export default Logo
