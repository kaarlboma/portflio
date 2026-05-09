'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-16"
    >
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(122,184,212,0.25)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(122,184,212,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="text-center max-w-4xl relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[#87A878] font-semibold tracking-[0.2em] uppercase text-sm mb-5"
        >
          Hey, I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-6xl sm:text-7xl lg:text-8xl font-extrabold mb-5 bg-gradient-to-r from-[#87A878] via-[#7AB8D4] to-[#87A878] bg-clip-text text-transparent leading-none pb-2 animate-gradient"
        >
          Karl Boma
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-5"
        >
          Data Science Student &amp; Aspiring ML Engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed mb-10 text-lg"
        >
          Sophomore at BU studying Data Science &amp; Mathematics, building ML systems across research and industry.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-xl bg-[#87A878] text-white font-semibold hover:bg-[#7a9a6d] transition-all duration-200 shadow-sm hover:shadow-md"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-xl border-2 border-[#87A878] text-[#87A878] font-semibold hover:bg-[#87A878]/10 transition-all duration-200"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
