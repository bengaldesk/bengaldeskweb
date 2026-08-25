import Link from 'next/link'
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { SITE_NAME, SITE_ADDRESS, SITE_PHONE, SITE_EMAIL, LOGO_URL } from '@/lib/brand'
import { NEWS_CATEGORIES } from '@/lib/posts'
import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{ background: 'var(--footer-bg, #2E3A48)' }}
      className="mt-8 border-t-4 border-brand text-gray-300"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-4">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src={LOGO_URL}
                alt={SITE_NAME}
                width={140}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              দ্য বেঙ্গল ডেস্ক — বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ, বিশ্লেষণ ও মতামত পড়ুন বাংলায়।
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-brand hover:text-brand-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-brand hover:text-brand-foreground"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-brand hover:text-brand-foreground"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories column */}
          <div>
            <h3 className="mb-3 text-[15px] font-bold text-white">
              বিভাগসমূহ
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {NEWS_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="text-[13px] text-gray-400 hover:text-white"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links column */}
          <div>
            <h3 className="mb-3 text-[15px] font-bold text-white">
              দ্রুত লিংক
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-[13px] text-gray-400 hover:text-white">
                  প্রচ্ছদ
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[13px] text-gray-400 hover:text-white">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13px] text-gray-400 hover:text-white">
                  যোগাযোগ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[13px] text-gray-400 hover:text-white">
                  গোপনীয়তা নীতি
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="mb-3 text-[15px] font-bold text-white">
              যোগাযোগ
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[13px] text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" />
                {SITE_ADDRESS}
              </li>
              <li className="flex items-center gap-2 text-[13px] text-gray-400">
                <Phone className="h-4 w-4 shrink-0 text-gray-500" />
                {SITE_PHONE}
              </li>
              <li className="flex items-center gap-2 text-[13px] text-gray-400">
                <Mail className="h-4 w-4 shrink-0 text-gray-500" />
                {SITE_EMAIL}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-gray-600 pt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
 <p className="text-[12px] text-gray-500">
            © {currentYear} {SITE_NAME}। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex gap-4">
            <Link href="/terms" className="text-[12px] text-gray-500 hover:text-gray-300">
              শর্তাবলী
            </Link>
            <Link href="/cookies" className="text-[12px] text-gray-500 hover:text-gray-300">
              কুকিজ নীতি
            </Link>
            <Link href="/admin" className="text-[12px] text-gray-500 hover:text-gray-300">
              অ্যাডমিন
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
