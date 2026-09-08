import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SafeImage from '../ui/SafeImage'
import { principalFromEMI, calculateEMI, formatINR } from '../../utils/emi'
import { COMPARE_CATALOG, formatLakhRange } from '../../data/compareCatalog'
import { useCity } from '../../context/CityContext'

export default function SmartBudgetPlanner() {
  const { priceMultiplier } = useCity()
  const [monthly, setMonthly] = useState(15000)
  const [tenure, setTenure] = useState(60)
  const [rate, setRate] = useState(9.5)

  const { maxLoan, affordable } = useMemo(() => {
    const maxLoanAmt = principalFromEMI(monthly, rate, tenure)
    const approxCarBudget = maxLoanAmt / 0.85
    const list = COMPARE_CATALOG.filter(
      (v) =>
        v.priceMaxLakh * 100000 * priceMultiplier <= approxCarBudget * 1.05
    )
      .sort(
        (a, b) =>
          b.safetyRating * 2 +
          b.mileageKmpl -
          (a.safetyRating * 2 + a.mileageKmpl)
      )
      .slice(0, 4)
    return {
      maxLoan: maxLoanAmt,
      affordable: list,
    }
  }, [monthly, tenure, rate, priceMultiplier])

  const emiBreak = calculateEMI(maxLoan * 0.9, rate, tenure)

  return (
    <section className="py-10 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
        Smart budget planner
      </h2>
      <p className="text-gray-600 text-sm md:text-base mb-8 max-w-2xl">
        Slide your comfortable monthly EMI - we estimate loan principal and cars
        that typically fit.
      </p>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-xl"
        >
          <label className="block">
            <span className="text-sm font-bold text-gray-700">
              Monthly EMI you are okay with
            </span>
            <input
              type="range"
              min={5000}
              max={45000}
              step={500}
              value={monthly}
              onChange={(e) => setMonthly(Number(e.target.value))}
              className="mt-4 w-full accent-primary-blue"
            />
            <p className="text-3xl font-bold text-primary-blue mt-2">
              {formatINR(monthly)}
              <span className="text-base font-semibold text-gray-500">/mo</span>
            </p>
          </label>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <label className="block text-sm font-semibold text-gray-700">
              Tenure (mo)
              <input
                type="number"
                min={12}
                max={96}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value) || 12)}
                className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 font-bold"
              />
            </label>
            <label className="block text-sm font-semibold text-gray-700">
              Rate % p.a.
              <input
                type="number"
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 font-bold"
              />
            </label>
          </div>
          <div className="mt-6 rounded-xl bg-slate-50 border border-gray-100 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Est. max loan</span>
              <span className="font-bold text-gray-900">{formatINR(maxLoan)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">EMI @ 90% of max loan</span>
              <span className="font-bold text-primary-red">
                {formatINR(emiBreak.emi)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
              <span>Total interest (indicative)</span>
              <span>{formatINR(emiBreak.totalInterest)}</span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-4">
          <h3 className="font-bold text-lg text-gray-900">Affordable cars</h3>
          <div className="grid gap-3">
            {affordable.map((v) => (
              <motion.div
                key={v.key}
                whileHover={{ scale: 1.01 }}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-md hover:shadow-lg transition-shadow"
              >
                <SafeImage
                  src={v.image}
                  alt=""
                  className="h-20 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-gray-900">{v.name}</p>
                  <p className="text-sm text-primary-red font-bold">
                    {formatLakhRange(v, priceMultiplier)}
                  </p>
                  <Link
                    to={`/vehicle/car/${v.slug}`}
                    className="text-xs font-bold text-primary-blue mt-2 inline-block hover:underline"
                  >
                    View →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
