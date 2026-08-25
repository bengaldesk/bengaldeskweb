import type { Metadata } from 'next'
import { notoSerifBengali, notoSansBengali } from '@/lib/fonts'
import { Toaster } from 'sonner'
import { cn } from '@/lib/utils'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Bengal Desk — বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ',
  description: 'বাংলাদেশ ও বিশ্বের সর্বশেষ সংবাদ, বিশ্লেষণ ও বিশেষ প্রতিবেদনের নির্ভরযোগ্য উৎস।',
  metadataBase: new URL('https://bengaldesk.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='bn' suppressHydrationWarning>
      <body className={cn(notoSansBengali.variable, notoSerifBengali.variable, 'min-h-screen flex flex-col bg-white text-foreground antialiased')}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
