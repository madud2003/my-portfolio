import { DM_Sans, Space_Grotesk } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { portfolio } from '@/lib/portfolio'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: `${portfolio.name} — ${portfolio.role}`,
  description: portfolio.intro,
  openGraph: { title: portfolio.name, description: portfolio.intro, type: 'website' },
}

export const viewport: Viewport = { themeColor: '#09090f' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
