import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500']
})

export const metadata: Metadata = {
  title: 'NexLearn Dashboard',
  description: 'A futuristic student learning dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} bg-[#0a0a0f] text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}