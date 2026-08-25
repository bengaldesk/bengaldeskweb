'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { getDistricts, getUpazilas, getThanas } from '@/lib/geo-data'
import { getLatest, type NewsItem } from '@/lib/posts'
import { relativeTimeBn } from '@/lib/bn'

export function AreaNewsSearch() {
  const [district, setDistrict] = useState('')
  const [upazila, setUpazila] = useState('')
  const [thana, setThana] = useState('')
  const [keyword, setKeyword] = useState('')

  const districts = getDistricts()
  const upazilas = useMemo(() => (district ? getUpazilas(district) : []), [district])
  const thanas = useMemo(
    () => (district && upazila ? getThanas(district, upazila) : []),
    [district, upazila]
  )

  const results = useMemo(() => {
    const all = getLatest()
    const kw = keyword.trim().toLowerCase()
    if (!kw) return []
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(kw) ||
        item.excerpt.toLowerCase().includes(kw)
    )
  }, [keyword])

  return (
    <section className="my-6">
      {/* Red card */}
      <div className="rounded-lg bg-[#D32F2F] p-5 sm:p-6">
        <h2 className="text-[24px] font-black text-white">
          এলাকাভিত্তিক অনুসন্ধান
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {/* জেলা */}
          <div>
            <label className="mb-1 block text-sm text-white/90">
              জেলা
            </label>
            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value)
                setUpazila('')
                setThana('')
              }}
              className="w-full rounded border bg-background px-3 py-2 text-sm"
            >
              <option value="">নির্বাচন করুন</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* উপজেলা */}
          <div>
            <label className="mb-1 block text-sm text-white/90">
              উপজেলা
            </label>
            <select
              value={upazila}
              onChange={(e) => {
                setUpazila(e.target.value)
                setThana('')
              }}
              className="w-full rounded border bg-background px-3 py-2 text-sm"
              disabled={!district}
            >
              <option value="">নির্বাচন করুন</option>
              {upazilas.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          {/* থানা/ইউনিয়ন/পৌরসভা */}
          <div>
            <label className="mb-1 block text-sm text-white/90">
              থানা/ইউনিয়ন/পৌরসভা
            </label>
            <select
              value={thana}
              onChange={(e) => setThana(e.target.value)}
              className="w-full rounded border bg-background px-3 py-2 text-sm"
              disabled={!upazila}
            >
              <option value="">নির্বাচন করুন</option>
              {thanas.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.type})
                </option>
              ))}
            </select>
          </div>

          {/* Keyword + Button */}
          <div>
            <label className="mb-1 block text-sm text-white/90">
              কীওয়ার্ড
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="খবর খুঁজুন..."
                className="flex-1 rounded border bg-background px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => setKeyword(keyword)}
                className="shrink-0 rounded bg-white px-4 py-2 text-sm font-semibold text-[#D32F2F] hover:bg-gray-100"
              >
                অনুসন্ধান
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results OUTSIDE the red card */}
      {results.length > 0 && (
        <div className="mt-4 border border-gray-200 rounded-lg p-4">
          <h3 className="text-[15px] font-bold text-[#222] mb-3">
            {results.length}টি ফলাফল পাওয়া গেছে
          </h3>
          <div className="divide-y divide-gray-200">
            {results.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="group block py-3 first:pt-0 last:pb-0"
              >
                <h4 className="line-clamp-2 text-[14px] font-semibold text-[#222] group-hover:text-[#D32F2F]">
                  {item.title}
                </h4>
                <span className="mt-1 block text-[11px] text-[#999]">
                  {relativeTimeBn(item.publishedAt)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {keyword.trim() && results.length === 0 && (
        <div className="mt-4 border border-gray-200 rounded-lg p-4 text-center text-sm text-muted-foreground">
          কোনো ফলাফল পাওয়া যায়নি।
        </div>
      )}
    </section>
  )
}
