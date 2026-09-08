import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Brands', to: '/brands' },
  { label: 'Categories', to: '/categories' },
  { label: 'Contact', to: '/contact' },
  { label: 'Vehicles', to: '/vehicles' },
  { label: 'Finance', to: '/finance' },
  { label: 'EMI calculator', to: '/finance/emi-calculator' },
  { label: 'Loan eligibility', to: '/finance/loan-eligibility' },
  { label: 'Compare', to: '/compare' },
  { label: 'Recommendations', to: '/recommendation' },
  { label: 'Budget planner', to: '/tools/budget-planner' },
  { label: 'Running cost', to: '/tools/running-cost' },
  { label: 'Sell', to: '/sell' },
  { label: 'About', to: '/about' },
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Sign In', to: '/signin' },
]

const Sitemap = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-8">
        <section className="bg-white rounded-2xl shadow-md p-6 md:p-8">
          <h1 className="text-h1-lg md:text-4xl font-display text-primary-blue mb-4 md:mb-6 font-bold">Sitemap</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="p-4 rounded-xl border border-gray-100 hover:border-primary-blue hover:shadow-md transition-all">
                <span className="text-body-lg text-gray-800">{link.label}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Sitemap

