import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import FloatingActions from '@/components/FloatingActions'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Webbisa — Jasa Website, SaaS & Aplikasi Profesional',
  description:
    'Webbisa membangun website, SaaS, dan aplikasi mobile hingga desktop yang kencang, modern, dan menghasilkan. Solusi digital untuk bisnis Indonesia.',
  keywords: ['jasa website', 'pembuatan website', 'SaaS', 'aplikasi mobile', 'web developer Indonesia'],
  openGraph: {
    title: 'Webbisa — Jasa Website, SaaS & Aplikasi Profesional',
    description: 'Solusi digital untuk bisnis Indonesia.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable}`}>
      <body>
        {children}
        <FloatingActions />
      </body>
    </html>
  )
}
