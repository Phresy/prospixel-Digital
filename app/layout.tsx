import type { Metadata, Viewport } from 'next'  // ← Added Viewport import
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import ClientWrapper from '../components/shared/ClientWrapper'

const syne = Syne({ 
  subsets: ['latin'], 
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800']
})

const dmSans = DM_Sans({ 
  subsets: ['latin'], 
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'Prospixel Digital | Enterprise Technology Solutions',
  description: 'Enterprise-grade technology solutions helping African businesses compete and thrive in the digital economy.',
  keywords: 'software development, web development, mobile apps, cloud solutions, cybersecurity, AI solutions, IT consulting, Ghana, Africa',
  authors: [{ name: 'Prospixel Digital' }],
  // viewport removed from here - moved to separate export below
  openGraph: {
    title: 'Prospixel Digital | Enterprise Technology Solutions',
    description: 'Enterprise-grade technology solutions helping African businesses compete and thrive in the digital economy.',
    url: 'https://prospixeldigital.com',
    siteName: 'Prospixel Digital',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Prospixel Digital' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prospixel Digital | Enterprise Technology Solutions',
    description: 'Enterprise-grade technology solutions helping African businesses compete and thrive in the digital economy.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// ← Separate viewport export (required in Next.js 15+)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body>
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  )
}