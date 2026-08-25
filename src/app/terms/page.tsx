import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { Footer } from '@/components/news/footer'
import { SITE_NAME } from '@/lib/brand'

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-bold text-[#111] sm:text-3xl">
            শর্তাবলী
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-[#444]">
            {SITE_NAME} ওয়েবসাইট ব্যবহারের জন্য নিচের শর্তাবলী প্রযোজ্য। ওয়েবসাইট ব্যবহার করে আপনি এই শর্তাবলীতে সম্মতি দিচ্ছেন।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#444]">
            এই সাইটের সকল বিষয়বস্তু কপিরাইট আইন দ্বারা সুরক্ষিত। অনুমতি ব্যতিরেকে কোনো বিষয়বস্তু পুনরুৎপাদন করা নিষিদ্ধ।
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}