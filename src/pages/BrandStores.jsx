import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams, Navigate } from 'react-router-dom'
import {
  FaSearch,
  FaMapMarkerAlt,
  FaPhone,
  FaStar,
  FaClock,
  FaArrowRight,
  FaStore,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaBolt,
  FaShieldAlt,
  FaArrowLeft,
} from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SafeImage from '../components/ui/SafeImage'
import LocationSelector from '../components/location/LocationSelector'
import { useCity } from '../context/CityContext'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import {
  getStoresForBrand,
  getCitiesWithStores,
  getBrandLogo,
  VALID_CATEGORIES,
} from '../data/storeData'

const DARK_NAVY = '#071430'
const DARK_NAVY_DEEP = '#040B1C'
const SOFT_ICE = '#EEF3FA'

const CATEGORY_ICONS = {
  Bike: FaMotorcycle,
  Car: FaCarSide,
  Tractor: FaTractor,
  EV: FaBolt,
}

const BrandStores = () => {
  const [searchParams] = useSearchParams()
  const { cityId, setCity, cities } = useCity()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState('All')

  const vehicleType = searchParams.get('type') || 'Car'
  const brand = searchParams.get('brand') || ''
  const isValidRequest = VALID_CATEGORIES.includes(vehicleType) && Boolean(brand)

  const allStores = useMemo(
    () => (isValidRequest ? getStoresForBrand(brand, vehicleType) : []),
    [brand, vehicleType, isValidRequest]
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [brand, vehicleType])

  useEffect(() => {
    const hasStoresInCity = allStores.some((s) => s.city === cityId)
    setSelectedCity(hasStoresInCity ? cityId : 'All')
  }, [cityId, allStores])

  const citiesWithCounts = useMemo(
    () => getCitiesWithStores(allStores),
    [allStores]
  )

  const filteredStores = useMemo(() => {
    return allStores.filter((store) => {
      const matchesCity = selectedCity === 'All' || store.city === selectedCity
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        store.name.toLowerCase().includes(q) ||
        store.area.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q)
      return matchesCity && matchesSearch
    })
  }, [allStores, selectedCity, searchQuery])

  if (!isValidRequest) {
    return <Navigate to="/brands" replace />
  }

  const CategoryIcon = CATEGORY_ICONS[vehicleType] || FaStore
  const brandLogo = getBrandLogo(brand)

  const handleCitySelect = (city) => {
    setSelectedCity(city)
    if (city !== 'All' && cities.some((c) => c.id === city)) {
      setCity(city)
    }
  }

  return (
    <div className="min-h-screen bg-[#F2F5F9] text-slate-900">
      <Header />

      <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 max-w-7xl">
        {/* Banner matching reference layout in dark navy blue */}
        <section
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-md"
          style={{
            background: `linear-gradient(120deg, ${DARK_NAVY_DEEP} 0%, ${DARK_NAVY} 58%, #0E2756 100%)`,
          }}
        >
          <div className="absolute inset-0">
            {/* <SafeImage
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80"
              alt={`${brand} Showrooms`}
              // fallbackSrc={LOGO_IMAGE_FALLBACK}
              className="h-full w-full object-cover opacity-35"
            /> */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, rgba(4, 11, 28, 0.94) 0%, rgba(7, 20, 48, 0.84) 55%, rgba(7, 20, 48, 0.45) 100%)`,
              }}
            />
          </div>

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-md bg-[#0B1D3F]/90 border border-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-100">
                  <CategoryIcon className="text-xs text-blue-300" />
                  <span>Autobazar • {vehicleType} Official Partners</span>
                </div>

                <h1 className="mt-3 text-2xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight text-white font-display leading-tight">
                  {brand} Showrooms
                </h1>

                <p className="mt-2.5 text-xs sm:text-sm md:text-[15px] text-slate-200/90 leading-relaxed max-w-xl">
                  Filter by city, search nearby {brand} {vehicleType.toLowerCase()} outlets instantly, and connect directly with authorized showrooms across India.
                </p>
              </div>

              {/* Right white stats box */}
              <div className="self-start lg:self-center shrink-0 rounded-2xl bg-white px-5 py-4 sm:px-7 sm:py-5 shadow-lg border border-slate-100">
                <div className="grid grid-cols-3 gap-4 sm:gap-7 text-center divide-x divide-slate-200">
                  <div className="pr-2 sm:pr-4">
                    <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Stores
                    </span>
                    <span
                      className="mt-1 block text-lg sm:text-2xl font-extrabold"
                      style={{ color: DARK_NAVY }}
                    >
                      {allStores.length}
                    </span>
                  </div>

                  <div className="px-2 sm:px-5">
                    <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Cities
                    </span>
                    <span className="mt-1 block text-lg sm:text-2xl font-extrabold text-slate-900">
                      {citiesWithCounts.length}
                    </span>
                  </div>

                  <div className="pl-2 sm:pl-5">
                    <span className="block text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Showing
                    </span>
                    <span className="mt-1 block text-lg sm:text-2xl font-extrabold text-primary-red">
                      {filteredStores.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Toolbar */}
        <div className="mt-5 sm:mt-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs p-3.5 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs sm:text-sm" />
              <input
                type="text"
                placeholder={`Search ${brand} showroom, locality or street...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#071430]"
              />
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-1 lg:pt-0 border-t lg:border-t-0 border-slate-100">
              <span className="text-xs font-bold text-slate-500">Current City</span>
              <LocationSelector compact />
            </div>
          </div>

          {/* City Selector Tabs */}
          <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              type="button"
              onClick={() => handleCitySelect('All')}
              className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                selectedCity === 'All'
                  ? 'text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
              style={selectedCity === 'All' ? { backgroundColor: DARK_NAVY } : undefined}
            >
              <span>All Cities</span>
              <span className="rounded bg-black/15 px-1.5 py-0.5 text-[10px]">
                {allStores.length}
              </span>
            </button>

            {citiesWithCounts.map(({ city, count }) => {
              const active = selectedCity === city
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleCitySelect(city)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                  }`}
                  style={active ? { backgroundColor: DARK_NAVY } : undefined}
                >
                  <span>{city}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Showroom Cards Grid */}
        <section className="mt-6">
          {filteredStores.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredStores.map((store) => (
                <NewStoreCard
                  key={store.id}
                  store={store}
                  vehicleType={vehicleType}
                  brand={brand}
                  // brandLogo={brandLogo}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
              <div
                className="mx-auto h-14 w-14 rounded-2xl flex items-center justify-center mb-3"
                style={{ backgroundColor: SOFT_ICE }}
              >
                <FaStore className="text-xl" style={{ color: DARK_NAVY }} />
              </div>
              <h2 className="text-base font-extrabold text-slate-900">
                No matching showroom found
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {selectedCity !== 'All'
                  ? `No ${brand} showroom found in ${selectedCity}. Try another city or reset filters.`
                  : 'Try changing the search keyword or clearing the city filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCitySelect('All')
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-95"
                style={{ backgroundColor: DARK_NAVY }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Bottom Back Link */}
        <div className="mt-8">
          <Link
            to="/brands"
            className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-[#071430] hover:text-[#071430] transition"
          >
            <FaArrowLeft className="text-[11px]" />
            <span>Back to Brands</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default BrandStores

function NewStoreCard({ store, vehicleType, brand }) {
  const productsUrl = `/vehicles?type=${encodeURIComponent(
    vehicleType
  )}&brand=${encodeURIComponent(brand)}&store=${encodeURIComponent(
    store.id
  )}&city=${encodeURIComponent(store.city)}`

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#071430]/40">
      {/* Top Header Strip inside Card: City + Name + Rating (chhoti logo image removed) */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-100">
        <div className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {store.city}
          </span>
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
            {store.name}
          </h2>
        </div>

        <div className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200/80 px-2 py-1">
          <FaStar className="text-amber-400 text-xs" />
          <span className="text-xs font-extrabold text-slate-800">{store.rating}</span>
        </div>
      </div>

      {/* Showroom Photo */}
      <div className="relative h-40 bg-slate-100 overflow-hidden">
        <SafeImage
          src={store.image}
          alt={store.name}
          fallbackSrc={LOGO_IMAGE_FALLBACK}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {store.featured && (
            <span
              className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
              style={{ backgroundColor: DARK_NAVY }}
            >
              Featured
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold text-slate-800 shadow-2xs">
            <FaShieldAlt className="text-[10px]" style={{ color: DARK_NAVY }} />
            Verified
          </span>
        </div>

        <div className="absolute bottom-2.5 right-2.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white">
          {store.vehicleCount} Models
        </div>
      </div>

      {/* Store Info & CTA */}
      <div className="flex flex-1 flex-col p-4">
        <div className="space-y-2 text-xs text-slate-600">
          <p className="flex items-start gap-2">
            <FaMapMarkerAlt className="mt-0.5 shrink-0 text-xs" style={{ color: DARK_NAVY }} />
            <span className="line-clamp-2 leading-relaxed">{store.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <FaPhone className="shrink-0 text-xs" style={{ color: DARK_NAVY }} />
            <span className="truncate font-medium text-slate-700">{store.phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <FaClock className="shrink-0 text-xs" style={{ color: DARK_NAVY }} />
            <span className="truncate">{store.hours}</span>
          </p>
        </div>

        {Array.isArray(store.services) && store.services.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {store.services.slice(0, 3).map((service) => (
              <span
                key={service}
                className="rounded-md px-2 py-0.5 text-[10px] font-bold"
                style={{ backgroundColor: SOFT_ICE, color: DARK_NAVY }}
              >
                {service}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4">
          <Link
            to={productsUrl}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white transition hover:opacity-95"
            style={{ backgroundColor: DARK_NAVY }}
          >
            <span>View Vehicles</span>
            <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
  
