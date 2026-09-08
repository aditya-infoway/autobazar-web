import Header from '../components/Header'
import Footer from '../components/Footer'
import AIRecommendations from '../components/home/AIRecommendations'
import FinanceSubNav from '../components/finance/FinanceSubNav'

export default function RecommendationPage() {
  return (
    <div className="min-h-screen bg-slate-100 pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-10">
        <FinanceSubNav />
        <div className="mb-6 max-w-2xl">
          <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl">
            Smart recommendations
          </h1>
          <p className="mt-2 text-gray-600">
            Rule-based engine tuned for Indian roads, budgets, and family size.
          </p>
        </div>
        <AIRecommendations />
      </main>
      <Footer />
    </div>
  )
}
