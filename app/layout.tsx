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
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.className} text-gray-900 antialiased`}>
        {/* Dot grid overlay */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0, willChange: 'transform', backgroundImage: 'radial-gradient(circle, rgba(122, 184, 212, 0.07) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        {/* Ambient glow blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#7AB8D4]/10 blur-[100px]" style={{ willChange: 'transform' }} />
          <div className="absolute top-2/3 -right-40 w-[450px] h-[450px] rounded-full bg-[#87A878]/8 blur-[100px]" style={{ willChange: 'transform' }} />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#8B7EC8]/8 blur-[110px]" style={{ willChange: 'transform' }} />
        </div>
        {children}
      </body>
    </html>
  )
}
