import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SafeImage from '../ui/SafeImage'
import {
  matchRecommendations,
  formatLakhRange,
} from '../../data/compareCatalog'
import { useCity } from '../../context/CityContext'

export default function AIRecommendations() {
  const { priceMultiplier } = useCity()
  const [budget, setBudget] = useState(10)
  const [fuel, setFuel] = useState('any')
  const [usage, setUsage] = useState('city')
  const [family, setFamily] = useState(5)

  const top = useMemo(
    () =>
      matchRecommendations({
        budgetLakh: budget,
        fuelType: fuel,
        usage,
        familySize: family,
      }),
    [budget, fuel, usage, family]
  )

  return (
    <section className="py-10 md:py-14 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-primary-blue text-white px-4 md:px-10 py-10 md:py-12 shadow-2xl">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">
          Smart picks for you
        </h2>
        <p className="text-white/75 text-sm md:text-base mb-8 max-w-2xl">
          Rule-based engine: budget, fuel preference, driving style, and family
          size — tuned for Indian buyers.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-white/60">
              Budget (Lakh)
            </span>
            <input
              type="range"
              min={5}
              max={20}
              step={0.5}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="mt-2 w-full accent-primary-blue"
            />
            <p className="font-bold text-lg mt-1">{budget} Lakh</p>
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-white/60">
              Fuel
            </span>
            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 font-semibold"
            >
              <option value="any">Any</option>
              <option value="petrol">Petrol</option>
              <option value="diesel">Diesel</option>
              <option value="electric">Electric</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-white/60">
              Usage
            </span>
            <select
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 font-semibold"
            >
              <option value="city">Mostly city</option>
              <option value="highway">Highway / touring</option>
              <option value="mixed">Mixed</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-white/60">
              Family size
            </span>
            <input
              type="range"
              min={2}
              max={8}
              value={family}
              onChange={(e) => setFamily(Number(e.target.value))}
              className="mt-2 w-full accent-primary-blue"
            />
            <p className="font-bold text-lg mt-1">{family} people</p>
          </label>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {top.map(({ vehicle: v }, i) => (
            <motion.div
              key={v.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl bg-white text-gray-900 overflow-hidden shadow-xl border border-white/10"
            >
              <div className="relative aspect-[16/10] bg-gray-100">
                <SafeImage
                  src={v.image}
                  alt={v.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-gradient-to-r from-primary-blue to-primary-red text-white text-xs font-bold px-3 py-1 shadow-lg">
                  Best for you
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg leading-snug">{v.name}</h3>
                <p className="text-primary-red font-bold mt-1">
                  {formatLakhRange(v, priceMultiplier)}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {v.mileageKmpl} kmpl · {v.fuelType} · {v.seating} seats
                </p>
                <Link
                  to={`/vehicle/car/${v.slug}`}
                  className="mt-4 block w-full text-center rounded-xl py-3 font-bold text-white bg-gradient-to-r from-primary-red to-primary-red-end shadow-lg hover:opacity-95 transition-opacity"
                >
                  Get best deal
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
