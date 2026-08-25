import { TopBar } from '@/components/news/top-bar'
import { Header } from '@/components/news/header'
import { Footer } from '@/components/news/footer'
import { SITE_NAME, SITE_ADDRESS, SITE_PHONE, SITE_EMAIL } from '@/lib/brand'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBar />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-bold text-[#111] sm:text-3xl">
            যোগাযোগ
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-[#444]">
            আমাদের সাথে যোগাযোগ করতে নিচের তথ্য ব্যবহার করুন। আপনার মতামত ও পরামর্শ আমাদের জন্য গুরুত্বপূর্ণ।
          </p>
          <ul className="mt-6 space-y-4 text-[15px] text-[#444]">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D32F2F]" />
              {SITE_ADDRESS}
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#D32F2F]" />
              {SITE_PHONE}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#D32F2F]" />
              {SITE_EMAIL}
            </li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  )
}