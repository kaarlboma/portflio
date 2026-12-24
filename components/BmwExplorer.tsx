'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

// Final model from the MA 575 project (OLS refit on the 7 LASSO-selected terms, 320 training cars):
// log(price) = b0 + b1*A + b2*A^2 + b3*M + b4*W + b5*petrol + b6*sedan + b7*feature8
// A = age on Jan 1 2018 - 5 (years), M = (mileage - 150,000) / 10,000, W = (engine power - 130) / 10.
// Prices go back to dollars with Duan's smearing factor. Source: github.com/kaarlboma/bmw-price-prediction
const B = {
  intercept: 9.5613378969,
  age: -0.0784226025,
  ageSq: -0.0113591188,
  mileage: -0.0156163285,
  power: 0.0496180679,
  petrol: -0.3845031145,
  sedan: 0.1189281879,
  feature8: 0.1185249002,
}
const SMEAR = 1.0128016107
const VALIDATION_MAE = 1535

// Slider limits = ranges seen in the 320 training cars, so the widget never extrapolates.
const AGE = { min: 1, max: 17, step: 0.5 }
const MILEAGE = { min: 20000, max: 375000, step: 5000 }
const POWER = { min: 100, max: 160, step: 5 }

type Car = { age: number; mileage: number; power: number; sedan: boolean; petrol: boolean; feature8: boolean }

function logPrice(c: Car) {
  const a = c.age - 5
  return (
    B.intercept + B.age * a + B.ageSq * a * a +
    B.mileage * (c.mileage - 150000) / 10000 +
    B.power * (c.power - 130) / 10 +
    (c.petrol ? B.petrol : 0) + (c.sedan ? B.sedan : 0) + (c.feature8 ? B.feature8 : 0)
  )
}
const price = (c: Car) => Math.exp(logPrice(c)) * SMEAR
const dollars = (x: number) => `$${(Math.round(x / 10) * 10).toLocaleString('en-US')}`
const pct = (logDelta: number) => {
  const p = (Math.exp(logDelta) - 1) * 100
  return `${p >= 0 ? '+' : '−'}${Math.abs(p).toFixed(1)}%`
}

