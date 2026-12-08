import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SafeImage from '../components/ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import Footer from '../components/Footer'
import BrandSection from '../components/BrandSection'

// Light navy blue used on this page (change this one value to re-color the page)
const NAVY = '#2A4D7A'

const Brands = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Bike', 'Car', 'Tractor', 'EV']

  const brands = [
    { name: 'Hero', category: 'Bike', vehicles: 45 },
    { name: 'Honda', category: 'Bike', vehicles: 38 },
    { name: 'Bajaj', category: 'Bike', vehicles: 42 },
    { name: 'TVS', category: 'Bike', vehicles: 35 },
    { name: 'Maruti', category: 'Car', vehicles: 28 },
    { name: 'Hyundai', category: 'Car', vehicles: 25 },
    { name: 'Tata', category: 'Car', vehicles: 22 },
    { name: 'Mahindra', category: 'Car', vehicles: 20 },
    { name: 'Toyota', category: 'Car', vehicles: 18 },
    { name: 'Mahindra', category: 'Tractor', vehicles: 15 },
    { name: 'John Deere', category: 'Tractor', vehicles: 12 },
    { name: 'Sonalika', category: 'Tractor', vehicles: 10 },
    { name: 'Ather', category: 'EV', vehicles: 8 },
    { name: 'Ola Electric', category: 'EV', vehicles: 6 },
  ]

  // Your own logo files in public/img (the same ones the Home page brand section uses)
  const brandLogos = {
    Bike: {
      Hero: '/img/hero.avif',
      Honda: '/img/honda.avif',
      Bajaj: '/img/bajaj.jpg',
      TVS: '/img/TVS.png',
    },
    Car: {
      Maruti: '/img/maruti.avif',
      Hyundai: '/img/hyundai.avif',
      Tata: '/img/tata.avif',
      Mahindra: '/img/mahindra.webp',
      Toyota: '/img/toyota.avif',
    },
    Tractor: {
      Mahindra: '/img/mahindratractor.jpg',
      'John Deere': '/img/jd.png',
      Sonalika: '/img/images.png',
    },
    EV: {
      Ather: '/img/ather-energy.avif',
      'Ola Electric': '/img/ola-electric.avif',
    },
  }

  const brandsWithLogos = brands.map((brand) => ({
    ...brand,
    logo:
      brandLogos[brand.category]?.[brand.name] ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=2A4D7A&color=fff&size=128`,
  }))

  const filteredBrands = brandsWithLogos.filter((brand) => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || brand.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-[#F4F7FB] pb-12">
      <Header />

      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">

        {/* Hero banner: picture with a light navy cover, so the text is easy to read */}
        <section className="relative overflow-hidden rounded-3xl shadow-md mb-8" style={{ backgroundColor: NAVY }}>
          <div className="absolute inset-0 z-0">
            <SafeImage
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85"
              alt="Brands hero bg"
              fallbackSrc={LOGO_IMAGE_FALLBACK}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, ${NAVY} 0%, ${NAVY}F2 38%, ${NAVY}99 70%, ${NAVY}55 100%)`,
              }}
            />
          </div>

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.15em] text-white ring-1 ring-white/30">
                  AUTOBAZAR • OFFICIAL PARTNERS
                </span>
                <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
                  Explore Vehicle Brands
                </h1>
                <p className="mt-3 text-xs sm:text-sm md:text-base text-white/85 max-w-xl leading-relaxed">
                  Filter by dynamic portfolio categories, search profiles instantly, and connect directly with authorized digital catalogs across India.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 bg-white rounded-2xl p-4 min-w-[280px] sm:min-w-[380px] divide-x divide-slate-200 shadow-lg">
                <div className="text-center">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-slate-500">Portfolios</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold" style={{ color: NAVY }}>{categories.length - 1}</p>
                </div>
                <div className="text-center pl-2">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-slate-500">Partners</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold" style={{ color: NAVY }}>{brandsWithLogos.length}</p>
                </div>
                <div className="text-center pl-2">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-slate-500">Matches</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold text-primary-red">{filteredBrands.length}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and category filter */}
        <section className="mb-6 md:mb-8 sticky sticky-below-header z-30 -mx-4 px-4 py-3 bg-[#F4F7FB]/95 backdrop-blur border-b border-slate-200 md:static md:border md:bg-white md:rounded-2xl md:p-4 md:shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="flex-1 relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search manufacturer or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs md:text-sm font-semibold text-slate-800 placeholder:text-slate-400 bg-white md:bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#2A4D7A]/10 focus:border-[#2A4D7A] transition-all"
              />
            </div>

            {/* Category pills */}
            <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
              <div className="flex items-center gap-2 pb-1 md:pb-0">
                {categories.map((category) => {
                  const active = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold border transition-all duration-200 ${
                        active
                          ? 'text-white border-transparent shadow-md'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-[#2A4D7A]/40 hover:bg-[#EAF0F8]'
                      }`}
                      style={active ? { backgroundColor: NAVY } : undefined}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Brand cards */}
        <section className="mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5">
            {filteredBrands.map((brand, index) => {
              const categoryMap = {
                Bike: 'Bike',
                Car: 'Car',
                Tractor: 'Tractor',
                EV: 'EV',
              }
              const vehicleType = categoryMap[brand.category] || 'Car'

              return (
                <Link
                  key={index}
                  to={`/stores?type=${vehicleType}&brand=${encodeURIComponent(brand.name)}`}
                  className="group bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:border-[#2A4D7A]/40 hover:-translate-y-1"
                >
                  {/* Category tag */}
                  <span
                    className="self-start text-[9px] font-extrabold uppercase tracking-wider rounded-md px-2 py-0.5 mb-3 sm:mb-4"
                    style={{ color: NAVY, backgroundColor: '#EAF0F8' }}
                  >
                    {brand.category}
                  </span>

                  {/* Logo circle */}
                  <div
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-3 flex items-center justify-center overflow-hidden ring-4 transition-all duration-300 group-hover:shadow-md"
                    style={{ '--tw-ring-color': '#EAF0F8' }}
                  >
                    <SafeImage
                      src={brand.logo}
                      alt={brand.name}
                      fallbackSrc={LOGO_IMAGE_FALLBACK}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Name and number of vehicles */}
                  <div className="mt-4 w-full min-w-0 flex-1">
                    <h3
                      className="text-sm md:text-base font-display font-extrabold truncate"
                      style={{ color: NAVY }}
                    >
                      {brand.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 bg-slate-100 rounded-full inline-block px-3 py-0.5 mt-1.5">
                      {brand.vehicles} Available
                    </p>
                  </div>

                  {/* Button */}
                  <span
                    className="mt-4 w-full rounded-lg py-2 text-[11px] md:text-xs font-bold text-white flex items-center justify-center gap-1 transition-all duration-300 group-hover:brightness-90"
                    style={{ backgroundColor: NAVY }}
                  >
                    Browse Catalog
                    <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              )
            })}
          </div>

          {/* Nothing found */}
          {filteredBrands.length === 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center max-w-md mx-auto my-12">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-base font-bold" style={{ color: NAVY }}>No brands found</p>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                We couldn't find brands matching your search. Change your search or reset the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="mt-5 px-5 py-2.5 text-white rounded-xl font-bold text-xs hover:brightness-90 transition shadow-sm"
                style={{ backgroundColor: NAVY }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Brand sliders */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <BrandSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Brands