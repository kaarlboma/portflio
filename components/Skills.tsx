'use client'

import { motion } from 'framer-motion'

const categories = [
  {
    name: 'Languages',
    pillClass:
      'bg-[#87A878]/10 text-[#87A878] border border-[#87A878]/20 hover:bg-[#87A878] hover:text-white hover:border-[#87A878]',
    skills: ['Python', 'R', 'SQL', 'Java', 'Rust'],
  },
  {
    name: 'Libraries',
    pillClass:
      'bg-[#7AB8D4]/10 text-[#7AB8D4] border border-[#7AB8D4]/20 hover:bg-[#7AB8D4] hover:text-white hover:border-[#7AB8D4]',
    skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn'],
  },
  {
    name: 'Methods',
    pillClass:
      'bg-[#8B7EC8]/10 text-[#8B7EC8] border border-[#8B7EC8]/20 hover:bg-[#8B7EC8] hover:text-white hover:border-[#8B7EC8]',
    skills: ['Regression', 'Hypothesis Testing', 'A/B Testing', 'ANOVA', 'Time-Series Forecasting', 'Cross-Validation'],
  },
  {
    name: 'Tools',
    pillClass:
      'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-700/40 hover:bg-amber-500 hover:text-white hover:border-amber-500',
    skills: ['Git', 'Jupyter', 'Docker', 'AWS', 'FastAPI', 'MongoDB', 'Bash', 'Excel', 'Streamlit', 'Gradio', 'Hugging Face'],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Skills</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded mx-auto" />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {categories.map((cat) => (
              <motion.div key={cat.name} variants={fadeUp}>
                <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em] mb-4">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-default ${cat.pillClass}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