function Slider({ label, value, display, onChange, range }: {
  label: string; value: number; display: string; onChange: (v: number) => void
  range: { min: number; max: number; step: number }
}) {
  return (
    <label className="block">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-semibold tabular-nums">{display}</span>
      </div>
      <input
        type="range" min={range.min} max={range.max} step={range.step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#87A878] cursor-pointer"
      />
    </label>
  )
}

function Toggle({ label, note, checked, onChange }: {
  label: string; note?: string; checked: boolean; onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button" onClick={() => onChange(!checked)} aria-pressed={checked}
      className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
        checked ? 'border-[#87A878] bg-[#87A878]/15 text-white' : 'border-white/10 text-gray-400 hover:border-white/25'
      }`}
    >
      {label}
      {note && <span className="block text-[10px] text-gray-500 mt-0.5">{note}</span>}
    </button>
  )
}

// Predicted price against age, other settings fixed, with the current car marked.
function AgeCurve({ car }: { car: Car }) {
  const W = 320, H = 150, pad = { l: 44, r: 10, t: 10, b: 26 }
  const ages = Array.from({ length: 65 }, (_, i) => AGE.min + (i * (AGE.max - AGE.min)) / 64)
  const prices = ages.map((age) => price({ ...car, age }))
  const yMax = Math.ceil(Math.max(...prices, price(car)) / 5000) * 5000
  const x = (age: number) => pad.l + ((age - AGE.min) / (AGE.max - AGE.min)) * (W - pad.l - pad.r)
  const y = (p: number) => pad.t + (1 - p / yMax) * (H - pad.t - pad.b)
  const path = ages.map((a, i) => `${i ? 'L' : 'M'}${x(a).toFixed(1)},${y(prices[i]).toFixed(1)}`).join(' ')
  const ticks = [0, yMax / 2, yMax]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
         aria-label="Predicted price against car age, with the current car marked">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="white" strokeOpacity={0.07} />
          <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" className="fill-gray-500" fontSize={9}>
            ${(t / 1000).toFixed(0)}k
          </text>
        </g>
      ))}
      {[1, 5, 9, 13, 17].map((a) => (
        <text key={a} x={x(a)} y={H - 8} textAnchor="middle" className="fill-gray-500" fontSize={9}>{a}</text>
      ))}
      <text x={W - pad.r} y={pad.t + 2} textAnchor="end" className="fill-gray-600" fontSize={8}>price vs. age (years)</text>
      <path d={path} fill="none" stroke="#7AB8D4" strokeWidth={2} />
      <circle cx={x(car.age)} cy={y(price(car))} r={4.5} fill="#87A878" stroke="#0b1628" strokeWidth={2} />
    </svg>
  )
}

export default function BmwExplorer() {
  const [car, setCar] = useState<Car>({
    age: 5, mileage: 150000, power: 135, sedan: false, petrol: false, feature8: false,
  })
  const set = <K extends keyof Car>(k: K) => (v: Car[K]) => setCar((c) => ({ ...c, [k]: v }))
  const predicted = price(car)

  // Effect of each setting relative to a reference car (5 years, 150,000 miles, 130 power, estate, diesel).
  const effects = useMemo(() => {
    const a = car.age - 5
    return [
      { name: 'Age', d: B.age * a + B.ageSq * a * a },
      { name: 'Mileage', d: (B.mileage * (car.mileage - 150000)) / 10000 },
      { name: 'Engine power', d: (B.power * (car.power - 130)) / 10 },
      { name: 'Sedan', d: car.sedan ? B.sedan : 0 },
      { name: 'Feature 8', d: car.feature8 ? B.feature8 : 0 },
      { name: 'Petrol', d: car.petrol ? B.petrol : 0 },
    ]
  }, [car])
  const maxAbs = Math.max(0.05, ...effects.map((e) => Math.abs(e.d)))

  return (
    <section id="bmw-model" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55 }}>
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Try the model</h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              The final model runs right here in your browser. Move the sliders to see how each feature changes the
              predicted auction price of a used BMW 520.
            </p>
          </div>

          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#87A878]/30 to-[#7AB8D4]/10">
            <div className="bg-[#0b1628] rounded-[15px] p-6 md:p-8 grid md:grid-cols-3 gap-8">
              {/* inputs */}
              <div className="space-y-5">
                <Slider label="Age" value={car.age} display={`${car.age} years`} onChange={set('age')} range={AGE} />
                <Slider label="Mileage" value={car.mileage} display={car.mileage.toLocaleString('en-US')}
                        onChange={set('mileage')} range={MILEAGE} />
                <Slider label="Engine power" value={car.power} display={`${car.power}`} onChange={set('power')} range={POWER} />
                <div className="grid grid-cols-3 gap-2">
                  <Toggle label="Sedan" checked={car.sedan} onChange={set('sedan')} />
                  <Toggle label="Feature 8" note="anonymized" checked={car.feature8} onChange={set('feature8')} />
                  <Toggle label="Petrol" note="5 training cars" checked={car.petrol} onChange={set('petrol')} />
                </div>
              </div>

              {/* prediction + curve */}
              <div className="flex flex-col">
                <span className="text-xs text-gray-400">Predicted auction price</span>
                <span className="text-4xl font-bold text-white tabular-nums mt-1">{dollars(predicted)}</span>
                <span className="text-xs text-gray-500 mt-1">
                  typical error ±${VALIDATION_MAE.toLocaleString('en-US')} (validation MAE)
                </span>
                <div className="mt-5"><AgeCurve car={car} /></div>
              </div>

              {/* effects */}
              <div>
                <span className="text-xs text-gray-400">
                  Effect vs. a 5-year-old, 150,000-mile, 130-power diesel estate
                </span>
                <ul className="mt-3 space-y-2.5">
                  {effects.map((e) => (
                    <li key={e.name} className="text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-400">{e.name}</span>
                        <span className={`tabular-nums font-semibold ${
                          Math.abs(e.d) < 1e-9 ? 'text-gray-600' : e.d > 0 ? 'text-[#87A878]' : 'text-[#D98B7A]'
                        }`}>{Math.abs(e.d) < 1e-9 ? '—' : pct(e.d)}</span>
                      </div>
                      <div className="h-1.5 rounded bg-white/5 relative overflow-hidden">
                        <div
                          className={`absolute top-0 h-full rounded ${e.d >= 0 ? 'bg-[#87A878]' : 'bg-[#D98B7A]'}`}
                          style={{
                            left: e.d >= 0 ? '50%' : `${50 - (Math.abs(e.d) / maxAbs) * 50}%`,
                            width: `${(Math.abs(e.d) / maxAbs) * 50}%`,
                          }}
                        />
                        <div className="absolute left-1/2 top-0 h-full w-px bg-white/20" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-gray-500 text-center mt-4 max-w-3xl mx-auto">
            Fitted on 320 BMW 520s from a single 2018 auction, so it isn&apos;t a valuation tool for other cars.
            Sliders are limited to the ranges in the training data.{' '}
            <a href="https://github.com/kaarlboma/bmw-price-prediction" target="_blank" rel="noopener noreferrer"
               className="underline hover:text-white">Code and report</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
