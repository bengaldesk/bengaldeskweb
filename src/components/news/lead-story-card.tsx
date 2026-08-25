'use client'
import Link from 'next/link'
import { NewsImage } from './news-image'
import { relativeTimeBn } from '@/lib/bn'
import type { NewsItem } from '@/lib/posts'

interface LeadStoryCardProps {
  item: NewsItem
  subItems: NewsItem[]
  showDesktopSidebars?: boolean
  leftItems?: NewsItem[]
}

/* ─── Hero image + headline ─── */
function HeroImageSection({ item }: { item: NewsItem }) {
  const catLabel = `${item.category} / `

  return (
    <Link href={`/news/${item.id}`} className='group block'>
      {/* Image container */}
      <div className='relative aspect-video w-full overflow-hidden rounded-sm bg-gray-100'>
        <NewsImage
          src={item.image}
          alt={item.title}
          sizes='(max-width: 1024px) 100vw, 66vw'
          className='object-cover transition-transform duration-300 group-hover:scale-[1.02]'
          priority
        />
      </div>

      {/* Headline */}
      <h2 className='mt-3 text-[22px] font-bold leading-tight text-[#101010] lg:text-[28px]'>
        <span className='category-eyebrow text-[#D32F2F]'>
          {catLabel}
        </span>
        {item.title}
      </h2>

      {/* Excerpt */}
      <p className='mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#555]'>
        {item.excerpt}
      </p>

      {/* Timestamp */}
      <span className='mt-2 block text-[12px] text-[#999]'>
        {relativeTimeBn(item.publishedAt)}
      </span>
    </Link>
  )
}

/* ─── Text-left + thumbnail-right row ─── */
function SubItemRow({ item }: { item: NewsItem }) {
  return (
    <Link
      href={`/news/${item.id}`}
      className='group flex gap-3 border-b border-[#eee] py-3 last:border-b-0'
    >
      <div className='flex-1'>
        <h3 className='text-[15px] font-semibold leading-snug text-[#222] group-hover:text-[#D32F2F]'>
          {item.title}
        </h3>
        <span className='mt-1 block text-[11px] text-[#999]'>
          {relativeTimeBn(item.publishedAt)}
        </span>
      </div>
      <div className='relative h-[60px] w-[80px] shrink-0 overflow-hidden rounded-sm bg-gray-100'>
        <NewsImage
          src={item.image}
          alt={item.title}
          sizes='80px'
          className='object-cover'
        />
      </div>
    </Link>
  )
}

/* ─── Sidebar item for desktop ─── */
function SidebarItem({ item }: { item: NewsItem }) {
  return (
    <Link
      href={`/news/${item.id}`}
      className='group flex gap-3 py-2.5 border-b border-[#eee] last:border-b-0'
    >
      <div className='flex-1'>
        <h4 className='text-[14px] font-medium leading-snug text-[#333] group-hover:text-[#D32F2F]'>
          {item.title}
        </h4>
        <span className='mt-1 block text-[11px] text-[#aaa]'>
          {relativeTimeBn(item.publishedAt)}
        </span>
      </div>
      <div className='relative h-[50px] w-[70px] shrink-0 overflow-hidden rounded-sm bg-gray-100'>
        <NewsImage
          src={item.image}
          alt={item.title}
          sizes='70px'
          className='object-cover'
        />
      </div>
    </Link>
  )
}

/* ─── Main component ─── */
export function LeadStoryCard({
  item,
  subItems,
  showDesktopSidebars,
  leftItems = [],
}: LeadStoryCardProps) {
  return (
    <div className='px-4 sm:px-6 lg:px-0'>
      {/* Mobile & Tablet: stacked layout */}
      <div className='lg:hidden'>
        <HeroImageSection item={item} />
        <div className='mt-4'>
          {subItems.map((sub) => (
            <SubItemRow key={sub.id} item={sub} />
          ))}
        </div>
      </div>

      {/* Desktop: 3-column layout */}
      {showDesktopSidebars && (
        <div className='hidden lg:grid lg:grid-cols-12 lg:gap-6'>
          {/* Left sidebar */}
          <div className='col-span-3 border-r border-[#e0e0e0] pr-4'>
            <h3 className='mb-3 border-b-2 border-[#D32F2F] pb-2 text-[15px] font-bold text-[#101010]'>
              বিশেষ
            </h3>
            {leftItems.map((li) => (
              <SidebarItem key={li.id} item={li} />
            ))}
          </div>

          {/* Center hero */}
          <div className='col-span-6'>
            <HeroImageSection item={item} />
            <div className='mt-4'>
              {subItems.slice(0, 4).map((sub) => (
                <SubItemRow key={sub.id} item={sub} />
              ))}
            </div>
          </div>

          {/* Right sidebar */}
          <div className='col-span-3 border-l border-[#e0e0e0] pl-4'>
            <h3 className='mb-3 border-b-2 border-[#D32F2F] pb-2 text-[15px] font-bold text-[#101010]'>
              সর্বশেষ
            </h3>
            {subItems.slice(4, 8).map((sub) => (
              <SidebarItem key={sub.id} item={sub} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
