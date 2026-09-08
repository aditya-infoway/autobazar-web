import Header from '../components/Header'
import Footer from '../components/Footer'
import SmartBudgetPlanner from '../components/home/SmartBudgetPlanner'
import FinanceSubNav from '../components/finance/FinanceSubNav'

export default function ToolsBudgetPlannerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-10">
        <FinanceSubNav />
        <div className="mb-6 max-w-2xl">
          <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Budget planner
          </h1>
          <p className="mt-2 text-gray-600">
            Set a comfortable monthly EMI — see loan size and cars that typically fit.
          </p>
        </div>
        <SmartBudgetPlanner />
      </main>
      <Footer />
    </div>
  )
}
