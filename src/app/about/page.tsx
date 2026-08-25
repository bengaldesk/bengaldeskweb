import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { Footer } from '@/components/news/footer'
import { SITE_NAME } from '@/lib/brand'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-bold text-[#111] sm:text-3xl">
            আমাদের সম্পর্কে
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-[#444]">
            {SITE_NAME} বাংলাদেশের একটি অনলাইন সংবাদমাধ্যম। আমরা সততা, নিরপেক্ষতা ও পেশাদারিত্বের সাথে বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ, বিশ্লেষণ ও মতামত প্রকাশ করি। আমাদের লক্ষ্য হলো পাঠকদের কাছে সঠিক ও সময়োপযোগী তথ্য পৌঁছে দেওয়া।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#444]">
            আমাদের সাংবাদিক দল দেশের বিভিন্ন প্রান্ত থেকে খবর সংগ্রহ করে থাকে। আমরা জাতীয়, আন্তর্জাতিক, রাজনীতি, অর্থনীতি, খেলাধুলা, প্রযুক্তি সহ বিভিন্ন বিষয়ে সংবাদ প্রকাশ করি।
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}