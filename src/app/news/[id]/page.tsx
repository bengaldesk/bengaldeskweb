import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { getById, getRelated, getCategorySlug, categoryColor } from '@/lib/posts'
import { relativeTimeBn, formatBnDate } from '@/lib/bn'
import { NewsImage } from '@/components/news/news-image'
import { Footer } from '@/components/news/footer'
import { BackToTopButton } from '@/components/news/back-to-top-button'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const article = getById(id)
  if (!article) {
    notFound()
  }

  const related = getRelated(id, 4)
  const catUrl = getCategorySlug(article.category)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-[13px] text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              প্রচ্ছদ
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={catUrl} className="hover:text-foreground">
              {article.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="line-clamp-1 text-foreground">
              {article.title}
            </span>
          </nav>

          {/* Article title */}
          <h1 className="text-2xl font-bold leading-tight font-display text-[#111] sm:text-3xl">
            {article.title}
          </h1>

          {/* Meta row */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px]">
            <Link
              href={catUrl}
              className={`rounded-sm px-2.5 py-0.5 text-[12px] font-medium text-white ${categoryColor(article.category)}`}
            >
              {article.category}
            </Link>
            <span className="text-muted-foreground">
              {article.author}
            </span>
            <span className="text-muted-foreground">
              {relativeTimeBn(article.publishedAt)}
            </span>
            <span className="text-muted-foreground">
              {formatBnDate(article.publishedAt)}
            </span>
          </div>

          {/* Full-width image */}
          <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-md bg-gray-100">
            <NewsImage
              src={article.image}
              alt={article.title}
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>

          {/* Article content */}
          <div
            className="prose mt-6 max-w-none text-[15px] leading-relaxed text-[#333]"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Comments section */}
          <section className="mt-10 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-bold text-[#222]">মন্তব্য</h2>
            <form
              className="mt-4 space-y-3"
              action="#"
            >
              <Textarea
                placeholder="আপনার মন্তব্য লিখুন..."
                rows={4}
                className="w-full"
              />
              <Button type="submit" className="bg-brand text-brand-foreground hover:bg-brand/90">
                মন্তব্য প্রকাশ করুন
              </Button>
            </form>
          </section>

          {/* Related articles */}
          {related.length > 0 && (
            <section className="mt-10 border-t border-gray-200 pt-6">
              <h2 className="mb-4 text-lg font-bold text-[#222]">
                সম্পর্কিত সংবাদ
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={"/news/" + item.id}
                    className="group block rounded-md border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[16/9] w-full bg-gray-100">
                      <NewsImage
                        src={item.image}
                        alt={item.title}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="line-clamp-2 text-[14px] font-semibold text-[#222] group-hover:text-[#D32F2F]">
                        {item.title}
                      </h3>
                      <span className="mt-1 block text-[11px] text-[#999]">
                        {relativeTimeBn(item.publishedAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  )
}
