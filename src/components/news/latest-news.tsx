import Link from 'next/link'
import { NewsImage } from './news-image'
import { relativeTimeBn } from '@/lib/bn'
import { getLatest } from '@/lib/posts'

export function LatestNews() {
  const items = getLatest(10)

  return (
    <section className='mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-4'>
      {/* Section Header */}
      <h2 className='text-[22px] font-black text-[#101010]'>
        সর্বশেষ
        <span className='mt-1 block h-[3px] w-16 bg-[#D32F2F]' />
      </h2>

      {/* News List */}
      <div className='mt-4'>
        {items.map((item, idx) => (
          <div
            key={item.id}
            className='flex items-start gap-4 border-b border-[#e8e8e8] py-4 last:border-b-0'
          >
            {/* Text content */}
            <div className='flex-1'>
              <Link
                href={`/news/${item.id}`}
                className='group block'
              >
                <h3 className='text-[17px] font-semibold leading-snug text-[#222] group-hover:text-[#D32F2F]'>
                  {item.title}
                </h3>
              </Link>
              <span className='mt-1.5 block text-[12px] text-[#888]'>
                {relativeTimeBn(item.publishedAt)}
              </span>
            </div>

            {/* Thumbnail */}
            <Link href={`/news/${item.id}`} className='relative h-[60px] w-[80px] shrink-0 overflow-hidden rounded-sm bg-gray-100'>
              <NewsImage
                src={item.image}
                alt={item.title}
                sizes='80px'
                className='object-cover'
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
