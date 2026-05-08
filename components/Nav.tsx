'use client'

import { useState, useEffect } from 'react'

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Resume', 'Skills', 'Contact']

export default function Nav() {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      const scrollPos = window.scrollY + 130
      let current = ''
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.toLowerCase())
        if (el && el.offsetTop <= scrollPos) {
          current = link.toLowerCase()
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#fafaf8]/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-base font-bold tracking-tight text-gray-900 hover:text-[#87A878] transition-colors duration-200"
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
                  : 'text-gray-500 hover:text-gray-900'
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
