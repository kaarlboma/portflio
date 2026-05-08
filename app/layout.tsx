import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Karl Boma — Data Science Portfolio',
  description:
    'Data Science Student & Aspiring ML Engineer at Boston University. Specializing in machine learning, NLP, and data visualization.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#fafaf8] text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}
