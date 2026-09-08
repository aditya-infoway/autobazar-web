import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaPlus, FaTimes, FaTrophy } from 'react-icons/fa'
import {
  COMPARE_CATALOG,
  vehicleEmiAtMidPrice,
  pickBestChoiceKey,
  formatLakhRange,
} from '../../data/compareCatalog'
import { useCity } from '../../context/CityContext'
import { useCompareList } from '../../hooks/useCompareList'
import SafeImage from '../ui/SafeImage'

const ROWS = [
  { key: 'price', label: 'Price (ex-showroom)' },
  { key: 'emi', label: 'Est. EMI (mid, 60 mo @9.5%)' },
  { key: 'mileage', label: 'Mileage' },
  { key: 'engine', label: 'Engine' },
  { key: 'fuel', label: 'Fuel' },
  { key: 'safety', label: 'Safety rating' },
]

function formatEmiINR(n) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(n))
}

export default function VehicleCompareTool() {
  const { priceMultiplier } = useCity()
  const { items, add, remove, canAdd, keys } = useCompareList()
  const [pick, setPick] = useState('')

  const bestKey = useMemo(
    () => pickBestChoiceKey(items, priceMultiplier),
    [items, priceMultiplier]
  )

  const addSelected = () => {
    if (!pick || !canAdd) return
    add(pick)
    setPick('')
  }

  const options = COMPARE_CATALOG.filter((v) => !keys.includes(v.key))

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-xl"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-3">Add vehicles</h2>
        <p className="text-sm text-gray-600 mb-4">
          Compare up to 3 models. Best specs are highlighted per row.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={pick}
            onChange={(e) => setPick(e.target.value)}
            className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-medium bg-white"
          >
            <option value="">Select a car…</option>
            {options.map((v) => (
              <option key={v.key} value={v.key}>
                {v.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!pick || !canAdd}
            onClick={addSelected}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-white bg-gradient-to-r from-primary-blue to-primary-blue-end disabled:opacity-50 shadow-lg"
          >
            <FaPlus /> Add
          </button>
        </div>
        {items.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {items.map((v) => (
              <span
                key={v.key}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 pl-3 pr-1 py-1 text-sm font-semibold"
              >
                {v.name}
                <button
                  type="button"
                  onClick={() => remove(v.key)}
                  className="p-1.5 rounded-full hover:bg-white"
                  aria-label={`Remove ${v.name}`}
                >
                  <FaTimes className="text-xs" />
                </button>
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {items.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          Add at least one vehicle to see the comparison table.
        </p>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white shadow-xl overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <table className="w-full text-sm min-w-[720px] border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white sticky top-0 z-20 shadow-md">
                  <th className="text-left px-4 py-4 font-bold w-40 sticky left-0 z-30 bg-slate-900 border-r border-slate-700">
                    Spec
                  </th>
                  {items.map((v) => (
                    <th
                      key={v.key}
                      className="px-3 py-4 text-center min-w-[160px] align-bottom"
                    >
                      <div className="relative">
                        {v.key === bestKey && (
                          <span className="absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-wider font-bold text-sky-200 flex items-center justify-center gap-1">
                            <FaTrophy className="text-primary-red" /> Best choice
                          </span>
                        )}
                        <div className="mx-auto mb-2 h-20 w-full max-w-[160px] overflow-hidden rounded-lg bg-slate-800/50 ring-1 ring-white/10">
                          <SafeImage
                            src={v.image}
                            alt={v.name}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                        <Link
                          to={`/vehicle/car/${v.slug}`}
                          className="font-bold hover:underline text-white"
                        >
                          {v.name}
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => {
                  const vals = items.map((v) => {
                    if (row.key === 'price')
                      return formatLakhRange(v, priceMultiplier)
                    if (row.key === 'emi')
                      return formatEmiINR(vehicleEmiAtMidPrice(v) * priceMultiplier)
                    if (row.key === 'mileage') return `${v.mileageKmpl} kmpl`
                    if (row.key === 'engine') return v.engine
                    if (row.key === 'fuel') return v.fuelType
                    if (row.key === 'safety') return `${v.safetyRating} / 5`
                    return '—'
                  })
                  const nums = items.map((v) => {
                    if (row.key === 'price')
                      return (v.priceMinLakh + v.priceMaxLakh) / 2 * priceMultiplier
                    if (row.key === 'emi')
                      return vehicleEmiAtMidPrice(v) * priceMultiplier
                    if (row.key === 'mileage') return v.mileageKmpl
                    if (row.key === 'safety') return v.safetyRating
                    return null
                  })
                  const bestIdx =
                    row.key === 'price' || row.key === 'emi'
                      ? nums.indexOf(Math.min(...nums.filter((n) => n != null)))
                      : row.key === 'mileage' || row.key === 'safety'
                        ? nums.indexOf(Math.max(...nums.filter((n) => n != null)))
                        : -1

                  return (
                    <tr
                      key={row.key}
                      className="border-b border-gray-100 hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-gray-700 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_8px_rgba(0,0,0,0.04)]">
                        {row.label}
                      </td>
                      {vals.map((cell, i) => (
                        <td
                          key={i}
                          className={`px-3 py-3 text-center font-medium ${
                            i === bestIdx
                              ? 'bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200/80 rounded-lg'
                              : 'text-gray-800'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  )
                })}
                <tr className="border-b border-gray-100">
                  <td className="px-4 py-3 font-semibold text-gray-700 sticky left-0 bg-white z-10 border-r border-gray-100">
                    Key features
                  </td>
                  {items.map((v) => (
                    <td
                      key={v.key}
                      className="px-3 py-3 text-left text-gray-700 align-top"
                    >
                      <ul className="list-disc list-inside text-xs space-y-1">
                        {v.features.slice(0, 4).map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
