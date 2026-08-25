export function relativeTimeBn(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  const diffHr = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHr / 24)
  const bnNum = (n: number) => n.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])

  if (diffMin < 1) return 'এইমাত্র'
  if (diffMin < 60) return `${bnNum(diffMin)} মিনিট আগে`
  if (diffHr < 24) return `${bnNum(diffHr)} ঘণ্টা আগে`
  if (diffDay < 7) return `${bnNum(diffDay)} দিন আগে`
  if (diffDay < 30) return `${bnNum(Math.floor(diffDay / 7))} সপ্তাহ আগে`
  return `${bnNum(Math.floor(diffDay / 30))} মাস আগে`
}

export const BENGALI_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
export const BENGALI_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']

export function formatBnDate(date: Date): string {
  const day = date.getDate()
  const month = BENGALI_MONTHS[date.getMonth()]
  const year = date.getFullYear()
  return `${day} ${month} ${year}`
}

export function toBengaliNum(n: number | string): string {
  return n.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d)])
}