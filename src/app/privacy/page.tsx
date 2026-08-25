import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { Footer } from '@/components/news/footer'
import { SITE_NAME } from '@/lib/brand'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-bold text-[#111] sm:text-3xl">
            গোপনীয়তা নীতি
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-[#444]">
            {SITE_NAME} আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে গুরুত্বের সাথে বিবেচনা করে। এই গোপনীয়তা নীতিতে বর্ণিত কীভাবে আমরা আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখি।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#444]">
            আমরা কুকিজ ব্যবহার করি আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে। আপনি যেকোনো সময় আপনার ব্রাউজার সেটিংস পরিবর্তন করে কুকিজ অক্ষম করতে পারেন।
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}