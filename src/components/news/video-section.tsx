'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { VIDEOS, getCategorySlug, type NewsCategory } from '@/lib/news-data'
import { relativeTimeBn, toBn } from '@/lib/bn'
import { cn } from '@/lib/utils'
import { SectionHeader } from './section-header'

/**
 * Prothom Alo-style video carousel:
 * equal cards in a snap-scrolling row — thumbnail with play overlay + duration,
 * light-blue info panel below (title, category, time). Arrow buttons + page dots.
 */
export function VideoSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const PAGES = 3 // fixed dot count, maps scroll position 0..1
  const cardStep = 300

  const updateArrows = (el: HTMLDivElement) => {
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }

  const handleScroll = () => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setPage(max <= 0 ? 0 : Math.min(PAGES - 1, Math.round((el.scrollLeft / max) * (PAGES - 1))))
    updateArrows(el)
  }

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * cardStep * 2, behavior: 'smooth' })
  }

  const goTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollTo({ left: (i / (PAGES - 1)) * max, behavior: 'smooth' })
  }

  if (VIDEOS.length === 0) return null

  return (
    <section className='py-6 sm:py-8' id='video'>
      <SectionHeader
        title='ভিডিও'
        href='/category/entertainment'
        icon={<Play className='h-4 w-4 fill-brand text-brand' />}
      />

      <div className='relative'>
        {/* Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className='-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0'
        >
          {VIDEOS.map((v) => (
            <Link
              key={v.id}
              href={getCategorySlug(v.category as NewsCategory)}
              id={`video-${v.id}`}
              className='group block w-[240px] shrink-0 snap-start sm:w-[276px] lg:w-[calc((100%-3rem)/4)]'
            >
              {/* Thumbnail */}
              <div className='relative aspect-video w-full overflow-hidden bg-black'>
                <Image
                  src={v.thumbnail}
                  alt={v.title}
                  fill
                  sizes='(max-width: 640px) 240px, (max-width: 1024px) 276px, 25vw'
                  className='object-cover opacity-90 transition-opacity group-hover:opacity-100'
                />
                <span className='absolute inset-0 flex items-center justify-center'>
                  <span className='flex h-10 w-10 items-center justify-center rounded-full bg-brand/90 text-white transition-transform group-hover:scale-110'>
                    <Play className='h-4 w-4 translate-x-0.5 fill-white' />
                  </span>
                </span>
                <span className='absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white'>
                  {v.duration}
                </span>
              </div>

              {/* Light-blue info panel (PA signature) */}
              <div className='bg-[#e9f1fa] p-3 transition-colors group-hover:bg-[#ddebf8] dark:bg-surface dark:group-hover:bg-surface-elevated'>
                <h3 className='line-clamp-2 text-[13.5px] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand'>
                  {v.title}
                </h3>
                <div className='mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground'>
                  <span>{toBn(v.views.toLocaleString('en-US'))} ভিউ</span>
                  <span>{relativeTimeBn(new Date(v.publishedAt))}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Arrows (desktop) */}
        <button
          type='button'
          aria-label='আগের ভিডিও'
          onClick={() => nudge(-1)}
          disabled={!canLeft}
          className={cn(
            'absolute -left-3 top-[38%] z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background text-text-secondary shadow-sm transition-colors hover:border-brand hover:text-brand lg:flex',
            !canLeft && 'pointer-events-none opacity-0'
          )}
        >
          <ChevronLeft className='h-4 w-4' />
        </button>
        <button
          type='button'
          aria-label='পরের ভিডিও'
          onClick={() => nudge(1)}
          disabled={!canRight}
          className={cn(
            'absolute -right-3 top-[38%] z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background text-text-secondary shadow-sm transition-colors hover:border-brand hover:text-brand lg:flex',
            !canRight && 'pointer-events-none opacity-0'
          )}
        >
          <ChevronRight className='h-4 w-4' />
        </button>
      </div>

      {/* Page dots */}
      <div className='mt-4 flex items-center justify-center gap-1.5'>
        {Array.from({ length: PAGES }).map((_, i) => (
          <button
            key={i}
            type='button'
            aria-label={`ভিডিও পেজ ${i + 1}`}
            onClick={() => goTo(i)}
            className={cn(
              'h-1.5 w-1.5 rounded-full transition-colors',
              i === page ? 'bg-foreground' : 'bg-border-strong/50 hover:bg-muted-foreground'
            )}
          />
        ))}
      </div>
    </section>
  )
}
