import Link from 'next/link'
import { cn } from '@/lib/utils'
import { getByCategory, getCategorySlug, type NewsCategory } from '@/lib/posts'
import { relativeTimeBn, toBn } from '@/lib/bn'
import { NewsImage } from './news-image'
import { SectionHeader } from './section-header'

/**
 * Prothom Alo-style category block (desktop 12-col):
 *   [ numbered text list 3 | lead story 6 (overlay headline + 2-col grid) | thumb-right rail 3 ]
 * Mobile stacks: lead → grid → numbered rows → rail rows. Single DOM, no duplication.
 */
export function CategorySection({
  category,
  className,
}: {
  category: NewsCategory
  className?: string
}) {
  const items = getByCategory(category, 12)
  if (items.length === 0) return null

  const lead = items[0]
  const numbered = items.slice(1, 5)
  let grid = items.slice(5, 7)
  let rail = items.slice(7, 9)
  // A lone grid card looks broken — fold it into the rail instead
  if (grid.length === 1) {
    rail = [...grid, ...rail]
    grid = []
  }
  const href = getCategorySlug(category)

  return (
    <section className={cn('py-6 sm:py-8', className)}>
      <SectionHeader title={category} href={href} category={category} />

      <div className='grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-12 lg:gap-x-6'>
        {/* ═══ Lead story — gradient overlay headline (PA style) ═══ */}
        <Link
          href={`/news/${lead.id}`}
          className='group col-span-2 block lg:col-span-6 lg:col-start-4 lg:row-start-1'
        >
          <div className='relative aspect-[16/9] w-full overflow-hidden bg-muted'>
            <NewsImage
              src={lead.image}
              alt={lead.title}
              priority
              sizes='(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 620px'
              className='img-zoom'
            />
            <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 pt-12 sm:p-4'>
              <h3 className='line-clamp-2 text-base font-bold leading-snug text-white sm:text-lg lg:text-xl lg:transition-colors lg:group-hover:text-white/85'>
                {lead.title}
              </h3>
            </div>
          </div>
          <p className='mt-2.5 hidden line-clamp-2 text-sm leading-relaxed text-muted-foreground lg:block'>
            {lead.excerpt}
          </p>
          <span className='mt-1.5 inline-block text-[11px] text-muted-foreground'>
            {relativeTimeBn(new Date(lead.publishedAt))}
          </span>
        </Link>

        {/* ═══ 2-col mini grid (below lead on all viewports) ═══ */}
        {grid.length > 0 && (
          <div className='col-span-2 grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-4 lg:row-start-2'>
            {grid.map((item) => (
              <Link key={item.id} href={`/news/${item.id}`} className='group block'>
                <div className='relative aspect-[16/10] w-full overflow-hidden bg-muted'>
                  <NewsImage
                    src={item.image}
                    alt={item.title}
                    sizes='(max-width: 640px) 50vw, (max-width: 1280px) 45vw, 300px'
                    className='img-zoom'
                  />
                </div>
                <h3 className='mt-2 line-clamp-2 text-[13px] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand'>
                  {item.title}
                </h3>
                <span className='mt-1 inline-block text-[10px] text-muted-foreground'>
                  {relativeTimeBn(new Date(item.publishedAt))}
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* ═══ Numbered text list — big Bengali numerals (PA signature) ═══ */}
        {numbered.length > 0 && (
          <div className='col-span-2 lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1'>
            {numbered.map((item, i) => {
              const isNew = i === 0
              return (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className={cn(
                    'group flex items-start gap-3 py-3',
                    i > 0 && 'border-t border-border/40',
                    'first:pt-0 lg:last:pb-0'
                  )}
                >
                  <span
                    className={cn(
                      'w-7 shrink-0 text-[26px] font-bold leading-none lg:w-8',
                      isNew ? 'text-brand' : 'text-muted-foreground/35'
                    )}
                    aria-hidden='true'
                  >
                    {toBn(i + 1)}
                  </span>
                  <div className='min-w-0 flex-1'>
                    <h3
                      className={cn(
                        'line-clamp-3 text-[13.5px] font-semibold leading-snug transition-colors group-hover:text-brand',
                        isNew ? 'text-brand' : 'text-foreground'
                      )}
                    >
                      {item.title}
                    </h3>
                    {isNew && (
                      <span className='mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-brand'>
                        <span className='inline-block h-1 w-1 rounded-full bg-brand' />
                        নতুন
                      </span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {/* ═══ Right rail — text left, small thumb right (PA sidebar style) ═══ */}
        {rail.length > 0 && (
          <div className='col-span-2 lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1'>
            {rail.map((item, i) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className={cn(
                  'group flex items-start gap-3 py-3',
                  i > 0 && 'border-t border-border/40',
                  'first:pt-0 lg:last:pb-0'
                )}
              >
                <div className='min-w-0 flex-1'>
                  <h3 className='line-clamp-3 text-[13px] font-semibold leading-snug text-foreground transition-colors group-hover:text-brand'>
                    {item.title}
                  </h3>
                  <span className='mt-1 inline-block text-[10px] text-muted-foreground'>
                    {relativeTimeBn(new Date(item.publishedAt))}
                  </span>
                </div>
                <div className='relative h-14 w-[74px] shrink-0 overflow-hidden bg-muted'>
                  <NewsImage
                    src={item.image}
                    alt={item.title}
                    sizes='74px'
                    className='img-zoom'
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
