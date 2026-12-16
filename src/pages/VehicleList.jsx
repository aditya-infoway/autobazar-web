import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  FaChevronDown,
  FaStar,
  FaFilter,
  FaBalanceScale,
  FaGasPump,
  FaCogs,
  FaUserFriends,
  FaTachometerAlt,
  FaTimes,
  FaHeart,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import LocationSelector from '../components/location/LocationSelector'
import { useCity } from '../context/CityContext'
import { adjustPriceDisplayForCity, isVehicleAvailableInCity } from '../data/cityConfig'
import { useCompareList } from '../hooks/useCompareList'
import { useWishlist } from '../hooks/useWishlist'
import SafeImage from '../components/ui/SafeImage'
import StoreDetailHeader from '../components/StoreDetailHeader'
import { getStoreById } from '../data/storeData'

const DARK_NAVY = '#071430'
const DARK_NAVY_DEEP = '#040B1C'
const DARK_NAVY_ACCENT = '#102A5C'
const SOFT_ICE = '#EEF3FA'

const BRAND_LOGOS = {
  Bike: {
    Hero: '/img/hero.avif',
    Honda: '/img/honda.avif',
    Bajaj: '/img/bajaj.jpg',
    TVS: '/img/TVS.png',
    Yamaha: '/img/yamaha.avif',
    'Royal Enfield': '/img/royal-enfield.avif',
    Suzuki: '/img/szuki.webp',
    KTM: '/img/ktm.jpg',
  },
  Car: {
    Maruti: '/img/maruti.avif',
    Hyundai: '/img/hyundai.avif',
    Tata: '/img/tata.avif',
    Mahindra: '/img/mahindra.webp',
    Toyota: '/img/toyota.avif',
    Honda: '/img/honda.png',
    Kia: '/img/kia.jpg',
    MG: '/img/mg.png',
  },
  Tractor: {
    Mahindra: '/img/mahindratractor.jpg',
    'John Deere': '/img/jd.png',
    Sonalika: '/img/images.png',
  },
}

const getBrandLogo = (type, name) => (BRAND_LOGOS[type] || BRAND_LOGOS.Tractor)[name]

const LOGO_GUESS_EXTS = ['webp', 'avif', 'png', 'jpg', 'jpeg']

function BrandLogo({ logo, name }) {
  const candidates = logo
    ? [logo]
    : LOGO_GUESS_EXTS.map((ext) => `/img/${name.toLowerCase().replace(/\s+/g, '-')}.${ext}`)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [logo, name])

  if (index >= candidates.length) {
    return (
      <span className="text-sm font-extrabold" style={{ color: DARK_NAVY }}>
        {name.charAt(0)}
      </span>
    )
  }

  return (
    <img
      src={candidates[index]}
      alt={name}
      loading="lazy"
      className="h-full w-full object-contain"
      onError={() => setIndex((i) => i + 1)}
    />
  )
}

const brandNavBtn =
  'grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/25 sm:h-10 sm:w-10'

const chipOn = 'text-white border-transparent shadow-2xs'
const chipOff = 'bg-white text-slate-600 border-slate-200 hover:border-[#071430]/40'

