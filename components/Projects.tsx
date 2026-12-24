'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, ExternalLink, FileText, SlidersHorizontal } from 'lucide-react'

const projects = [
  {
    tag: 'Deep Learning',
    tagClass: 'bg-[#7AB8D4]/10 text-[#7AB8D4]',
    borderClass: 'from-[#7AB8D4]/25 to-[#7AB8D4]/5 hover:from-[#7AB8D4]/50 hover:to-[#7AB8D4]/15',
    title: 'Satellite Road Mapping',
    bullets: [
      '1.7M-parameter iterative-refinement transformer for road segmentation from satellite imagery (PyTorch, team of 3)',
      'Centerline recall rose at every refinement step across all 3 seeds — 50.7% → 52.9% on average',
      'Evaluated 4 cross-attention variants in 100+ GPU runs on an HPC cluster with multi-seed comparisons',
      'Diagnosed plateaus via attention-map visualizations',
      'Deployed an interactive GPU demo with Gradio on Hugging Face ZeroGPU',
    ],
    github: '',
    demo: 'https://huggingface.co/spaces/kaarlboma/road-segmentation',
  },
  {
    tag: 'Statistical Modeling',
    tagClass: 'bg-[#87A878]/10 text-[#87A878]',
    borderClass: 'from-[#87A878]/25 to-[#87A878]/5 hover:from-[#87A878]/50 hover:to-[#87A878]/15',
    title: 'Used Car Price Prediction',
    bullets: [
      'LASSO implemented from scratch in R (matches glmnet) with nested cross-validation on 633 used BMW 520s (team of 4)',
      'Cut validation RMSE 12% vs. a 3-feature linear regression baseline',
      'Translated results into pricing insights — every 10,000 extra miles lowers expected price ~1.5%',
    ],
    github: 'https://github.com/kaarlboma/bmw-price-prediction',
    demo: '',
    page: '/projects/bmw-price-prediction',
  },
  {
    tag: 'LLM Research',
    tagClass: 'bg-[#8B7EC8]/10 text-[#8B7EC8]',
    borderClass: 'from-[#8B7EC8]/25 to-[#8B7EC8]/5 hover:from-[#8B7EC8]/50 hover:to-[#8B7EC8]/15',
    title: 'LLM Physics Discovery',
    bullets: [
      'Improved law-discovery accuracy from 0% → 67% on NewtonBench (ICLR 2026)',
      'Reduced RMSLE from 1.18 → 0.17 by redesigning prompts for data-driven reasoning',
      'Automated prompt optimization pipeline cut RMSLE from 10.86 → 0.00 across 93 trials',
    ],
    github: 'https://github.com/kaarlboma/llm-physics-discovery',
    demo: '',
    poster: '/ExploreDSR_Poster.pdf',
  },
  {
    tag: 'Predictive Maintenance',
    tagClass: 'bg-[#7AB8D4]/10 text-[#7AB8D4]',
    borderClass: 'from-[#7AB8D4]/25 to-[#7AB8D4]/5 hover:from-[#7AB8D4]/50 hover:to-[#7AB8D4]/15',
    title: 'Predictive Pump Maintenance',
    bullets: [
      'LSTM model forecasting industrial pump failures from time-series sensor data',
      'Achieved AUC 0.98, recall 0.88, precision 0.88 on 200K+ observations',
      'Projected $26.3M in annual savings — presented to Accenture stakeholders',
    ],
    github: 'https://github.com/BTTAI-Predictive-Maintenance/predictive-maintenance',
    demo: '',
  },
  {
    tag: 'Audio ML',
    tagClass: 'bg-amber-900/20 text-amber-400',
    borderClass: 'from-amber-500/20 to-amber-500/5 hover:from-amber-500/40 hover:to-amber-500/15',
    title: 'Music Mood Classification',
    bullets: [
      'Classifies songs into mood categories using audio features',
      'Explores how acoustic properties like tempo, valence, and energy map to emotion',
    ],
    github: 'https://github.com/kaarlboma/music-mood-classification',
    demo: '',
  },
  {
    tag: 'Computer Vision',
    tagClass: 'bg-[#7AB8D4]/10 text-[#7AB8D4]',
    borderClass: 'from-[#7AB8D4]/25 to-[#7AB8D4]/5 hover:from-[#7AB8D4]/50 hover:to-[#7AB8D4]/15',
    title: 'Tea Leaf Disease Classifier',
    bullets: [
      'XGBoost classifier on 850+ labeled images — 80% accuracy for agricultural support',
      'Deployed end-to-end with Docker, FastAPI, and AWS ECS for scalable global inference',
    ],
    github: 'https://github.com/kaarlboma/tea-disease-classification',
    demo: '',
  },
  {
    tag: 'Data Science',
    tagClass: 'bg-[#87A878]/10 text-[#87A878]',
    borderClass: 'from-[#87A878]/25 to-[#87A878]/5 hover:from-[#87A878]/50 hover:to-[#87A878]/15',
    title: 'Supply Chain Delivery Prediction',
    bullets: [
      'Binary classifier predicting whether an order will arrive late',
      'Uses shipment and logistics features to support supply chain decision-making',
    ],
    github: 'https://github.com/kaarlboma/supplychain-delivery-prediction',
    demo: '',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.div variants={fadeUp} className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
            <div className="w-10 h-1 bg-[#87A878] rounded mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`group rounded-2xl p-[1px] bg-gradient-to-br ${project.borderClass} shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-200`}
              >
                <div className="h-full bg-[#0b1628] rounded-[15px] p-6 flex flex-col">
                  <span className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-4 ${project.tagClass}`}>
                    {project.tag}
                  </span>

                  <h3 className="text-base font-bold text-white mb-3">
                    {project.page ? (
                      <Link href={project.page} className="hover:text-[#87A878] transition-colors">
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <ul className="flex-1 space-y-1.5 mb-6">
                    {project.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2 text-gray-400 text-xs leading-relaxed">
                        <span className="text-[#87A878] shrink-0 mt-0.5">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-5">
                    {project.page && (
                      <Link
                        href={project.page}
                        className="flex items-center gap-1.5 text-xs font-medium text-[#87A878] hover:text-white transition-colors"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        Try the model
                      </Link>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-[#87A878] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                    {project.poster && (
                      <a
                        href={project.poster}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-[#8B7EC8] transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Poster
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
