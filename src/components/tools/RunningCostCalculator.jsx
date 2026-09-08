import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatINR } from '../../utils/emi'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

export default function RunningCostCalculator({ className = '' }) {
  const [kmYear, setKmYear] = useState(12000)
  const [mileage, setMileage] = useState(18)
  const [fuelPrice, setFuelPrice] = useState(106)
  const [serviceYear, setServiceYear] = useState(12000)
  const [insuranceYear, setInsuranceYear] = useState(18000)

  const result = useMemo(() => {
    const fuelL = kmYear / Math.max(1, mileage)
    const fuelCost = fuelL * fuelPrice
    const total = fuelCost + serviceYear + insuranceYear
    return { fuelL, fuelCost, total }
  }, [kmYear, mileage, fuelPrice, serviceYear, insuranceYear])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-xl ${className}`}
    >
      <h2 className="font-heading text-2xl font-bold text-ink md:text-3xl">
        Running cost calculator
      </h2>
      <p className="mt-2 text-sm text-gray-600">
        Estimate yearly fuel, service, and insurance — a quick TCO view before you buy.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Input
          label="Km / year"
          type="number"
          min={1000}
          value={kmYear}
          onChange={(e) => setKmYear(Number(e.target.value) || 0)}
        />
        <Input
          label="Mileage (kmpl)"
          type="number"
          min={5}
          step={0.1}
          value={mileage}
          onChange={(e) => setMileage(Number(e.target.value) || 1)}
        />
        <Input
          label="Fuel price (₹ / L)"
          type="number"
          min={80}
          value={fuelPrice}
          onChange={(e) => setFuelPrice(Number(e.target.value) || 0)}
        />
        <Input
          label="Service / year (₹)"
          type="number"
          min={0}
          value={serviceYear}
          onChange={(e) => setServiceYear(Number(e.target.value) || 0)}
        />
        <Input
          label="Insurance / year (₹)"
          type="number"
          min={0}
          className="sm:col-span-2"
          value={insuranceYear}
          onChange={(e) => setInsuranceYear(Number(e.target.value) || 0)}
        />
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl bg-gradient-to-br from-primary-light to-white p-5 border border-primary-blue/10 sm:grid-cols-3">
        <div>
          <p className="text-xs font-bold uppercase text-gray-500">Fuel / yr</p>
          <p className="text-lg font-bold text-primary-blue">
            {formatINR(result.fuelCost)}
          </p>
          <p className="text-xs text-gray-500">
            ~{result.fuelL.toFixed(0)} L petrol/diesel
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-gray-500">Service + insurance</p>
          <p className="text-lg font-bold text-ink">
            {formatINR(serviceYear + insuranceYear)}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-gray-500">Total / year</p>
          <p className="text-xl font-bold text-primary-red">
            {formatINR(result.total)}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/contact">
          <Button type="button">Talk to advisor</Button>
        </Link>
        <Link to="/finance/emi-calculator">
          <Button type="button" variant="outline">
            Check EMI
          </Button>
        </Link>
      </div>
    </motion.div>
  )
}
