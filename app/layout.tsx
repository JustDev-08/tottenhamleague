import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Navbar from '@/components/navbar';

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'TTH League',
  icons: {
    icon: [
      {
        url: '/public/channels4_profile.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/public/channels4_profile.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/public/channels4_profile.jpg',
        type: 'image/svg+xml',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <script async src="https://docs.opencv.org/4.9.0/opencv.js"></script>
  <script async src="https://unpkg.com/tesseract.js@5/dist/tesseract.min.js"></script>

      <body className={`font-sans antialiased`}>
        <Navbar/>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
