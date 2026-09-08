import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SafeImage from '../components/ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import Footer from '../components/Footer'
import BrandSection from '../components/BrandSection'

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

  const brandLogos = {
    'Hero': 'https://www.heromotocorp.com/content/dam/hmc-site/landing-page/hmcl-logo-new.png',
    'Honda': 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg',
    'Bajaj': 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Bajaj_Auto_logo.svg',
    'TVS': 'https://upload.wikimedia.org/wikipedia/commons/a/af/TVS_Motor_Company_Logo.svg',
    'Maruti': 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Suzuki_logo_2.svg',
    'Hyundai': 'https://upload.wikimedia.org/wikipedia/commons/2/24/Hyundai_motor_company_logo_with_text.svg',
    'Tata': 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg',
    'Mahindra': 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Mahindra_Rise_logo.svg',
    'Toyota': 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Toyota.svg',
    'John Deere': 'https://upload.wikimedia.org/wikipedia/commons/e/e2/John_Deere_logo.svg',
    'Sonalika': 'https://upload.wikimedia.org/wikipedia/commons/3/30/Sonalika_International_Tractors_Limited_logo.svg',
    'Ather': 'https://upload.wikimedia.org/wikipedia/commons/5/52/Ather_Energy_logo.svg',
    'Ola Electric': 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Ola_Electric_logo.svg',
  }

  const brandsWithLogos = brands.map(brand => ({
    ...brand,
    logo: brandLogos[brand.name] || `https://ui-avatars.com/api/?name=${brand.name}&background=003399&color=fff&size=128`
  }))

  const filteredBrands = brandsWithLogos.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || brand.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Header />
      
      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">
        
        {/* Premium Background Image Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-gray-200/80  shadow-md mb-8">
          <div className="absolute inset-0 z-0">
            <SafeImage
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=85"
              alt="Brands hero bg"
              fallbackSrc={LOGO_IMAGE_FALLBACK}
              className="h-full w-full object-cover opacity-95 mix-blend-overlay scale-105 transition-transform duration-1000"
            />
          </div>

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.15em] text-white/95 ring-1 ring-white/25 backdrop-blur-sm">
                  AUTOBAZAR • OFFICIAL PARTNERS
                </span>
                <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
                  Explore Vehicle Brands
                </h1>
                <p className="mt-3 text-xs sm:text-sm md:text-base text-white/80 max-w-xl leading-relaxed">
                  Filter by dynamic portfolio categories, search profiles instantly, and connect directly with authorized digital catalogs across India.
                </p>
              </div>

              {/* Dynamic Stats Pill Layout Stacked inside Banner */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 bg-white/10 border border-white/10 rounded-2xl p-4 min-w-[280px] sm:min-w-[380px] divide-x divide-white/10 backdrop-blur-md shadow-lg">
                <div className="text-center">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/70">Portfolios</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold text-white">{categories.length - 1}</p>
                </div>
                <div className="text-center pl-2">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/70">Partners</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold text-white">{brandsWithLogos.length}</p>
                </div>       
                <div className="text-center pl-2">
                  <p className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/70">Matches</p>
                  <p className="mt-0.5 text-base sm:text-2xl font-display font-extrabold text-primary-red">{filteredBrands.length}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search Input and Interactive Filter Controls */}
        <section className="mb-6 md:mb-8 sticky sticky-below-header z-30 -mx-4 px-4 py-3 bg-gray-50/95 backdrop-blur border-b border-gray-200/80 md:static md:border md:bg-white md:rounded-2xl md:p-4 md:shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="flex-1 relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search premium manufacturer or category portfolio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs md:text-sm font-semibold text-primary-blue placeholder:text-gray-400 bg-white md:bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-blue/5 focus:border-primary-blue transition-all"
              />
            </div>

            {/* Premium Category Navigation Pills */}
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
                          ? 'bg-primary-blue text-white border-primary-blue shadow-md shadow-primary-blue/10 scale-[1.02]'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Grid Configuration - Perfect Mobile 2-Column Aspect Ratios */}
        <section className="mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5">
            {filteredBrands.map((brand, index) => {
              const categoryMap = {
                'Bike': 'Bike',
                'Car': 'Car',
                'Tractor': 'Tractor',
                'EV': 'EV'
              }
              const vehicleType = categoryMap[brand.category] || 'Car'
              
              return (
                <Link
                  key={index}
                  to={`/stores?type=${vehicleType}&brand=${encodeURIComponent(brand.name)}`}
                  className="group bg-white rounded-xl md:rounded-2xl border border-gray-200/80 shadow-sm p-4 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:border-primary-blue/20 hover:-translate-y-1"
                >
                  {/* Category Pill Tag */}
                  <span className="self-start text-[9px] font-extrabold uppercase tracking-wider text-gray-500 bg-gray-50 border border-gray-100 rounded-md px-2 py-0.5 mb-3 sm:mb-4">
                    {brand.category}
                  </span>

                  {/* Refined Circular Logo Frame Area */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border border-gray-100/90 p-3.5 shadow-inner flex items-center justify-center transition-all group-hover:border-primary-blue/20 group-hover:shadow-md">
                    <SafeImage
                      src={brand.logo}
                      alt={brand.name}
                      fallbackSrc={LOGO_IMAGE_FALLBACK}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Descriptions Context */}
                  <div className="mt-4 w-full min-w-0 flex-1">
                    <h3 className="text-sm md:text-base font-display font-extrabold text-primary-blue group-hover:text-primary-red transition-colors truncate">
                      {brand.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] font-bold text-primary-red bg-primary-light/50 border border-primary-red/10 rounded-full inline-block px-3 py-0.5 mt-1.5">
                      {brand.vehicles} Available
                    </p>
                  </div>

                  {/* Link Nav Action Layout */}
                  <div className="w-full mt-5 pt-3 border-t border-gray-100 text-[10px] md:text-xs font-bold text-gray-400 group-hover:text-primary-blue transition-colors flex items-center justify-center gap-1">
                    <span>Browse Catalog</span>
                    <span className="transform transition-transform group-hover:translate-x-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Empty Matching Fallback Block */}
          {filteredBrands.length === 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-10 text-center max-w-md mx-auto my-12">
              <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-base font-bold text-primary-blue">No manufacturing matches</p>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                We couldn't locate brands matching your parameters. Refine your query or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="mt-5 px-5 py-2.5 bg-primary-blue text-white rounded-xl font-bold text-xs hover:bg-primary-blue-end transition-colors shadow-sm"
              >
                Reset Filter Parameters
              </button>
            </div>
          )}
        </section>

        {/* Dynamic Sliders Section Wrapper */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <BrandSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Brands
