import Link from 'next/link'
import { getLatest, getFeatured, categoryColor } from '@/lib/posts'
import { relativeTimeBn, toBn } from '@/lib/bn'
import { NewsImage } from './news-image'
import { cn } from '@/lib/utils'
import { SectionHeader } from './section-header'

/**
 * সর্বশেষ — Prothom Alo numbered list style (০১, ০২, ০৩…):
 * flat rows, thin separators, red-accent numerals for the top items.
 * Mobile rows include a small thumbnail; desktop is text-first like PA.
 */
export function LatestNews() {
  const featuredIds = new Set(getFeatured().map((n) => n.id))
  const latest = getLatest()
    .filter((n) => !featuredIds.has(n.id))
    .slice(0, 6)

  return (
    <section className='py-6 sm:py-8'>
      <SectionHeader title='সর্বশেষ' href='/category/national' />

      <div className='lg:grid lg:grid-cols-2 lg:gap-x-8'>
        {latest.map((item, i) => (
          <Link
            key={item.id}
            href={`/news/${item.id}`}
            className='group flex items-start gap-3 border-b border-border/40 py-3.5 first:pt-0'
          >
            {/* Bengali numeral — red accent for top 3 */}
            <span
              className={cn(
                'w-8 shrink-0 pt-0.5 text-right text-[24px] font-bold leading-none',
                i < 3 ? 'text-brand' : 'text-muted-foreground/35'
              )}
              aria-hidden='true'
            >
              {toBn(String(i + 1).padStart(2, '0'))}
            </span>

            {/* Mobile-only thumbnail */}
            <div className='relative h-14 w-14 shrink-0 overflow-hidden bg-muted lg:hidden'>
              <NewsImage
                src={item.image}
                alt={item.title}
                sizes='56px'
                className='img-zoom'
              />
            </div>

            {/* Text */}
            <div className='min-w-0 flex-1'>
              <span className='flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider'>
                <span className={cn('inline-block h-1.5 w-1.5 rounded-full', categoryColor(item.category))} />
                <span className='text-muted-foreground'>{item.category}</span>
              </span>
              <h3 className='mt-1 line-clamp-2 text-[14px] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand'>
                {item.title}
              </h3>
              <span className='mt-1 inline-block text-[10px] text-muted-foreground'>
                {relativeTimeBn(new Date(item.publishedAt))}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
