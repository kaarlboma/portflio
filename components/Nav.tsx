'use client'

import { useState, useEffect } from 'react'

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Resume', 'Skills', 'Contact']

export default function Nav() {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let rafId: number
    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20)
        const scrollPos = window.scrollY + 130
        let current = ''
        for (const link of NAV_LINKS) {
          const el = document.getElementById(link.toLowerCase())
          if (el && el.offsetTop <= scrollPos) current = link.toLowerCase()
        }
        setActiveSection(current)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0f1a2e]/70 backdrop-blur-xl border-b border-white/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-base font-bold tracking-tight text-white hover:text-[#87A878] transition-colors duration-200"
        >
          Karl Boma
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-medium transition-colors duration-200 ${
                activeSection === link.toLowerCase()
                  ? 'text-[#87A878]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
