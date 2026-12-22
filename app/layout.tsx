import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'أرضنا | Ardna — من بيانات الأرض إلى قرارات زراعية أفضل',
  description: 'منصة ذكية تساعد المزارع المصري يفهم أرضه، ويختار أولوياته، ويخطط لدورته الزراعية.',
  keywords: 'agriculture, Egypt, NASA, farming, crop rotation, زراعة, مصر',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontFamily: 'var(--font-cairo), Cairo, sans-serif',
              direction: 'rtl',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}
