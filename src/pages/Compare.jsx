import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import VehicleCompareTool from '../components/compare/VehicleCompareTool'
import CompareBikes from '../components/CompareBikes'
import { useCategory } from '../context/CategoryContext'

export default function Compare() {
  const { selectedCategory, setSelectedCategory } = useCategory()
  const categories = ['Bike', 'Car', 'Tractor', 'EV']

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Compare up to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-primary-red">
              3 vehicles
            </span>
          </h1>
          <p className="text-gray-600 mt-3 max-w-2xl text-base">
            Add models from the list or tap &quot;Compare&quot; on car listings.
            We highlight the best price, EMI, mileage, and safety per row.
          </p>
          <Link
            to="/vehicles?type=Car"
            className="inline-flex mt-5 text-sm font-bold text-primary-blue hover:underline"
          >
            Browse cars to add
          </Link>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-6 -mx-1 px-1">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap"
            role="tablist"
            aria-label="Compare category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold border transition ${
                    active
                      ? 'bg-primary-blue text-white border-primary-blue shadow'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-primary-blue/50 hover:bg-slate-50'
                  }`}
                  role="tab"
                  aria-selected={active}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        {selectedCategory === 'Car' ? <VehicleCompareTool /> : <CompareBikes />}
      </main>
      <Footer />
    </div>
  )
}
