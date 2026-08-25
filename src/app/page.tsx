import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { BreakingTicker } from '@/components/news/breaking-ticker'
import { HeroSection } from '@/components/news/hero-section'
import { LatestNews } from '@/components/news/latest-news'
import { TrendingSection } from '@/components/news/trending-section'
import { AreaNewsSearch } from '@/components/news/area-news-search'
import { CategorySection } from '@/components/news/category-section'
import { MostReadSidebar } from '@/components/news/most-read-sidebar'
import { Footer } from '@/components/news/footer'
import { BackToTopButton } from '@/components/news/back-to-top-button'
import { SITE_NAME, SITE_URL } from '@/lib/brand'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <BreakingTicker />
      <HeroSection />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-4">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="lg:col-span-8 xl:col-span-9">
            <LatestNews />
            <TrendingSection />
            <AreaNewsSearch />
            <CategorySection category="রাজনীতি" />
            <CategorySection category="খেলা" />
            <CategorySection category="আন্তর্জাতিক" />
            <CategorySection category="প্রযুক্তি" variant="grid" />
            <CategorySection category="অর্থনীতি" />
          </div>

          {/* Right sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
            <div className="sticky top-20">
              <MostReadSidebar />
            </div>
          </aside>
        </div>
      </div>

      <Footer />
      <BackToTopButton />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: 'bn-BD',
          }),
        }}
      />
    </div>
  )
}
