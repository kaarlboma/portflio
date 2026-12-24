'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    date: 'Aug. 2025 – Present',
    role: 'DS122: Advanced Probability & Statistics Course Assistant',
    org: 'Faculty of Computing & Data Sciences at Boston University',
    bullets: [
      'Led weekly discussions and 3 office hours per week supporting 100+ students.',
      'Assisted instruction by creating problem sets, grading assignments, and proctoring exams.',
    ],
  },
  {
    date: 'Feb. 2026 – May 2026',
    role: 'Machine Learning Research Assistant',
    org: 'Boston University, Prof. Siddharth Mishra-Sharma',
    bullets: [
      'Improved LLM scientific law discovery accuracy from 0% to 67% and RMSLE from 1.18 → 0.17 by redesigning system prompts to enforce data-driven reasoning on the NewtonBench benchmark (ICLR 2026).',
      'Built an automated prompt optimization pipeline using LLM failure traces, cutting RMSLE from 10.86 → 0.00 in one optimization cycle across 93 trials.',
    ],
  },
  {
    date: 'Feb. 2026 – May 2026',
    role: 'Statistics Researcher',
    org: 'Boston University Mathematics & Statistics — Directed Reading Program',
    bullets: [
      'Studied reinforcement learning and Bayesian inference through a faculty-mentored directed reading program.',
      'Delivered a final presentation on the material to faculty and peers.',
    ],
  },
  {
    date: 'May 2025 – May 2026',
    role: 'AI/ML Fellow',
    org: 'Break Through Tech, MIT Schwarzman College of Computing',
    bullets: [
      'Developed an LSTM model with Accenture in a team of 4 to forecast industrial pump failures from time-series sensor data, achieving AUC 0.98, recall 0.88, and precision 0.88.',
      'Presented to Accenture stakeholders a projected annual downtime cost reduction from $40M to $13.7M — a projected $26.3M in annual savings.',
      'Built Python data pipelines in TensorFlow and pandas on 200k+ observations with feature engineering, lag variables, and SMOTE.',
      'Competed in the WiDS Datathon building forest fire forecasting models from geospatial and climate data.',
    ],
  },
  {
    date: 'May 2025 – Dec. 2025',
    role: 'Ecological Forecasting Research Assistant',
    org: 'Huggins Group + Dietze Lab at Boston University',
    bullets: [
      'Sole developer of an automated Python pipeline standardizing 12 years of geospatial ecological model outputs (10GB) into NetCDF4, enabling large-scale scientific analysis for the first time.',
      'Benchmarked ecological model performance across North America using bias and RMSE for a faculty paper.',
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

                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-[0.12em] mb-1">
                    {exp.date}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-[#87A878] font-semibold text-sm mb-4">{exp.org}</p>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2.5 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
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
