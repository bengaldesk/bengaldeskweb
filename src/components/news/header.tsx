'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Search } from 'lucide-react'
import { SITE_NAME } from '@/lib/brand'

const NAV_ITEMS = [
  { label: 'প্রচ্ছদ', href: '/' },
  { label: 'বিভাগ', href: '/categories' },
  { label: 'বিশেষ প্রতিবেদন', href: '#' },
  { label: 'ভিডিও', href: '#' },
  { label: 'আমাদের সম্পর্কে', href: '/about' },
  { label: 'যোগাযোগ', href: '/contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className='border-b border-border/60 bg-white'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6'>
        {/* Logo */}
        <Link href='/' className='shrink-0'>
          <span className='text-xl font-black tracking-tight text-[#101010] sm:text-2xl'>
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className='hidden items-center gap-1 lg:flex'>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className='rounded-md px-3 py-2 text-[15px] font-medium text-[#333] transition-colors hover:bg-gray-100 hover:text-[#D32F2F]'
            >
              {item.label}
            </Link>
          ))}
          <button
            type='button'
            aria-label='Search'
            className='ml-2 rounded-full p-2 text-[#555] transition-colors hover:bg-gray-100 hover:text-[#D32F2F]'
          >
            <Search className='h-5 w-5' />
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className='flex items-center gap-2 lg:hidden'>
          <button
            type='button'
            aria-label='Search'
            className='rounded-full p-2 text-[#555] hover:bg-gray-100'
          >
            <Search className='h-5 w-5' />
          </button>
          <button
            type='button'
            aria-label='Toggle menu'
            className='rounded-full p-2 text-[#555] hover:bg-gray-100'
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav className='border-t border-border/50 bg-white lg:hidden'>
          <div className='mx-auto max-w-7xl px-4 py-2 sm:px-6'>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className='block rounded-md px-3 py-2.5 text-[15px] font-medium text-[#333] transition-colors hover:bg-gray-50 hover:text-[#D32F2F]'
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
