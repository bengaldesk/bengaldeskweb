import Link from 'next/link'
import { getMostRead, getCategorySlug, categoryColor } from '@/lib/posts'

export function MostReadSidebar() {
  const items = getMostRead(5)

  return (
    <aside className="rounded-md border border-gray-200 bg-white">
      {/* Heading */}
      <div className="border-b border-gray-200 px-4 py-3">
        <h2 className="text-[17px] font-bold text-[#222]">
          সর্বাধিক পঠিত
        </h2>
        <div className="mt-1 h-[3px] w-14 bg-[#D32F2F]" />
      </div>

      {/* List */}
      <div className="divide-y divide-gray-100 px-4 py-2">
        {items.map((item, idx) => (
          <div key={item.id} className="flex items-start gap-3 py-3 first:pt-2 last:pb-2">
            {/* Number */}
            <span className="text-[20px] font-black leading-none text-[#D32F2F]">
              {idx + 1}
            </span>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <Link
                href={`/news/${item.id}`}
                className="group block"
              >
                <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#222] group-hover:text-[#D32F2F]">
                  {item.title}
                </h3>
              </Link>
              <Link
                href={getCategorySlug(item.category)}
                className={`mt-1.5 inline-block rounded-sm px-2 py-0.5 text-[11px] font-medium text-white ${categoryColor(item.category)}`}
              >
                {item.category}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
