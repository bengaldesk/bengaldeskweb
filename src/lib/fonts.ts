import { Noto_Serif_Bengali, Noto_Sans_Bengali } from 'next/font/google'

export const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

export const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})