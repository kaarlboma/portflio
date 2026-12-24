'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, BookOpen, Eye, X } from 'lucide-react'

const coursework = [
  {
    category: 'Machine Learning',
    courses: ['Machine Learning & AI', 'Deep Learning', 'Sequential Decision Making'],
  },
  {
    category: 'Mathematics',
    courses: ['Real Analysis', 'Linear Models', 'Probability', 'Mathematical Statistics', 'Applied Statistics', 'Analysis of Variance'],
  },
  {
    category: 'Computer Science',
    courses: ['Algorithms', 'Data Structures', 'Data Mechanics'],
  },
]


const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false)

  return (
    <section id="resume" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Resume</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded" />
          </motion.div>

          <div className="max-w-xl mx-auto">
            {/* Left: Education */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-[#87A878]" strokeWidth={2} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Education</h3>
              </div>

              <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#87A878]/25 to-[#7AB8D4]/10 shadow-sm mb-6">
              <div className="bg-[#0b1628] rounded-[15px] p-6">
                <h4 className="font-bold text-gray-900 dark:text-white text-lg leading-snug">
                  B.S. in Data Science &amp; B.A. in Mathematics
                </h4>
                <p className="text-[#87A878] font-semibold mt-0.5">Boston University</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Expected May 2028 · GPA: 3.86 / 4.0</p>
                <p className="text-gray-500 text-xs mt-1">Statistics specialty · Minor in Physics</p>

                <div className="mt-5 space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em]">
                    Relevant Coursework
                  </p>
                  {coursework.map((group) => (
                    <div key={group.category}>
                      <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 mb-2">{group.category}</p>
                      <div className="flex flex-wrap gap-2">
                        {group.courses.map((course) => (
                          <span
                            key={course}
                            className="px-2.5 py-1 rounded-md bg-gray-50 dark:bg-white/10 border border-gray-100 dark:border-white/10 text-xs text-gray-700 dark:text-gray-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#87A878] text-white rounded-xl font-semibold hover:bg-[#7a9a6d] transition-all duration-200 shadow-sm hover:shadow-md text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
                <button
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#87A878] text-[#87A878] rounded-xl font-semibold hover:bg-[#87A878]/10 transition-all duration-200 text-sm"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl h-[85vh] bg-white/80 dark:bg-[#0f1a2e]/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 dark:border-white/10 shrink-0">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Resume Preview</span>
                <div className="flex items-center gap-3">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#87A878] hover:text-[#7a9a6d] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                  <button
                    onClick={() => setPreviewOpen(false)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* PDF iframe */}
              <iframe
                src="/resume.pdf"
                className="w-full flex-1"
                title="Resume Preview"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
