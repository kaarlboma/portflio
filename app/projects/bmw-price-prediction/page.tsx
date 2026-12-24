import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Github, FileText } from 'lucide-react'
import BmwExplorer from '@/components/BmwExplorer'

export const metadata: Metadata = {
  title: 'Used Car Price Prediction — Karl Boma',
  description: 'Interactive version of a LASSO-selected log-linear model of used BMW 520 auction prices.',
}

const REPO = 'https://github.com/kaarlboma/bmw-price-prediction'

const results = [
  { label: 'Validation RMSE', value: '$2,109', note: '12% lower than the baseline ($2,398)' },
  { label: 'Validation MAE', value: '$1,535', note: '17% lower than the baseline ($1,849)' },
  { label: 'Training R²', value: '0.88', note: 'on log price, 320 training cars' },
]

export default function BmwProjectPage() {
  return (
    <main className="relative" style={{ zIndex: 1 }}>
      <header className="max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
        <Link
          href="/#projects"
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-5 text-sm">
          <a href={REPO} target="_blank" rel="noopener noreferrer"
             className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
            <Github className="w-4 h-4" /> Code
          </a>
          <a href={`${REPO}/blob/main/report.pdf`} target="_blank" rel="noopener noreferrer"
             className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
            <FileText className="w-4 h-4" /> Report
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-14">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#87A878]/10 text-[#87A878]">
          Statistical Modeling
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-white mt-4">Used Car Price Prediction</h1>
        <p className="text-gray-400 mt-3 max-w-3xl leading-relaxed">
          MA 575 Linear Models final project at Boston University, built in a team of 4. We predicted auction
          prices of 633 used BMW 520s with a LASSO written from scratch in R, using nested cross-validation to
          choose the penalty and an ordinary least squares refit on the 7 selected terms for an interpretable final
          model.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {results.map((r) => (
            <div key={r.label} className="rounded-xl border border-white/10 bg-[#0b1628]/80 p-5">
              <div className="text-xs text-gray-400">{r.label}</div>
              <div className="text-2xl font-bold text-white mt-1 tabular-nums">{r.value}</div>
              <div className="text-xs text-gray-500 mt-1">{r.note}</div>
            </div>
          ))}
        </div>
      </section>

      <BmwExplorer />

      <footer className="max-w-6xl mx-auto px-6 pb-16 text-center">
        <Link href="/#projects" className="text-sm text-gray-400 hover:text-white transition-colors">
          ← See my other projects
        </Link>
      </footer>
    </main>
  )
}
