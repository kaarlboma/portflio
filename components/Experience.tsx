'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    date: 'Apr. 2025 – May 2026',
    role: 'AI/ML Fellow',
    org: 'Break Through Tech, MIT Schwarzman College of Computing',
    bullets: [
      'Selected for a competitive ML fellowship spanning AI/ML training at MIT, an industry studio with Accenture, and a research datathon.',
      'Built LSTM predictive maintenance models for industrial pump sensor data at Accenture, projecting $26.3M in annual cost savings (AUC 0.98, recall 0.88).',
      'Competed in the WiDS Datathon modeling wildfire spread from geospatial and time-series climate data.',
    ],
  },
  {
    date: 'Jan. 2026 – May 2026',
    role: 'Data Science Researcher',
    org: 'Faculty of Computing & Data Sciences at Boston University — ExploreDSR',
    bullets: [
      'Evaluated large language models on physics law-discovery reasoning tasks as part of the ExploreDSR program.',
      'Improved LLM scientific law-discovery accuracy from 0% to 67% and RMSLE from 1.18 → 0.17 by redesigning system prompts to enforce data-driven reasoning on NewtonBench (ICLR 2026).',
    ],
  },
  {
    date: 'Feb. 2026 – May 2026',
    role: 'Statistics Researcher',
    org: 'Boston University Mathematics & Statistics — Directed Reading Program',
    bullets: [
      'Applied reinforcement learning and Bayesian inference to build an autonomous RC car capable of self-solving a physical maze.',
    ],
  },
  {
    date: 'Aug. 2025 – Present',
    role: 'Course Assistant & Peer Tutor',
    org: 'Faculty of Computing & Data Sciences at Boston University',
    bullets: [
      'Course Assistant for DS122 (Probability Theory & Statistics) — led weekly discussions and 3 office hours per week as one of few sophomore CAs for 100+ students.',
      'Peer tutor for Calculus, Linear Algebra, Probability & Statistics, Algorithms, and Data Mechanics.',
    ],
  },
  {
    date: 'May 2025 – Dec. 2025',
    role: 'Ecological Forecasting Researcher',
    org: 'Huggins Group + Dietze Lab at Boston University',
    bullets: [
      'Sole developer of an automated Python pipeline standardizing 12 years of geospatial SIPNET model outputs (10GB) into NetCDF4, enabling large-scale scientific analysis for the first time.',
      'Benchmarked SIPNET model performance across North America with ILAMB; developed subannual ML downscaling methods for more reliable ecological benchmarks.',
    ],
  },
  {
    date: 'Oct. 2024 – May 2025',
    role: 'Computer Vision Research Assistant',
    org: 'Human-To-Everything Lab (H2X) at Boston University',
    bullets: [
      'Explored computer vision and ML applications in autonomous driving and assistive technologies.',
      'Developed high-quality 3D maps simulating urban environments to support autonomous driving model training.',
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Experience</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded" />
          </motion.div>

          <div className="relative max-w-3xl">
            <div className="absolute left-[13px] top-3 bottom-3 w-px bg-gray-200 dark:bg-gray-700" />

            <div className="space-y-12">
              {experiences.map((exp, i) => (
                <motion.div key={i} variants={fadeUp} className="relative pl-12">
                  <div className="absolute left-0 top-1 w-7 h-7 rounded-full bg-white/60 dark:bg-[#0f1a2e] border-2 border-[#87A878] flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#87A878]" />
                  </div>

                  <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-[0.12em] mb-1">
                    {exp.date}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-[#87A878] font-semibold text-sm mb-4">{exp.org}</p>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2.5 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                        <span className="text-[#87A878] shrink-0 mt-0.5">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
