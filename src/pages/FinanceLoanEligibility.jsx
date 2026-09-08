import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import LoanEligibilityChecker from '../components/loan/LoanEligibilityChecker'
import FinanceSubNav from '../components/finance/FinanceSubNav'
import { Button } from '../components/ui/Button'

export default function FinanceLoanEligibility() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-10">
        <FinanceSubNav />
        <div className="mb-8 max-w-2xl">
          <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Loan eligibility
          </h1>
          <p className="mt-2 text-gray-600">
            40% salary rule, inverse EMI for max loan, and cars that fit your budget.
          </p>
        </div>
        <LoanEligibilityChecker />
        <div className="mt-10 text-center">
          <Link to="/finance#lead" className="inline-block">
            <Button type="button">Callback from finance desk</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
