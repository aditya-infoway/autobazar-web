import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams, Navigate } from 'react-router-dom'
import {
  FaSearch,
  FaMapMarkerAlt,
  FaPhone,
  FaStar,
  FaClock,
  FaChevronRight,
  FaStore,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaBolt,
  FaCheckCircle,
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

// Light navy blue used on this page (change this one value to re-color the page)
const NAVY = '#2A4D7A'
const NAVY_TINT = '#EAF0F8'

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

  // The redirect comes after all the hooks above (hooks must always run in the same order)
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
    <div className="min-h-screen bg-[#F4F7FB]">
      <Header />

      <main className="container mx-auto px-2 sm:px-4 py-4 md:py-10 max-w-7xl">

        {/* Hero banner */}
        <section
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-md mx-1 sm:mx-0"
          style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #3B6397 100%)` }}
        >
          <div className="absolute inset-0">
            <SafeImage
              src="https://images.unsplash.com/photo-1562141961-4e4926599e14?auto=format&fit=crop&w=2200&q=85"
              alt="Showrooms"
              fallbackSrc={LOGO_IMAGE_FALLBACK}
              className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
            />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />

          <div className="relative px-4 py-6 sm:px-8 sm:py-10 md:px-10">
            <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
              <div className="shrink-0 rounded-xl sm:rounded-2xl bg-white p-3 sm:p-4 shadow-lg w-fit">
                <SafeImage
                  src={brandLogo}
                  alt={brand}
                  fallbackSrc={LOGO_IMAGE_FALLBACK}
                  className="h-12 w-20 sm:h-20 sm:w-28 object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-wider text-white ring-1 ring-white/30">
                  <CategoryIcon className="text-xs" />
                  {vehicleType.toUpperCase()} • AUTHORIZED DEALER
                </div>
                <h1 className="mt-2 sm:mt-3 text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
                  {brand} Showrooms &amp; Stores
                </h1>
                <p className="mt-1.5 text-xs sm:text-base text-white/85 max-w-2xl hidden sm:block">
                  Select your city, pick a nearby {vehicleType === 'Tractor' ? 'dealer' : 'showroom'}, and browse available {vehicleType.toLowerCase()} models.
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 max-w-md">
                  <StatPill label="Stores" value={allStores.length} />
                  <StatPill label="Cities" value={citiesWithCounts.length} />
                  <StatPill label="Showing" value={filteredStores.length} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and city filter */}
        <section className="mt-4 sm:mt-8 mx-1 sm:mx-0">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-3 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search showroom..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-[#2A4D7A]/10 focus:border-[#2A4D7A]"
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 sm:inline">
                  Your city
                </span>
                <LocationSelector compact />
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Filter by city
              </p>
              <div className="-mx-1 px-1">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                  <CityPill
                    label="All Cities"
                    count={allStores.length}
                    active={selectedCity === 'All'}
                    onClick={() => handleCitySelect('All')}
                  />
                  {citiesWithCounts.map(({ city, count }) => (
                    <CityPill
                      key={city}
                      label={city}
                      count={count}
                      active={selectedCity === city}
                      onClick={() => handleCitySelect(city)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store cards */}
        <section className="mt-4 sm:mt-8 mx-1 sm:mx-0">
          {filteredStores.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-6">
              {filteredStores.map((store) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  vehicleType={vehicleType}
                  brand={brand}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-14 text-center">
              <div
                className="mx-auto w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: NAVY_TINT }}
              >
                <FaStore className="text-xl sm:text-2xl" style={{ color: NAVY }} />
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-700">
                No showrooms found
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {selectedCity !== 'All'
                  ? `No ${brand} showrooms in ${selectedCity}. Try another city or clear your search.`
                  : 'Try adjusting your search or pick a different city.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleCitySelect('All')
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:brightness-90 transition"
                style={{ backgroundColor: NAVY }}
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        <div className="mt-6 sm:mt-10 text-center">
          <Link
            to="/brands"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold hover:text-primary-red transition-colors"
            style={{ color: NAVY }}
          >
            <FaArrowLeft className="text-[10px] sm:text-xs" /> Back to all brands
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default BrandStores

function StatPill({ label, value }) {
  return (
    <div className="rounded-xl sm:rounded-2xl bg-white px-2 py-1.5 sm:px-4 sm:py-3 text-center sm:text-left shadow-sm">
      <p className="text-[9px] sm:text-[11px] font-bold tracking-wider uppercase text-slate-500 truncate">{label}</p>
      <p className="mt-0.5 text-sm sm:text-lg font-extrabold" style={{ color: NAVY }}>{value}</p>
    </div>
  )
}

function CityPill({ label, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border transition ${
        active
          ? 'text-white border-transparent shadow-sm'
          : 'bg-white text-slate-700 border-slate-200 hover:bg-[#EAF0F8] hover:border-[#2A4D7A]/40'
      }`}
      style={active ? { backgroundColor: NAVY } : undefined}
    >
      <span className="truncate max-w-[100px] sm:max-w-none">{label}</span>
      <span
        className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
          active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
        }`}
      >
        {count}
      </span>
    </button>
  )
}

function StoreCard({ store, vehicleType, brand }) {
  const productsUrl = `/vehicles?type=${encodeURIComponent(vehicleType)}&brand=${encodeURIComponent(brand)}&store=${encodeURIComponent(store.id)}&city=${encodeURIComponent(store.city)}`

  return (
    <Link
      to={productsUrl}
      className="group flex flex-col rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#2A4D7A]/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2A4D7A]/15"
    >
      {/* Showroom picture with the city and name on it */}
      <div className="relative h-28 sm:h-44 overflow-hidden">
        <SafeImage
          src={store.image}
          alt={store.name}
          fallbackSrc={LOGO_IMAGE_FALLBACK}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 flex flex-wrap gap-1 sm:gap-2">
          {store.featured && (
            <span className="inline-flex items-center rounded-full bg-primary-red px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Featured
            </span>
          )}
          <span className="inline-flex items-center gap-0.5 sm:gap-1 rounded-full bg-white/95 px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-700">
            <FaCheckCircle className="text-[8px] sm:text-[9px]" style={{ color: NAVY }} />
            <span className="hidden sm:inline">Authorized</span>
          </span>
        </div>
        <div className="absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-3 sm:left-3 sm:right-3">
          <p className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-white/85">
            {store.city}
          </p>
          <h3 className="text-xs sm:text-lg font-extrabold text-white truncate">
            {store.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-2.5 sm:p-5">
        <div className="flex items-center justify-between gap-1 mb-2">
          <div className="flex items-center gap-1">
            <FaStar className="text-amber-400 text-xs sm:text-sm" />
            <span className="text-xs sm:text-sm font-extrabold text-slate-900">{store.rating}</span>
          </div>
          <span
            className="text-[10px] sm:text-xs font-bold truncate rounded-full px-2 py-0.5"
            style={{ color: NAVY, backgroundColor: NAVY_TINT }}
          >
            {store.vehicleCount} models
          </span>
        </div>

        <div className="space-y-1.5 text-[11px] sm:text-sm text-slate-600 mb-2 sm:mb-0">
          <p className="flex items-start gap-1 sm:gap-2">
            <FaMapMarkerAlt className="shrink-0 mt-0.5 text-xs sm:text-sm" style={{ color: NAVY }} />
            <span className="line-clamp-2 leading-tight sm:leading-normal">{store.address}</span>
          </p>
          <p className="flex items-center gap-1 sm:gap-2">
            <FaPhone className="shrink-0 text-xs sm:text-sm" style={{ color: NAVY }} />
            <span className="truncate">{store.phone}</span>
          </p>
          <p className="flex items-start sm:items-center gap-1 sm:gap-2">
            <FaClock className="shrink-0 text-xs sm:text-sm mt-0.5 sm:mt-0" style={{ color: NAVY }} />
            <span className="truncate">{store.hours}</span>
          </p>
        </div>

        <div className="mt-2 hidden sm:flex flex-wrap gap-1.5">
          {store.services.slice(0, 3).map((service) => (
            <span
              key={service}
              className="rounded-full px-2.5 py-1 text-[10px] font-bold"
              style={{ color: NAVY, backgroundColor: NAVY_TINT }}
            >
              {service}
            </span>
          ))}
        </div>

        {/* Button */}
        <div className="mt-auto pt-2.5 sm:pt-4">
          <span
            className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold text-white transition-all group-hover:brightness-90"
            style={{ backgroundColor: NAVY }}
          >
            View Products
            <FaChevronRight className="text-[8px] sm:text-[10px] transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  )
}