import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import EMICalculator from '../components/EMICalculator'
import FinanceSubNav from '../components/finance/FinanceSubNav'
import { Button } from '../components/ui/Button'

export default function FinanceEmiCalculator() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-10">
        <FinanceSubNav />
        <div className="mb-8 max-w-2xl">
          <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            EMI calculator
          </h1>
          <p className="mt-2 text-gray-600">
            Live EMI, total interest, and breakdown. Adjust sliders on mobile or desktop.
          </p>
        </div>
        <EMICalculator vehiclePrice={900000} showChart />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-primary-light/50 p-6">
          <p className="font-semibold text-ink">
            Want the lowest rate for this EMI?
          </p>
          <Link to="/finance#lead">
            <Button type="button">Get loan quote</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
