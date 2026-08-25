import Link from 'next/link'
import { Flame } from 'lucide-react'
import { NewsImage } from './news-image'
import { relativeTimeBn } from '@/lib/bn'
import { getTrending } from '@/lib/posts'

export function TrendingSection() {
  const items = getTrending(10)

  return (
    <section className='mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-4'>
      {/* Section Header */}
      <div className='flex items-center gap-2'>
        <Flame className='h-6 w-6 text-[#D32F2F]' />
        <h2 className='text-[22px] font-black text-[#101010]'>
          জনপ্রিয় খবর
        </h2>
      </div>
      {/* Gradient underline: red → orange */}
      <div className='mt-1 h-[3px] w-24 bg-gradient-to-r from-[#D32F2F] to-[#F57C00]' />

      {/* Grid: 2-col mobile / 3-col tablet / 5-col desktop */}
      <div className='mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5'>
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/news/${item.id}`}
            className='group block'
          >
            {/* Thumbnail */}
            <div className='relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-gray-100'>
              <NewsImage
                src={item.image}
                alt={item.title}
                sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw'
                className='object-cover transition-transform duration-300 group-hover:scale-[1.03]'
              />
            </div>

            {/* Title */}
            <h3 className='mt-2 text-[14px] font-semibold leading-snug text-[#222] line-clamp-2 group-hover:text-[#D32F2F]'>
              {item.title}
            </h3>

            {/* Timestamp */}
            <span className='mt-1 block text-[11px] text-[#999]'>
              {relativeTimeBn(item.publishedAt)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
