'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Prothom Alo-style "আলোচিত বিষয়" topic bar.
// Pills are static editorial topics mapped to the closest category page
// (no dynamic topic routes exist, per project constraint).

const TOPICS: { label: string; href: string }[] = [
  { label: 'ভারত-বাংলাদেশ', href: '/category/international' },
  { label: 'জাতীয় নির্বাচন', href: '/category/politics' },
  { label: 'অভিযান', href: '/category/national' },
  { label: 'চাকরি', href: '/category/education' },
  { label: 'ডলারের দাম', href: '/category/economy' },
  { label: 'মেট্রোরেল', href: '/category/national' },
  { label: 'ডেঙ্গু', href: '/category/health' },
  { label: 'রোহিঙ্গা', href: '/category/international' },
  { label: 'বিশ্বকাপ', href: '/category/sports' },
  { label: 'পদ্মা সেতু', href: '/category/national' },
  { label: 'জাতীয় নির্বাচন পর্ব ২', href: '/category/politics' },
  { label: 'সরকার', href: '/category/politics' },
  { label: 'ইয়েমেন', href: '/category/international' },
  { label: 'রাজনীতি', href: '/category/politics' },
]

export function TopicPills() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }

  return (
    <div className='border-b border-border/40 bg-background' data-testid='topic-pills'>
      <div className='mx-auto flex max-w-7xl items-center gap-2.5 px-4 py-2.5 sm:px-6 lg:gap-3 lg:px-4'>
        <span className='shrink-0 text-[13px] font-bold text-foreground sm:text-sm'>
          আলোচিত বিষয়:
        </span>

        <div
          ref={scrollRef}
          className='flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        >
          {TOPICS.map((topic) => (
            <Link
              key={topic.label}
              href={topic.href}
              className='whitespace-nowrap rounded-full border border-border/60 bg-surface px-3 py-1 text-xs text-text-secondary transition-colors hover:border-brand hover:text-brand'
            >
              {topic.label}
            </Link>
          ))}
        </div>

        <div className='flex shrink-0 items-center gap-1.5'>
          <button
            type='button'
            aria-label='আগের বিষয়গুলো'
            onClick={() => scroll(-1)}
            className='flex h-7 w-7 items-center justify-center rounded-full border border-border/60 text-text-secondary transition-colors hover:border-brand hover:text-brand'
          >
            <ChevronLeft className='h-4 w-4' />
          </button>
          <button
            type='button'
            aria-label='পরের বিষয়গুলো'
            onClick={() => scroll(1)}
            className='flex h-7 w-7 items-center justify-center rounded-full border border-border/60 text-text-secondary transition-colors hover:border-brand hover:text-brand'
          >
            <ChevronRight className='h-4 w-4' />
          </button>
        </div>
      </div>
    </div>
  )
}
