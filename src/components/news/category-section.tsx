import Link from 'next/link'
import { SectionHeader } from './section-header'
import { NewsImage } from './news-image'
import { relativeTimeBn } from '@/lib/bn'
import { getByCategory, getCategorySlug, categoryColor, type NewsItem } from '@/lib/posts'

const CATEGORY_HEX: Record<string, string> = {
  'রাজনীতি': '#1E40AF',
  'খেলা': '#15803D',
  'আন্তর্জাতিক': '#7E22CE',
  'প্রযুক্তি': '#0E7490',
  'অর্থনীতি': '#B45309',
  'বিনোদন': '#BE185D',
  'শিক্ষা': '#0F766E',
  'স্বাস্থ্য': '#B91C1C',
  'মতামত': '#4338CA',
  'বিশেষ প্রতিবেদন': '#C2410C',
  'লাইফস্টাইল': '#E11D48',
  'জাতীয়': '#991B1B',
}

function getColor(category: string): string {
  return CATEGORY_HEX[category] || '#555555'
}

export function CategorySection({
  category,
  variant = 'list',
}: {
  category: string
  variant?: 'list' | 'grid'
}) {
  const items = getByCategory(category)
  if (items.length === 0) return null

  const color = getColor(category)

  return (
    <section className="overflow-hidden rounded-md border border-gray-200">
      <SectionHeader title={category} color={color} />

      {variant === 'list' ? (
        <ListItems items={items} category={category} />
      ) : (
        <GridItems items={items} category={category} />
      )}
    </section>
  )
}

function ListItems({ items, category }: { items: NewsItem[]; category: string }) {
  return (
    <div className="divide-y divide-gray-200 px-4 py-3 sm:px-6">
      {items.map((item) => (
        <div key={item.id} className="py-3 first:pt-0 last:pb-0">
          <Link
            href={`/news/${item.id}`}
            className="group block"
          >
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#222] group-hover:text-[#D32F2F]">
              {item.title}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-1 text-[13px] text-muted-foreground">
            {item.excerpt}
          </p>
          <span className="mt-1 block text-[11px] text-[#999]">
            {relativeTimeBn(item.publishedAt)}
          </span>
        </div>
      ))}
    </div>
  )
}

function GridItems({ items, category }: { items: NewsItem[]; category: string }) {
  const [hero, ...rest] = items
  if (!hero) return null

  return (
    <div className="p-4 sm:p-6">
      {/* Hero card */}
      <Link
        href={`/news/${hero.id}`}
        className="group block mb-5"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-gray-100">
          <NewsImage
            src={hero.image}
            alt={hero.title}
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            priority
          />
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug text-[#222] group-hover:text-[#D32F2F] line-clamp-2">
          {hero.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {hero.excerpt}
        </p>
      </Link>

      {/* 2-col grid of remaining items */}
      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          {rest.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.id}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-gray-100">
                <NewsImage
                  src={item.image}
                  alt={item.title}
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h4 className="mt-1.5 text-[13px] font-semibold leading-snug text-[#222] line-clamp-2 group-hover:text-[#D32F2F]">
                {item.title}
              </h4>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