const VehicleList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('popularity')
  const [currentPage, setCurrentPage] = useState(1)

  const vehicleType = searchParams.get('type') || 'Car'
  const brand = searchParams.get('brand') || ''
  const storeId = searchParams.get('store') || ''
  const model = searchParams.get('model') || ''
  const budget = searchParams.get('budget') || ''

  const [selectedBudget, setSelectedBudget] = useState(budget)
  const [selectedBodyType, setSelectedBodyType] = useState(vehicleType === 'Car' ? 'SUV' : '')
  const [selectedFuelType, setSelectedFuelType] = useState('')
  const [selectedTransmission, setSelectedTransmission] = useState('')
  const [selectedFeatures, setSelectedFeatures] = useState([])
  const [selectedBrand, setSelectedBrand] = useState(brand)
  const [selectedMileage, setSelectedMileage] = useState('')
  const [selectedSeating, setSelectedSeating] = useState('')

  const { cityId, priceMultiplier } = useCity()
  const { add, canAdd, isInCompare, resolveKeyByName } = useCompareList()
  const { toggle: toggleWishlist, isInWishlist } = useWishlist()

  const selectedStore = useMemo(() => getStoreById(storeId), [storeId])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (budget) setSelectedBudget(budget)
    if (brand) setSelectedBrand(brand)
  }, [budget, brand])

  const vehicleData = {
    Car: [
      {
        id: 1,
        name: 'Hyundai Venue',
        brand: 'Hyundai',
        price: '₹7.94 - 13.48 Lakh',
        rating: 4.4,
        image: '/img/hyundaivenue.avif',
        mileage: '18.2 kmpl',
        engine: '1.2L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 2,
        name: 'Tata Punch',
        brand: 'Tata',
        price: '₹6.13 - 10.20 Lakh',
        rating: 4.3,
        image: '/img/TATAPUNCHH.jpg',
        mileage: '18.97 kmpl',
        engine: '1.2L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 3,
        name: 'Mahindra Thar',
        brand: 'Mahindra',
        price: '₹11.25 - 17.60 Lakh',
        rating: 4.6,
        image: '/img/MAHINDRATHARR.jpg',
        mileage: '15.2 kmpl',
        engine: '2.0L Diesel',
        transmission: 'Manual',
        seating: '4 Seater',
        fuelType: 'Diesel',
      },
      {
        id: 4,
        name: 'Maruti Suzuki Fronx',
        brand: 'Maruti',
        price: '₹7.51 - 13.04 Lakh',
        rating: 4.5,
        image: '/img/MARUTISUKIFRONX.jpg',
        mileage: '21.5 kmpl',
        engine: '1.0L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 5,
        name: 'Tata Nexon',
        brand: 'Tata',
        price: '₹8.15 - 15.80 Lakh',
        rating: 4.4,
        image: '/img/tatanexon.jpg',
        mileage: '17.44 kmpl',
        engine: '1.2L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 6,
        name: 'Mahindra Bolero',
        brand: 'Mahindra',
        price: '₹9.98 - 10.91 Lakh',
        rating: 4.2,
        image: '/img/MAHINDRABOLERO.jpg',
        mileage: '16.5 kmpl',
        engine: '1.5L Diesel',
        transmission: 'Manual',
        seating: '7 Seater',
        fuelType: 'Diesel',
      },
      {
        id: 7,
        name: 'Maruti Suzuki Brezza',
        brand: 'Maruti',
        price: '₹8.34 - 14.14 Lakh',
        rating: 4.5,
        image: '/img/brezza.webp',
        mileage: '20.15 kmpl',
        engine: '1.5L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 8,
        name: 'Kia Sonet',
        brand: 'Kia',
        price: '₹7.99 - 15.69 Lakh',
        rating: 4.4,
        image: '/img/KIASONETT.jpg',
        mileage: '18.4 kmpl',
        engine: '1.2L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 9,
        name: 'Hyundai Exter',
        brand: 'Hyundai',
        price: '₹6.13 - 10.28 Lakh',
        rating: 4.3,
        image: '/img/HYUNDAIEXTERR.jpg',
        mileage: '19.2 kmpl',
        engine: '1.2L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 10,
        name: 'Nissan Magnite',
        brand: 'Nissan',
        price: '₹6.00 - 11.27 Lakh',
        rating: 4.2,
        image: '/img/nissanmagnite.avif',
        mileage: '20.35 kmpl',
        engine: '1.0L Petrol',
        transmission: 'Manual',
        seating: '5 Seater',
        fuelType: 'Petrol',
      },
    ],
    Bike: [
      {
        id: 1,
        name: 'Hero Xtreme 125R',
        brand: 'Hero',
        price: '₹1,00,000 - 1,05,000',
        rating: 4.3,
        image: '/img/heroxtream.avif',
        mileage: '66 kmpl',
        engine: '124.7cc',
        transmission: '5-speed Manual',
        seating: '2 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 2,
        name: 'Honda Shine',
        brand: 'Honda',
        price: '₹85,000 - 95,000',
        rating: 4.5,
        image: '/img/hondashine.avif',
        mileage: '65 kmpl',
        engine: '124cc',
        transmission: '5-speed Manual',
        seating: '2 Seater',
        fuelType: 'Petrol',
      },
      {
        id: 3,
        name: 'Bajaj Pulsar',
        brand: 'Bajaj',
        price: '₹1,20,000 - 1,40,000',
        rating: 4.4,
        image: '/img/pulser.avif',
        mileage: '50 kmpl',
        engine: '150cc',
        transmission: '5-speed Manual',
        seating: '2 Seater',
        fuelType: 'Petrol',
      },
    ],
    Tractor: [
      {
        id: 1,
        name: 'Mahindra 575 DI',
        brand: 'Mahindra',
        price: '₹8.50 - 9.50 Lakh',
        rating: 4.5,
        image: '/img/mahindratractor.webp',
        mileage: 'N/A',
        engine: '45 HP',
        transmission: 'Manual',
        seating: '1 Seater',
        fuelType: 'Diesel',
      },
    ],
    EV: [
      {
        id: 1,
        name: 'Tata Nexon EV',
        brand: 'Tata',
        price: '₹14.49 - 19.99 Lakh',
        rating: 4.4,
        image: '/img/tatanexonev.avif',
        mileage: '312 km/charge',
        engine: 'Electric',
        transmission: 'Automatic',
        seating: '5 Seater',
        fuelType: 'Electric',
      },
    ],
  }

  const vehicles = vehicleData[vehicleType] || vehicleData.Car

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (selectedBrand && vehicle.brand !== selectedBrand) return false
    if (model && !vehicle.name.toLowerCase().includes(model.toLowerCase())) return false
    if (selectedFuelType && vehicle.fuelType !== selectedFuelType) return false
    if (selectedTransmission && vehicle.transmission !== selectedTransmission) return false
    if (selectedSeating && vehicle.seating !== selectedSeating) return false
    return true
  })

  const cityFilteredVehicles = filteredVehicles.filter((vehicle) =>
    isVehicleAvailableInCity(vehicle.name, cityId)
  )

  const sortedVehicles = [...cityFilteredVehicles].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return (
          parseFloat(a.price.split(' ')[0].replace(/[₹,]/g, '')) -
          parseFloat(b.price.split(' ')[0].replace(/[₹,]/g, ''))
        )
      case 'price-high':
        return (
          parseFloat(b.price.split(' ')[0].replace(/[₹,]/g, '')) -
          parseFloat(a.price.split(' ')[0].replace(/[₹,]/g, ''))
        )
      case 'rating':
        return b.rating - a.rating
      default:
        return 0
    }
  })

  const bodyTypes =
    vehicleType === 'Car'
      ? ['SUV', 'Hatchback', 'Sedan', 'MUV', 'Coupe', 'Convertible']
      : vehicleType === 'Bike'
        ? ['Sports', 'Cruiser', 'Commuter', 'Adventure']
        : []

  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid']
  const transmissions = ['Manual', 'Automatic']
  const seatingOptions = ['2 Seater', '4 Seater', '5 Seater', '6 Seater', '7 Seater', '8 Seater']
  const mileageOptions = ['Under 10 kmpl', '10-15 kmpl', '15-20 kmpl', '20-25 kmpl', 'Above 25 kmpl']
  const budgetOptions =
    vehicleType === 'Car'
      ? ['Under 5 Lakh', '5-10 Lakh', '10-15 Lakh', '15-20 Lakh', '20-30 Lakh', '30-50 Lakh', 'Above 50 Lakh']
      : vehicleType === 'Bike'
        ? ['Under ₹50K', '₹50K - ₹1 Lakh', '₹1-2 Lakh', '₹2-3 Lakh', 'Above ₹3 Lakh']
        : ['Under ₹5 Lakh', '₹5-8 Lakh', '₹8-12 Lakh', '₹12-18 Lakh', 'Above ₹18 Lakh']

  const brands =
    vehicleType === 'Car'
      ? ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG', 'Nissan', 'Skoda']
      : vehicleType === 'Bike'
        ? ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield']
        : ['Mahindra', 'John Deere', 'Sonalika']

  const brandsRef = useRef(null)
  const brandTouchStartX = useRef(null)
  const [brandIndex, setBrandIndex] = useState(0)
  const [brandStep, setBrandStep] = useState(0)
  const [brandVisible, setBrandVisible] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const maxBrandIndex = Math.max(0, brands.length - brandVisible)

  useEffect(() => {
    setBrandIndex(0)
  }, [vehicleType])

  const moveBrandSlider = useCallback(
    (direction) => {
      setBrandIndex((prev) => {
        const next = prev + direction
        if (next > maxBrandIndex) return 0
        if (next < 0) return maxBrandIndex
        return next
      })
    },
    [maxBrandIndex]
  )

  const handleBrandTouchStart = (event) => {
    brandTouchStartX.current = event.touches[0].clientX
    setIsPaused(true)
  }

  const handleBrandTouchEnd = (event) => {
    if (brandTouchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - brandTouchStartX.current
    brandTouchStartX.current = null
    setIsPaused(false)
    if (Math.abs(distance) < 48) return
    moveBrandSlider(distance < 0 ? 1 : -1)
  }

  const updateBrandMetrics = useCallback(() => {
    const viewport = brandsRef.current
    if (!viewport) return
    const row = viewport.querySelector('[data-brand-row]')
    const card = viewport.querySelector('[data-brand-card]')
    if (!row || !card) return
    const gap = parseFloat(window.getComputedStyle(row).columnGap) || 0
    const step = Math.round(card.getBoundingClientRect().width + gap)
    if (!step) return
    setBrandStep(step)
    setBrandVisible(Math.max(1, Math.floor((viewport.clientWidth + gap) / step)))
  }, [])

  useEffect(() => {
    updateBrandMetrics()
    window.addEventListener('resize', updateBrandMetrics)
    return () => window.removeEventListener('resize', updateBrandMetrics)
  }, [updateBrandMetrics, vehicleType, brands.length])

  useEffect(() => {
    if (isPaused || brands.length <= brandVisible) return
    const id = window.setInterval(() => moveBrandSlider(1), 3200)
    return () => window.clearInterval(id)
  }, [isPaused, brands.length, brandVisible, moveBrandSlider])

  const features = [
    'Sunroof',
    'Cruise Control',
    'Ventilated Seats',
    'Wireless Charger',
    '360 Degree Camera',
    'ADAS',
    'Airbags',
    'ABS',
    'Power Steering',
    'Power Windows',
    'Touchscreen Display',
    'Alloy Wheels',
    'Fog Lights',
    'Rear Parking Sensors',
  ]

  const toggleFeature = (feature) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    )
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (selectedBudget) params.set('budget', selectedBudget)
    else params.delete('budget')
    if (selectedBrand) params.set('brand', selectedBrand)
    else params.delete('brand')
    setSearchParams(params, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBudget, selectedBrand, setSearchParams])

  const getCategoryTitle = () => {
    if (vehicleType === 'Car') return 'SUV Cars'
    if (vehicleType === 'Bike') return 'Bikes'
    if (vehicleType === 'Tractor') return 'Tractors'
    if (vehicleType === 'EV') return 'EVs'
    return 'Vehicles'
  }

  const clearAllFilters = () => {
    setSelectedBudget('')
    setSelectedBrand('')
    setSelectedFuelType('')
    setSelectedTransmission('')
    setSelectedFeatures([])
    setSelectedMileage('')
    setSelectedSeating('')
    setSelectedBodyType('')
  }

  const activeFilterCount = [
    selectedBudget,
    selectedBrand,
    selectedFuelType,
    selectedTransmission,
    selectedMileage,
    selectedSeating,
    ...selectedFeatures,
  ].filter(Boolean).length

  const activeChips = [
    selectedBrand && { label: selectedBrand, clear: () => setSelectedBrand('') },
    selectedBudget && { label: selectedBudget, clear: () => setSelectedBudget('') },
    selectedBodyType && { label: selectedBodyType, clear: () => setSelectedBodyType('') },
    selectedFuelType && { label: selectedFuelType, clear: () => setSelectedFuelType('') },
    selectedTransmission && { label: selectedTransmission, clear: () => setSelectedTransmission('') },
    selectedSeating && { label: selectedSeating, clear: () => setSelectedSeating('') },
    selectedMileage && { label: selectedMileage, clear: () => setSelectedMileage('') },
    ...selectedFeatures.map((feat) => ({
      label: feat,
      clear: () => toggleFeature(feat),
    })),
  ].filter(Boolean)

  const groupTitle = 'text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2'

  return (
    <div className="min-h-screen bg-[#F2F5F9] text-slate-900">
      <Header />

      <main className="container mx-auto px-4 md:px-6 py-5 md:py-8 max-w-[1400px]">
        {/* Location Bar */}
        <div className="sticky sticky-below-header z-30 -mx-4 px-4 md:px-0 mb-5 bg-[#F2F5F9]/95 backdrop-blur border-b border-slate-200 md:static md:border-0 md:bg-transparent md:mx-0">
          <LocationSelector />
        </div>

        {/* Dark Navy Banner with Brand Logo Slider */}
        <section
          className="relative overflow-hidden rounded-2xl text-white px-6 py-10 sm:px-10 sm:py-14 lg:py-16 mb-6 shadow-md"
          style={{
            background: `radial-gradient(circle at 88% 18%, ${DARK_NAVY_ACCENT} 0%, ${DARK_NAVY} 52%, ${DARK_NAVY_DEEP} 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5"
          />

          <div className="relative mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-3 py-1 rounded-md bg-white/10 border border-white/15 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-blue-100">
                {selectedStore
                  ? `${selectedStore.brand} at ${selectedStore.city}`
                  : `${vehicleType} Marketplace`}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/10 text-[10px] sm:text-xs font-semibold text-blue-100">
                {sortedVehicles.length} Available
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight text-white">
              {selectedStore
                ? `Products at ${selectedStore.area}`
                : `${getCategoryTitle()} ${budget ? `Under ${budget}` : 'in India'}`}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-200/90 mt-2 max-w-2xl leading-relaxed">
              {selectedStore
                ? `Browse ${sortedVehicles.length} ${getCategoryTitle().toLowerCase()} available at this ${vehicleType === 'Tractor' ? 'dealer' : 'showroom'
                }.`
                : `Explore ${sortedVehicles.length} verified ${getCategoryTitle().toLowerCase()} with city-wise pricing, specs, and instant dealer offers.`}
            </p>
          </div>

          {/* Brand Logo Slider */}
          <div className="relative flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Previous brands"
              className={brandNavBtn}
              onClick={() => moveBrandSlider(-1)}
            >
              <FaChevronLeft className="text-xs" />
            </button>

            <div
              ref={brandsRef}
              className="relative min-w-0 flex-1 overflow-hidden py-1"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleBrandTouchStart}
              onTouchEnd={handleBrandTouchEnd}
              onTouchCancel={() => {
                brandTouchStartX.current = null
                setIsPaused(false)
              }}
              style={{ touchAction: 'pan-y' }}
            >
              <div
                data-brand-row
                className="flex gap-2.5 md:gap-3.5 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${brandIndex * (brandStep || 150)}px)` }}
              >
                {brands.map((brandName) => {
                  const isActive = selectedBrand === brandName
                  return (
                    <button
                      key={brandName}
                      type="button"
                      data-brand-card
                      onClick={() => {
                        const next = selectedBrand === brandName ? '' : brandName
                        setSelectedBrand(next)
                        const params = new URLSearchParams(window.location.search)
                        if (next) params.set('brand', next)
                        else params.delete('brand')
                        params.set('type', vehicleType)
                        setSearchParams(params, { replace: true })
                      }}
                      className={`flex-shrink-0 w-[104px] sm:w-36 rounded-xl p-2.5 text-center border transition-all duration-200 ${isActive
                        ? 'bg-white border-white shadow-lg'
                        : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                        }`}
                      style={isActive ? { color: DARK_NAVY } : undefined}
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-1.5 p-2 shadow-xs overflow-hidden">
                        <BrandLogo logo={getBrandLogo(vehicleType, brandName)} name={brandName} />
                      </div>
                      <span className="block text-[11px] sm:text-xs font-bold truncate">
                        {brandName}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              aria-label="Next brands"
              className={brandNavBtn}
              onClick={() => moveBrandSlider(1)}
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </section>

        {filteredVehicles.length > cityFilteredVehicles.length && (
          <p
            className="text-xs sm:text-sm bg-white border border-slate-200 rounded-xl px-4 py-3 mb-5 font-medium"
            style={{ color: DARK_NAVY }}
          >
            Some listings are hidden for {cityId} (availability). Change city above to see the full catalogue.
          </p>
        )}

        {selectedStore && <StoreDetailHeader store={selectedStore} />}

        {/* Mobile Filter Bar */}
        <div className="md:hidden mb-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-2xs">
          <span className="text-xs font-extrabold text-slate-900">
            {sortedVehicles.length} {getCategoryTitle()} found
          </span>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="relative flex items-center gap-1.5 px-3.5 py-2 text-white rounded-lg font-bold text-xs shadow-xs"
            style={{ backgroundColor: DARK_NAVY }}
          >
            <FaFilter className="text-[10px]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 flex items-center justify-center bg-primary-red text-white text-[9px] font-bold rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-6 relative items-start">
          {showFilters && (
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setShowFilters(false)}
            />
          )}

          {/* Left Filter Sidebar */}
          <aside
            className={`${showFilters ? 'block fixed left-0 top-0 bottom-0 z-[45]' : 'hidden'
              } md:block md:sticky md:top-24 w-full max-w-[20rem] sm:w-[22rem] md:w-72 flex-shrink-0 self-start`}
          >
            <div className="bg-white h-full md:h-auto rounded-none md:rounded-2xl shadow-xs p-4 max-h-screen md:max-h-[calc(100vh-7rem)] overflow-y-auto border border-slate-200/90">
              <div
                className="flex justify-between items-center mb-4 rounded-xl px-4 py-3 text-white"
                style={{
                  background: `linear-gradient(135deg, ${DARK_NAVY_DEEP} 0%, ${DARK_NAVY} 100%)`,
                }}
              >
                <div>
                  <h3 className="text-base font-display font-extrabold text-white">Filters</h3>
                  <p className="text-[11px] text-blue-100/85">
                    {sortedVehicles.length} {getCategoryTitle()} found
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="md:hidden text-white w-8 h-8 flex items-center justify-center rounded-full bg-white/15"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Sort */}
              <div className="mb-4">
                <h4 className={groupTitle}>Sort by</h4>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full pl-3 pr-8 py-2 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-xs font-semibold text-slate-800 focus:border-[#071430] focus:outline-none appearance-none"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating: High to Low</option>
                  </select>
                  <FaChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] pointer-events-none" />
                </div>
              </div>

              {/* Chosen filters */}
              {activeChips.length > 0 && (
                <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Chosen
                    </h4>
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-[11px] font-bold text-primary-red hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeChips.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={chip.clear}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-white text-[11px] font-bold transition hover:opacity-90"
                        style={{ backgroundColor: DARK_NAVY }}
                      >
                        <span>{chip.label}</span>
                        <FaTimes className="text-[9px]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Budget */}
              <div className="mb-5">
                <h4 className={groupTitle}>Budget</h4>
                <div className="flex flex-wrap gap-1.5">
                  {budgetOptions.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input
                        type="radio"
                        name="budget"
                        value={option}
                        checked={selectedBudget === option}
                        onChange={(e) => setSelectedBudget(e.target.value)}
                        className="sr-only"
                      />
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${selectedBudget === option ? chipOn : chipOff
                          }`}
                        style={selectedBudget === option ? { backgroundColor: DARK_NAVY } : undefined}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Body Type */}
              {bodyTypes.length > 0 && (
                <div className="mb-5">
                  <h4 className={groupTitle}>Body Type</h4>
                  <div className="grid grid-cols-3 gap-1.5">
                    {bodyTypes.map((type) => (
                      <label key={type} className="cursor-pointer">
                        <input
                          type="radio"
                          name="bodyType"
                          value={type}
                          checked={selectedBodyType === type}
                          onChange={(e) => setSelectedBodyType(e.target.value)}
                          className="sr-only"
                        />
                        <span
                          className={`block w-full px-1 py-1.5 rounded-md text-[11px] font-semibold text-center border transition-all ${selectedBodyType === type ? chipOn : chipOff
                            }`}
                          style={
                            selectedBodyType === type ? { backgroundColor: DARK_NAVY } : undefined
                          }
                        >
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Fuel Type */}
              <div className="mb-5">
                <h4 className={groupTitle}>Fuel Type</h4>
                <div className="flex flex-wrap gap-1.5">
                  {fuelTypes.map((type) => (
                    <label key={type} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFuelType === type}
                        onChange={(e) => setSelectedFuelType(e.target.checked ? type : '')}
                        className="sr-only"
                      />
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${selectedFuelType === type ? chipOn : chipOff
                          }`}
                        style={
                          selectedFuelType === type ? { backgroundColor: DARK_NAVY } : undefined
                        }
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transmission */}
              <div className="mb-5">
                <h4 className={groupTitle}>Transmission</h4>
                <div className="flex flex-wrap gap-1.5">
                  {transmissions.map((trans) => (
                    <label key={trans} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTransmission === trans}
                        onChange={(e) => setSelectedTransmission(e.target.checked ? trans : '')}
                        className="sr-only"
                      />
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${selectedTransmission === trans ? chipOn : chipOff
                          }`}
                        style={
                          selectedTransmission === trans ? { backgroundColor: DARK_NAVY } : undefined
                        }
                      >
                        {trans}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-5">
                <h4 className={groupTitle}>Features</h4>
                <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                  {features.map((feature) => (
                    <label key={feature} className="flex items-center gap-2 cursor-pointer py-0.5">
                      <input
                        type="checkbox"
                        checked={selectedFeatures.includes(feature)}
                        onChange={() => toggleFeature(feature)}
                        className="w-3.5 h-3.5 rounded accent-[#071430]"
                      />
                      <span className="text-xs text-slate-600">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mileage */}
              <div className="mb-5">
                <h4 className={groupTitle}>Mileage</h4>
                <div className="flex flex-wrap gap-1.5">
                  {mileageOptions.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input
                        type="radio"
                        name="mileage"
                        value={option}
                        checked={selectedMileage === option}
                        onChange={(e) => setSelectedMileage(e.target.value)}
                        className="sr-only"
                      />
                      <span
                        className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${selectedMileage === option ? chipOn : chipOff
                          }`}
                        style={selectedMileage === option ? { backgroundColor: DARK_NAVY } : undefined}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Seating */}
              <div className="mb-5">
                <h4 className={groupTitle}>Seating</h4>
                <div className="grid grid-cols-3 gap-1.5">
                  {seatingOptions.map((seating) => (
                    <label key={seating} className="cursor-pointer">
                      <input
                        type="radio"
                        name="seating"
                        value={seating}
                        checked={selectedSeating === seating}
                        onChange={(e) => setSelectedSeating(e.target.value)}
                        className="sr-only"
                      />
                      <span
                        className={`block w-full px-1 py-1.5 rounded-md text-[11px] font-semibold text-center border transition-all ${selectedSeating === seating ? chipOn : chipOff
                          }`}
                        style={
                          selectedSeating === seating ? { backgroundColor: DARK_NAVY } : undefined
                        }
                      >
                        {seating}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="mb-5">
                <h4 className={groupTitle}>Brand</h4>
                <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
                  {brands.map((brandName) => (
                    <label key={brandName} className="flex items-center gap-2 cursor-pointer py-0.5">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brandName}
                        onChange={(e) => setSelectedBrand(e.target.checked ? brandName : '')}
                        className="w-3.5 h-3.5 rounded accent-[#071430]"
                      />
                      <span className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                        <BrandLogo logo={getBrandLogo(vehicleType, brandName)} name={brandName} />
                      </span>
                      <span className="text-xs text-slate-600">{brandName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={clearAllFilters}
                className="w-full bg-white py-2.5 px-4 rounded-xl font-bold text-xs border border-slate-200 transition-all hover:bg-slate-50"
                style={{ color: DARK_NAVY }}
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Vehicle Grid */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {sortedVehicles.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl shadow-xs p-8 md:p-14 text-center border border-slate-200">
                  <p className="text-lg font-bold text-slate-900 mb-1">
                    No vehicles match your filters
                  </p>
                  <p className="text-xs md:text-sm text-slate-500 mb-5">
                    Try widening your budget or clearing a few filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 text-white rounded-xl font-bold text-xs md:text-sm"
                    style={{ backgroundColor: DARK_NAVY }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                sortedVehicles.map((vehicle) => {
                  const vehicleSlug = vehicle.name.toLowerCase().replace(/\s+/g, '-')
                  const detailTo = `/vehicle/${vehicleType.toLowerCase()}/${vehicleSlug}`
                  const displayPrice = adjustPriceDisplayForCity(vehicle.price, priceMultiplier)
                  const catalogKey = vehicleType === 'Car' ? resolveKeyByName(vehicle.name) : null
                  const inList = Boolean(catalogKey && isInCompare(catalogKey))
                  const wishlisted = isInWishlist(vehicle.id)

                  return (
                    <article
                      key={vehicle.id}
                      className="bg-white rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden group border border-slate-200/90 hover:border-[#071430]/40 flex flex-col h-full"
                    >
                      {/* Picture with rating, fuel type and wishlist */}
                      <div className="relative bg-slate-100 aspect-[16/10] overflow-hidden">
                        <Link to={detailTo} className="block h-full w-full">
                          <SafeImage
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </Link>

                        <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/95 rounded-lg px-2 py-0.5 shadow-2xs">
                          <FaStar className="text-amber-400 text-[9px]" />
                          <span className="text-[10px] font-bold text-slate-900">
                            {vehicle.rating}
                          </span>
                        </div>

                        <div className="absolute top-2 right-2 flex items-center gap-1.5">
                          <span
                            className="rounded-lg px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wide"
                            style={{ backgroundColor: DARK_NAVY }}
                          >
                            {vehicle.fuelType}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              toggleWishlist({
                                id: vehicle.id,
                                category: vehicleType.toLowerCase(),
                                slug: vehicleSlug,
                                name: vehicle.name,
                                brand: vehicle.brand,
                                price: displayPrice,
                                image: vehicle.image,
                                mileage: vehicle.mileage,
                                fuelType: vehicle.fuelType,
                              })
                            }
                            aria-label="Wishlist"
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shadow-2xs transition-colors ${wishlisted
                              ? 'bg-red-100 text-red-600'
                              : 'bg-white/95 text-slate-600 hover:text-red-600'
                              }`}
                          >
                            <FaHeart className="text-[11px]" />
                          </button>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-col flex-1 p-3.5 md:p-4">
                        <Link to={detailTo}>
                          <h3 className="text-xs sm:text-sm md:text-base font-display font-extrabold text-slate-900 group-hover:underline truncate">
                            {vehicle.name}
                          </h3>
                        </Link>

                        <div className="mt-1 mb-1.5 flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                            <BrandLogo
                              logo={getBrandLogo(vehicleType, vehicle.brand)}
                              name={vehicle.brand}
                            />
                          </span>
                          <span className="text-[10px] md:text-xs text-slate-500 font-medium">
                            {vehicle.brand}
                          </span>
                        </div>

                        <p
                          className="text-sm md:text-lg font-extrabold mb-3"
                          style={{ color: DARK_NAVY }}
                        >
                          {displayPrice}
                        </p>

                        {/* 2x2 key specs */}
                        <div className="grid grid-cols-2 gap-1.5 mb-3.5">
                          <div
                            className="flex items-center gap-1.5 border border-slate-100 rounded-lg px-2 py-1.5 min-w-0"
                            style={{ backgroundColor: SOFT_ICE }}
                          >
                            <FaTachometerAlt
                              className="text-[10px] flex-shrink-0"
                              style={{ color: DARK_NAVY }}
                            />
                            <span className="text-[10px] md:text-[11px] font-bold text-slate-700 truncate">
                              {vehicle.mileage}
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1.5 border border-slate-100 rounded-lg px-2 py-1.5 min-w-0"
                            style={{ backgroundColor: SOFT_ICE }}
                          >
                            <FaGasPump
                              className="text-[10px] flex-shrink-0"
                              style={{ color: DARK_NAVY }}
                            />
                            <span className="text-[10px] md:text-[11px] font-bold text-slate-700 truncate">
                              {vehicle.engine}
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1.5 border border-slate-100 rounded-lg px-2 py-1.5 min-w-0"
                            style={{ backgroundColor: SOFT_ICE }}
                          >
                            <FaCogs
                              className="text-[10px] flex-shrink-0"
                              style={{ color: DARK_NAVY }}
                            />
                            <span className="text-[10px] md:text-[11px] font-bold text-slate-700 truncate">
                              {vehicle.transmission}
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1.5 border border-slate-100 rounded-lg px-2 py-1.5 min-w-0"
                            style={{ backgroundColor: SOFT_ICE }}
                          >
                            <FaUserFriends
                              className="text-[10px] flex-shrink-0"
                              style={{ color: DARK_NAVY }}
                            />
                            <span className="text-[10px] md:text-[11px] font-bold text-slate-700 truncate">
                              {vehicle.seating}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-auto flex w-full flex-col sm:flex-row gap-1.5 pt-2.5 border-t border-slate-100">
                          <Link
                            to={detailTo}
                            className="flex-1 min-w-0 inline-flex justify-center items-center whitespace-nowrap text-white py-2 px-2.5 rounded-xl font-bold text-[11px] md:text-xs transition hover:opacity-95"
                            style={{ backgroundColor: DARK_NAVY }}
                          >
                            View Offers
                          </Link>

                          {catalogKey && (
                            <button
                              type="button"
                              onClick={() => {
                                if (!inList && canAdd) add(catalogKey)
                                window.location.href = '/compare'
                              }}
                              className="flex-1 min-w-0 inline-flex justify-center items-center gap-1 whitespace-nowrap border border-slate-200 py-2 px-2.5 rounded-xl font-bold text-[11px] md:text-xs hover:bg-slate-50 transition-colors"
                              style={{ color: DARK_NAVY }}
                            >
                              <FaBalanceScale className="text-[10px] shrink-0" />
                              <span>{inList ? 'Added' : 'Compare'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })
              )}
            </div>

            {/* Pagination */}
            {sortedVehicles.length > 0 && (
              <div className="flex justify-center items-center gap-2 mt-8 md:mt-10">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-slate-200 bg-white rounded-xl disabled:opacity-40 hover:bg-slate-50 transition-all font-bold text-xs md:text-sm"
                  style={{ color: DARK_NAVY }}
                >
                  Prev
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl transition-all font-bold text-xs md:text-sm ${currentPage === page
                      ? 'text-white shadow-xs'
                      : 'border border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    style={
                      currentPage === page
                        ? { backgroundColor: DARK_NAVY }
                        : { color: DARK_NAVY }
                    }
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  disabled={currentPage === 3}
                  className="px-4 py-2 border border-slate-200 bg-white rounded-xl disabled:opacity-40 hover:bg-slate-50 transition-all font-bold text-xs md:text-sm"
                  style={{ color: DARK_NAVY }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default VehicleList