import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { principalFromEMI, calculateEMI, formatINR } from '../../utils/emi'
import { COMPARE_CATALOG } from '../../data/compareCatalog'
import { CITIES } from '../../data/cityConfig'

const steps = [
  { id: 1, title: 'Income' },
  { id: 2, title: 'Loan terms' },
  { id: 3, title: 'Location' },
  { id: 4, title: 'Result' },
]

export default function LoanEligibilityChecker({ className = '' }) {
  const [step, setStep] = useState(1)
  const [salary, setSalary] = useState(85000)
  const [existingEmi, setExistingEmi] = useState(0)
  const [tenure, setTenure] = useState(60)
  const [rate, setRate] = useState(9.5)
  const [city, setCity] = useState('Ahmedabad')
  const [downPayment, setDownPayment] = useState(150000)

  const result = useMemo(() => {
    const maxEmi = Math.max(0, salary * 0.4 - existingEmi)
    const eligibleLoan = principalFromEMI(maxEmi, rate, tenure)
    const emiOnLoan = calculateEMI(eligibleLoan, rate, tenure).emi
    const affordMax = eligibleLoan + downPayment
    const affordLakh = affordMax / 100000
    const suggested = COMPARE_CATALOG.filter(
      (v) => v.priceMaxLakh * 100000 <= affordMax * 1.08
    ).slice(0, 4)
    const emiLow = calculateEMI(eligibleLoan * 0.7, rate, tenure).emi
    const emiHigh = calculateEMI(
      Math.min(eligibleLoan, affordMax * 0.85),
      rate,
      tenure
    ).emi
    return {
      maxEmi,
      eligibleLoan,
      emiOnLoan,
      affordLakh,
      suggested,
      emiLow,
      emiHigh,
    }
  }, [salary, existingEmi, tenure, rate, downPayment])

  const next = () => setStep((s) => Math.min(4, s + 1))
  const back = () => setStep((s) => Math.max(1, s - 1))

  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-white shadow-xl shadow-slate-200/60 overflow-hidden ${className}`}
    >
      <div className="bg-gradient-to-r from-slate-900 via-primary-blue to-primary-blue-end px-6 py-5 text-white">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight">
          Loan eligibility checker
        </h2>
        <p className="text-sm text-white/80 mt-1">
          Max EMI = 40% of salary minus existing EMIs. Eligible loan uses the
          inverse EMI formula.
        </p>
        <div className="flex gap-2 mt-4">
          {steps.map((s) => (
            <div
              key={s.id}
              className={`flex-1 h-1.5 rounded-full transition-colors ${
                s.id <= step ? 'bg-white' : 'bg-white/25'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-white/70 mt-2">
          Step {step} of 4 — {steps[step - 1].title}
        </p>
      </div>

      <div className="p-6 md:p-8 min-h-[320px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">
                  Monthly salary (take-home)
                </span>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold focus:ring-2 focus:ring-primary-blue/30 outline-none"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">
                  Existing EMIs per month
                </span>
                <input
                  type="number"
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold focus:ring-2 focus:ring-primary-blue/30 outline-none"
                />
              </label>
              <p className="text-sm text-gray-600 bg-slate-50 rounded-xl px-4 py-3">
                Room for new car EMI (40% rule):{' '}
                <span className="font-bold text-primary-blue">
                  {formatINR(Math.max(0, salary * 0.4 - existingEmi))}
                </span>
                /mo
              </p>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="s2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">
                  Loan tenure (months)
                </span>
                <input
                  type="range"
                  min={12}
                  max={96}
                  step={6}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="mt-3 w-full accent-primary-blue"
                />
                <div className="text-center font-bold text-primary-blue">
                  {tenure} mo
                </div>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">
                  Interest rate (% p.a.)
                </span>
                <input
                  type="number"
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold"
                />
              </label>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold bg-white"
                >
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-gray-700">
                  Planned down payment
                </span>
                <input
                  type="number"
                  step={10000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-semibold"
                />
              </label>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="s4"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-4">
                  <p className="text-xs font-bold text-gray-500 uppercase">
                    Eligible loan
                  </p>
                  <p className="text-2xl font-bold text-primary-blue">
                    {formatINR(result.eligibleLoan)}
                  </p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-rose-50 to-white border border-rose-100 p-4">
                  <p className="text-xs font-bold text-gray-500 uppercase">
                    Est. EMI on max loan
                  </p>
                  <p className="text-2xl font-bold text-primary-red">
                    {formatINR(result.emiOnLoan)}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-gray-100 p-4 text-sm">
                <p className="font-semibold text-gray-900 mb-1">
                  Suggested vehicle budget (loan + down)
                </p>
                <p className="text-lg font-bold text-gray-800">
                  Up to about {result.affordLakh.toFixed(2)} Lakh band
                </p>
                <p className="text-gray-600 mt-2">
                  Comfortable EMI band: {formatINR(result.emiLow)} —{' '}
                  {formatINR(result.emiHigh)} / mo
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800 mb-2">
                  Suggested cars in budget
                </p>
                <ul className="space-y-2">
                  {result.suggested.map((v) => (
                    <li key={v.key}>
                      <Link
                        to={`/vehicle/car/${v.slug}`}
                        className="flex justify-between items-center rounded-xl border border-gray-100 px-3 py-2 hover:border-primary-blue hover:bg-blue-50/50 transition-colors"
                      >
                        <span className="font-semibold text-gray-900">{v.name}</span>
                        <span className="text-primary-red text-sm font-bold">
                          upto {v.priceMaxLakh} L
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {result.suggested.length === 0 && (
                  <p className="text-sm text-gray-500">
                    Try a higher salary, lower existing EMIs, or longer tenure.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
          {step > 1 && (
            <button
              type="button"
              onClick={back}
              className="flex-1 rounded-xl border-2 border-gray-200 py-3 font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
          )}
          {step < 4 ? (
            <button
              type="button"
              onClick={next}
              className="flex-1 rounded-xl py-3 font-semibold text-white bg-gradient-to-r from-primary-blue to-primary-blue-end shadow-lg"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 rounded-xl py-3 font-semibold text-white bg-gradient-to-r from-primary-red to-primary-red-end shadow-lg"
            >
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
