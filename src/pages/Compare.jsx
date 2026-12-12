import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import VehicleCompareTool from '../components/compare/VehicleCompareTool'
import CompareBikes from '../components/CompareBikes'
import { useCategory } from '../context/CategoryContext'

const THEME = {
  navy: '#0F294A',
  navyDeep: '#091B33',
  navyMid: '#193D6B',
  navyTint: '#E8EEF5',
  softBg: '#F4F7FB',
}

const highlights = ['Best price', 'EMI', 'Mileage', 'Safety']

export default function Compare() {
  const { selectedCategory, setSelectedCategory } = useCategory()
  const categories = ['Bike', 'Car', 'Tractor', 'EV']

  return (
    <div
      className="min-h-screen pb-24 lg:pb-10 text-slate-900"
      style={{ backgroundColor: '#FFFFFF'}}
    >
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">
        {/* Matched Navy Hero banner */}
<motion.section
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  className="relative min-h-[240px] sm:min-h-[260px] overflow-hidden rounded-2xl sm:rounded-3xl border border-[#091B33] px-6 py-9 sm:px-10 sm:py-11 shadow-md mb-8 flex flex-col justify-center text-white"
  style={{
    background: `linear-gradient(135deg, ${THEME.navyDeep} 0%, ${THEME.navy} 60%, ${THEME.navyMid} 100%)`,
  }}
>
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10"
  />

  <div className="relative max-w-3xl">
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] sm:text-xs font-bold tracking-wider text-white"
      style={{ backgroundColor: 'rgba(255,255,255,0.14)' }}
    >
      COMPARE VEHICLES
    </span>

    <h1 className="mt-3.5 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
      Compare up to{' '}
      <span className="text-slate-200">3 vehicles</span>
    </h1>

    <p className="mt-3 max-w-2xl text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
      Add models from the list or tap &quot;Compare&quot; on car listings.
      We highlight the EMI, mileage, and safety per row.
    </p>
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
                      ? 'text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-[#E8EEF5] hover:text-[#0F294A]'
                  }`}
                  style={active ? { backgroundColor: THEME.navy } : undefined}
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