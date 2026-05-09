'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react'

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    handle: 'github.com/kaarlboma',
    href: 'https://github.com/kaarlboma',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'linkedin.com/in/karlboma',
    href: 'https://linkedin.com/in/karlboma',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: 'karlboma@bu.edu',
    href: 'mailto:karlboma@bu.edu',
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

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Get in Touch</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto text-sm">
              Have a project in mind, a collaboration idea, or just want to connect? I&apos;d love
              to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Email CTA */}
            <motion.div variants={fadeUp} className="flex flex-col justify-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                The best way to reach me is via email. I typically respond within 24 hours.
              </p>
              <motion.a
                href="mailto:karlboma@bu.edu"
                whileHover={{ x: 5, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                className="group flex items-center gap-4 p-5 rounded-2xl border-2 border-[#87A878]/30 bg-[#87A878]/5 hover:bg-[#87A878]/10 hover:border-[#87A878]/50 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-full bg-[#87A878]/15 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-[#87A878]" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em] mb-0.5">
                    Email me at
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">karlboma@bu.edu</p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-[#87A878] ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  strokeWidth={2}
                />
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp} className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                You can also find me on any of the platforms below.
              </p>
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  whileHover={{ x: 5, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-[#87A878]/40 hover:bg-[#87A878]/5 dark:hover:bg-[#87A878]/10 transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#87A878]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#87A878]" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{label}</p>
                    <p className="text-gray-600 dark:text-gray-400 text-xs truncate">{handle}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-[#87A878] transition-colors shrink-0"
                    strokeWidth={2}
                  />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-gray-100 dark:border-white/10 text-center">
        <p className="text-gray-400 dark:text-gray-600 text-xs tracking-wide">
          © {new Date().getFullYear()} Karl Boma · Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </section>
  )
}
