import { LeadStoryCard } from './lead-story-card'
import { getFeatured, getLatest } from '@/lib/posts'

export function HeroSection() {
  const latestAll = getLatest(20)
  const [hero, ...latestRest] = latestAll
  const featured = getFeatured().filter((item) => item.id !== hero?.id)
  const leftItems = featured.slice(0, 3)
  const shownIds = new Set(
    [hero?.id, ...leftItems.map((i) => i.id)].filter(Boolean)
  )
  const subItems = latestRest
    .filter((i) => !shownIds.has(i.id))
    .slice(0, 8)

  return (
    <section>
      <div className='mx-auto max-w-7xl lg:px-4 lg:py-4'>
        {hero && (
          <LeadStoryCard
            item={hero}
            subItems={subItems}
            showDesktopSidebars
            leftItems={leftItems}
          />
        )}
      </div>
      <div className='mx-4 h-px bg-[#e0e0e0] sm:mx-6 lg:mx-auto lg:max-w-7xl lg:px-4' />
    </section>
  )
}
