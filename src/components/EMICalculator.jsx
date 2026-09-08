import { useMemo, useCallback, useState, useEffect } from 'react'
import { calculateEMI, formatINR } from '../utils/emi'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

function DonutChart({ principal, interest, size = 160 }) {
  const total = principal + interest
  const pFrac = total > 0 ? principal / total : 0
  const stroke = 18
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dashPrincipal = c * pFrac
  const dashInterest = c - dashPrincipal

  return (
    <svg width={size} height={size} className="shrink-0" aria-hidden>
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#003399"
          strokeWidth={stroke}
          strokeDasharray={`${dashPrincipal} ${c}`}
          strokeLinecap="round"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#E20A17"
          strokeWidth={stroke}
          strokeDasharray={`${dashInterest} ${c}`}
          strokeDashoffset={-dashPrincipal}
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

function FieldRow({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  hint,
}) {
  const onSlider = useCallback(
    (e) => onChange(Number(e.target.value)),
    [onChange]
  )
  const onInput = useCallback(
    (e) => {
      const raw = e.target.value === '' ? min : Number(e.target.value)
      onChange(clamp(raw, min, max))
    },
    [onChange, min, max]
  )

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-semibold text-gray-800">{label}</label>
        {hint && <span className="text-xs text-gray-500">{hint}</span>}
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={clamp(value, min, max)}
          onChange={onSlider}
          className="flex-1 h-2 rounded-full appearance-none bg-gray-200 accent-primary-blue cursor-pointer"
        />
        <div className="relative w-full sm:w-40">
          {prefix && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
              {prefix}
            </span>
          )}
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onInput}
            className={`w-full rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-semibold text-gray-900 shadow-sm focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20 outline-none transition ${
              prefix ? 'pl-8' : 'pl-3'
            } ${suffix ? 'pr-10' : 'pr-3'}`}
          />
          {suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
              {suffix}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * @param {{ vehiclePrice?: number, className?: string, showChart?: boolean }} props
 */
export default function EMICalculator({
  vehiclePrice = 800000,
  className = '',
  showChart = true,
}) {
  const maxPrice = Math.max(vehiclePrice * 1.5, 5_000_000)
  const [price, setPrice] = useState(() =>
    clamp(vehiclePrice, 50000, maxPrice)
  )
  const [down, setDown] = useState(() =>
    clamp(Math.round(vehiclePrice * 0.15), 0, vehiclePrice)
  )
  const [rate, setRate] = useState(9.5)
  const [months, setMonths] = useState(60)

  const loan = useMemo(() => clamp(price - down, 0, price), [price, down])

  const result = useMemo(
    () => calculateEMI(loan, rate, months),
    [loan, rate, months]
  )

  useEffect(() => {
    setDown((d) => clamp(d, 0, price))
  }, [price])

  useEffect(() => {
    const cap = Math.max(vehiclePrice * 1.5, 5_000_000)
    setPrice(clamp(vehiclePrice, 50000, cap))
    setDown(clamp(Math.round(vehiclePrice * 0.15), 0, vehiclePrice))
  }, [vehiclePrice])

  const maxDown = price

  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-white p-5 md:p-8 shadow-lg shadow-gray-200/60 transition-all duration-300 hover:shadow-xl ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-h2-lg font-bold text-primary-blue tracking-tight">
            EMI Calculator
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Adjust sliders — results update instantly.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
        <div className="space-y-6">
          <FieldRow
            label="Vehicle price"
            value={Math.round(price)}
            onChange={(v) => setPrice(clamp(v, 50000, maxPrice))}
            min={50000}
            max={maxPrice}
            step={10000}
            prefix="₹"
            hint={formatINR(price)}
          />
          <FieldRow
            label="Down payment"
            value={Math.round(down)}
            onChange={(v) => setDown(clamp(v, 0, maxDown))}
            min={0}
            max={maxDown}
            step={5000}
            prefix="₹"
            hint={`Loan: ${formatINR(loan)}`}
          />
          <FieldRow
            label="Interest rate (p.a.)"
            value={rate}
            onChange={(v) => setRate(clamp(v, 0, 30))}
            min={0}
            max={30}
            step={0.1}
            suffix="%"
          />
          <FieldRow
            label="Loan tenure"
            value={months}
            onChange={(v) => setMonths(clamp(Math.round(v), 6, 120))}
            min={6}
            max={120}
            step={1}
            suffix="mo"
          />
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/80 p-6 border border-gray-100">
          {showChart && loan > 0 && result.totalInterest > 0 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-6 w-full justify-center">
              <DonutChart principal={loan} interest={result.totalInterest} />
              <ul className="text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-primary-blue" />
                  <span className="text-gray-600">Principal</span>
                  <span className="font-semibold text-gray-900 ml-auto">
                    {formatINR(loan)}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-primary-red" />
                  <span className="text-gray-600">Total interest</span>
                  <span className="font-semibold text-gray-900 ml-auto">
                    {formatINR(result.totalInterest)}
                  </span>
                </li>
              </ul>
            </div>
          )}

          <div className="w-full space-y-4">
            <div className="rounded-xl bg-white/90 backdrop-blur px-5 py-4 shadow-md border border-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Monthly EMI
              </p>
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-blue to-primary-red bg-clip-text text-transparent">
                {formatINR(result.emi)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white/80 px-4 py-3 border border-gray-100">
                <p className="text-gray-500 text-xs mb-1">Total interest</p>
                <p className="font-bold text-gray-900">
                  {formatINR(result.totalInterest)}
                </p>
              </div>
              <div className="rounded-xl bg-white/80 px-4 py-3 border border-gray-100">
                <p className="text-gray-500 text-xs mb-1">Total payable</p>
                <p className="font-bold text-gray-900">
                  {formatINR(result.totalPayable)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
