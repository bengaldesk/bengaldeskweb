'use client'
import { formatBnDate, BENGALI_DAYS } from '@/lib/bn'

export function TopBar() {
  const now = new Date()
  const dayName = BENGALI_DAYS[now.getDay()]
  const dateStr = formatBnDate(now)

  return (
    <div className='border-b border-border/50 bg-[#f8f8f8]'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] text-muted-foreground sm:px-6'>
        <span>
          {dayName}, {dateStr}
        </span>
        <div className='flex items-center gap-3'>
          <a href='#' className='hover:text-foreground'>
            ইংরেজি
          </a>
          <a href='#' className='hover:text-foreground'>
            বাংলা
          </a>
        </div>
      </div>
    </div>
  )
}
