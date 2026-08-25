import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { Footer } from '@/components/news/footer'
import { SITE_NAME } from '@/lib/brand'

export default function CookiesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-bold text-[#111] sm:text-3xl">
            কুকিজ নীতি
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-[#444]">
            {SITE_NAME} কুকিজ ব্যবহার করে আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে এবং আমাদের সেবা উন্নয়নে সহায়তা করতে।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#444]">
            কুকিজ হলো আপনার ব্রাউজারে সংরক্ষিত ছোট টেক্সট ফাইল যা আমাদের ওয়েবসাইটের কার্যক্ষমতা উন্নত করতে সাহায্য করে। আপনি আপনার ব্রাউজার সেটিংস থেকে কুকিজ পরিচালনা করতে পারেন।
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}