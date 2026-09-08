import Header from '../components/Header'
import Footer from '../components/Footer'
import RunningCostCalculator from '../components/tools/RunningCostCalculator'
import FinanceSubNav from '../components/finance/FinanceSubNav'

export default function ToolsRunningCostPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-8 md:py-10">
        <FinanceSubNav />
        <RunningCostCalculator />
      </main>
      <Footer />
    </div>
  )
}
