import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import SearchBar from './SearchBar'
import { Bell, Home } from 'lucide-react'
import ShoppingCartIcon from './ShoppingCartIcon'

export default function Navbar() {
    return (
        <nav className='w-full flex items-center justify-between border-b border-gray-200 pb-4' >
            <Link href="/" className='flex items-center'>
                <Image src="/logo.png" alt="Logo" width={36} height={36} className='w-6 h-6 md:w-9 md:h-9' />
                <p className='hidden md:block text-md font-semibold tracking-wider'>TEARSHOP</p>
            </Link>
            <div className="flex items-center gap-6">
                <SearchBar />
                <Link href="/">
                <Home className='w-4 h-4 text-gray-600' />
                </Link>
                <Bell className='w-4 h-4 text-gray-600' />
                <ShoppingCartIcon />
                <Link href="/login">Sign in</Link>
            </div>
        </nav>
    )
}
