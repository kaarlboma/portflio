'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Photo */}
          <motion.div variants={fadeUp} className="flex justify-center md:justify-end">
            <div className="w-60 h-[280px] rounded-2xl overflow-hidden shadow-md relative">
              <Image
                src="/photo.jpg"
                alt="Karl Boma"
                fill
                sizes="240px"
                className="object-cover"
                style={{ objectPosition: '35% 65%', transform: 'scale(3)', transformOrigin: '35% 65%' }}
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">About Me</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded mb-7" />

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I&apos;m a Data Science student at Boston University passionate about using machine
              learning and statistical modeling to solve real-world problems. My work spans
              predictive modeling, natural language processing, and interactive data visualization.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Outside of work, I&apos;m usually playing volleyball, trying new restaurants, or reading.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
