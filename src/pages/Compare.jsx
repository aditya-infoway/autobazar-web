import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import VehicleCompareTool from '../components/compare/VehicleCompareTool'
import CompareBikes from '../components/CompareBikes'
import { useCategory } from '../context/CategoryContext'

// Light navy blue used on this page (change this one value to re-color the page)
const NAVY = '#2A4D7A'

// What the compare table highlights (from the text on this page)
const highlights = ['Best price', 'EMI', 'Mileage', 'Safety']

export default function Compare() {
  const { selectedCategory, setSelectedCategory } = useCategory()
  const categories = ['Bike', 'Car', 'Tractor', 'EV']

  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-10 max-w-6xl">

        {/* Hero banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-14 shadow-md mb-8"
          style={{
            background: `linear-gradient(135deg, ${NAVY} 0%, #3B6397 100%)`,
          }}
        >
          {/* Soft decoration circles */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.15em] text-white ring-1 ring-white/30">
              COMPARE VEHICLES
            </span>

            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Compare up to{' '}
              <span className="text-sky-200">3 vehicles</span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm md:text-base text-white/85 leading-relaxed">
              Add models from the list or tap &quot;Compare&quot; on car listings.
              We highlight the best price, EMI, mileage, and safety per row.
            </p>

            {/* What gets highlighted */}
            <div className="mt-5 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25"
                >
                  {item}
                </span>
              ))}
            </div>

            <Link
              to="/vehicles?type=Car"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold shadow-md transition hover:bg-slate-100"
              style={{ color: NAVY }}
            >
              Browse cars to add
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 12h14" />
              </svg>
            </Link>
          </div>
        </motion.section>

        {/* Category tabs */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
          <div
            className="flex items-center gap-2 overflow-x-auto sm:flex-wrap"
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
                  className={`shrink-0 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                    active
                      ? 'text-white shadow'
                      : 'text-slate-600 hover:bg-[#EAF0F8]'
                  }`}
                  style={active ? { backgroundColor: NAVY } : undefined}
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
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          {selectedCategory === 'Car' ? <VehicleCompareTool /> : <CompareBikes />}
        </div>
      </main>
      <Footer />
    </div>
  )
}