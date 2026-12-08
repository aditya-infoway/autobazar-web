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
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import StoreDetailHeader from '../components/StoreDetailHeader'
import { getStoreById } from '../data/storeData'

// Brand logos (the same files your "Automobile by Brands" section uses).
// A brand without a file here (MG, Nissan, Skoda) shows its first letter in the circle.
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
  },
  Tractor: {
    Mahindra: '/img/mahindratractor.jpg',
    'John Deere': '/img/jd.png',
    Sonalika: '/img/images.png',
  },
}

const getBrandLogo = (type, name) => (BRAND_LOGOS[type] || BRAND_LOGOS.Tractor)[name]

function BrandLogo({ logo, name }) {
  if (!logo) {
    return <span className="text-lg font-extrabold text-[#203B5C]">{name.charAt(0)}</span>
  }
  return (
    <SafeImage
      src={logo}
      alt={name}
      className="h-full w-full object-contain"
      fallbackSrc={LOGO_IMAGE_FALLBACK}
    />
  )
}

// Previous / Next button of the brand slider
const brandNavBtn =
  'grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/25 sm:h-10 sm:w-10'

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
        image: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Hyundai_Venue_2023.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Tata_Punch_front.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Mahindra_Thar_2021.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Maruti_Suzuki_Fronx.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Tata_Nexon_2023.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Mahindra_Bolero_2022.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Maruti_Suzuki_Brezza_2022.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Kia_Sonet_2023.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Hyundai_Exter_2023.jpg',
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
        image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Nissan_Magnite_2021.jpg',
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
        image: 'https://images.unsplash.com/photo-1558980664-1db506751c6a?w=800&h=600&fit=crop&q=80',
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
        image: 'https://images.unsplash.com/photo-1518365050014-70fe7232897f?w=800&h=600&fit=crop&q=80',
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
        image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&h=600&fit=crop&q=80',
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
        image: 'https://images.unsplash.com/photo-1582719478248-54e9f2af79b0?w=800&h=600&fit=crop&q=80',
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
        image: 'https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&h=600&fit=crop&q=80',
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
        return parseFloat(a.price.split(' ')[0].replace(/[₹,]/g, '')) - parseFloat(b.price.split(' ')[0].replace(/[₹,]/g, ''))
      case 'price-high':
        return parseFloat(b.price.split(' ')[0].replace(/[₹,]/g, '')) - parseFloat(a.price.split(' ')[0].replace(/[₹,]/g, ''))
      case 'rating':
        return b.rating - a.rating
      default:
        return 0
    }
  })

  const bodyTypes = vehicleType === 'Car'
    ? ['SUV', 'Hatchback', 'Sedan', 'MUV', 'Coupe', 'Convertible']
    : vehicleType === 'Bike'
      ? ['Sports', 'Cruiser', 'Commuter', 'Adventure']
      : []

  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid']
  const transmissions = ['Manual', 'Automatic']
  const seatingOptions = ['2 Seater', '4 Seater', '5 Seater', '6 Seater', '7 Seater', '8 Seater']
  const mileageOptions = ['Under 10 kmpl', '10-15 kmpl', '15-20 kmpl', '20-25 kmpl', 'Above 25 kmpl']
  const budgetOptions = vehicleType === 'Car'
    ? ['Under 5 Lakh', '5-10 Lakh', '10-15 Lakh', '15-20 Lakh', '20-30 Lakh', '30-50 Lakh', 'Above 50 Lakh']
    : vehicleType === 'Bike'
      ? ['Under ₹50K', '₹50K - ₹1 Lakh', '₹1-2 Lakh', '₹2-3 Lakh', 'Above ₹3 Lakh']
      : ['Under ₹5 Lakh', '₹5-8 Lakh', '₹8-12 Lakh', '₹12-18 Lakh', 'Above ₹18 Lakh']

  const brands = vehicleType === 'Car'
    ? ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG', 'Nissan', 'Skoda']
    : vehicleType === 'Bike'
      ? ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield']
      : ['Mahindra', 'John Deere', 'Sonalika']

  // ---- Brand logo slider: moves one logo at a time, with Previous / Next on both sides ----
  const brandsRef = useRef(null)
  const brandTouchStartX = useRef(null)
  const [brandIndex, setBrandIndex] = useState(0)
  const [brandStep, setBrandStep] = useState(0)
  const [brandVisible, setBrandVisible] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  // The last position where the row still fills the slider (no empty space at the end)
  const maxBrandIndex = Math.max(0, brands.length - brandVisible)

  useEffect(() => {
    setBrandIndex(0)
  }, [vehicleType])

  // direction: 1 = next logo, -1 = previous logo. Loops around at both ends.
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

  // Measure one logo card (width + gap) and how many fit in the slider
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

  // Auto-slide one logo every 3.2 seconds (stops while the mouse or a finger is on the slider)
  useEffect(() => {
    if (isPaused || brands.length <= brandVisible) return
    const id = window.setInterval(() => moveBrandSlider(1), 3200)
    return () => window.clearInterval(id)
  }, [isPaused, brands.length, brandVisible, moveBrandSlider])

  const features = [
    'Sunroof', 'Cruise Control', 'Ventilated Seats', 'Wireless Charger',
    '360 Degree Camera', 'ADAS', 'Airbags', 'ABS',
    'Power Steering', 'Power Windows', 'Touchscreen Display', 'Alloy Wheels',
    'Fog Lights', 'Rear Parking Sensors',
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

  return (
    <div className="min-h-screen bg-[#F4F6FA]">
      <Header />

      <main className="container mx-auto px-4 md:px-6 py-5 md:py-8 max-w-[1400px]">
        {/* Location Bar */}
        <div className="sticky sticky-below-header z-30 -mx-4 px-4 md:px-0 mb-5 bg-[#F4F6FA]/95 backdrop-blur border-b border-gray-200/80 md:static md:border-0 md:bg-transparent md:mx-0">
          <LocationSelector />
        </div>

        {/* Hero header with the brand logo slider */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1739] via-[#102354] to-[#1E3A8A] text-white p-5 md:p-8 mb-6 shadow-xl">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/20 border border-red-400/30 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-red-300">
                {selectedStore ? `${selectedStore.brand} at ${selectedStore.city}` : `${vehicleType} Marketplace`}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] sm:text-xs font-semibold text-blue-100">
                {sortedVehicles.length} Available
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight">
              {selectedStore
                ? `Products at ${selectedStore.area}`
                : `${getCategoryTitle()} ${budget ? `Under ${budget}` : 'in India'}`}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-blue-100/85 mt-1.5 max-w-2xl">
              {selectedStore
                ? `Browse ${sortedVehicles.length} ${getCategoryTitle().toLowerCase()} available at this ${vehicleType === 'Tractor' ? 'dealer' : 'showroom'}.`
                : `Explore ${sortedVehicles.length} verified ${getCategoryTitle().toLowerCase()} with city-wise pricing, specs, and instant dealer offers.`}
            </p>
          </div>

          {/* Previous button | logo slider | Next button (buttons are vertically centered) */}
          <div className="flex items-center gap-2 sm:gap-3">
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
                      className={`flex-shrink-0 w-[104px] sm:w-36 rounded-xl p-2.5 text-center border transition-all duration-200 ${
                        isActive
                          ? 'bg-white text-primary-blue border-white shadow-lg'
                          : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                      }`}
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-1.5 p-2 shadow-sm overflow-hidden">
                        <BrandLogo logo={getBrandLogo(vehicleType, brandName)} name={brandName} />
                      </div>
                      <span className="block text-[11px] sm:text-xs font-bold truncate">{brandName}</span>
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
          <p className="text-xs sm:text-sm text-primary-blue bg-blue-50 border border-blue-200/80 rounded-xl px-4 py-3 mb-5">
            Some listings are hidden for {cityId} (availability). Change city above to see the full catalogue.
          </p>
        )}

        {selectedStore && <StoreDetailHeader store={selectedStore} />}

        {/* Sort + active filter chips */}
        <div className="sticky sticky-below-header z-20 md:static bg-white/95 backdrop-blur-md px-4 py-3 md:px-5 md:py-3.5 rounded-2xl shadow-sm border border-gray-200/80 mb-6 space-y-2.5">
          <div className="flex justify-between items-center gap-3 flex-wrap">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs md:text-sm font-extrabold text-gray-900">
                {sortedVehicles.length} {getCategoryTitle()} found
              </span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-3 pr-8 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-xs md:text-sm font-semibold text-primary-blue focus:border-primary-blue focus:outline-none appearance-none"
                >
                  <option value="popularity">Sort: Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating: High to Low</option>
                </select>
                <FaChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[10px] pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden relative flex items-center gap-1.5 px-3.5 py-2 bg-primary-blue text-white rounded-xl font-bold text-xs shadow-sm"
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

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100">
              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-primary-blue border border-blue-200/70 text-[11px] font-bold hover:bg-blue-100 transition-colors"
                >
                  <span>{chip.label}</span>
                  <FaTimes className="text-[9px]" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[11px] font-bold text-primary-red hover:underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-7 relative items-start">
          {showFilters && (
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setShowFilters(false)}
            />
          )}

          {/* Left Filter Sidebar */}
          <aside
            className={`${showFilters ? 'block fixed left-0 top-0 bottom-0 z-[45]' : 'hidden'} md:block md:sticky md:top-24 w-full max-w-[20rem] sm:w-[22rem] md:w-72 flex-shrink-0 self-start`}
          >
            <div className="bg-white h-full md:h-auto rounded-none md:rounded-2xl shadow-sm p-5 max-h-screen md:max-h-[calc(100vh-7rem)] overflow-y-auto border border-gray-200/80">
              {/* Filters title on a dark blue bar */}
              <div className="flex justify-between items-center mb-5 rounded-xl bg-[#203B5C] px-4 py-3 text-white">
                <div>
                  <h3 className="text-base font-display font-extrabold text-white">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs font-semibold text-red-300 hover:underline mt-0.5"
                    >
                      Clear {activeFilterCount} applied
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="md:hidden text-white w-8 h-8 flex items-center justify-center rounded-full bg-white/15"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Budget */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Budget</h4>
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
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                          selectedBudget === option
                            ? 'bg-primary-blue text-white border-primary-blue'
                            : 'bg-white text-gray-600 border-blue-200 hover:border-primary-blue/40'
                        }`}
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
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Body Type</h4>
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
                          className={`block w-full px-1 py-1.5 rounded-lg text-[11px] font-semibold text-center border transition-all ${
                            selectedBodyType === type
                              ? 'bg-primary-red text-white border-primary-red'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-blue/40'
                          }`}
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
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Fuel Type</h4>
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
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                          selectedFuelType === type
                            ? 'bg-primary-blue text-white border-primary-blue'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transmission */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Transmission</h4>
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
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                          selectedTransmission === trans
                            ? 'bg-primary-blue text-white border-primary-blue'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}
                      >
                        {trans}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Features</h4>
                <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                  {features.map((feature) => (
                    <label key={feature} className="flex items-center gap-2 cursor-pointer py-0.5">
                      <input
                        type="checkbox"
                        checked={selectedFeatures.includes(feature)}
                        onChange={() => toggleFeature(feature)}
                        className="w-3.5 h-3.5 accent-primary-blue rounded"
                      />
                      <span className="text-xs text-gray-600">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mileage */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Mileage</h4>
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
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                          selectedMileage === option
                            ? 'bg-primary-blue text-white border-primary-blue'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Seating */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Seating</h4>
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
                        className={`block w-full px-1 py-1.5 rounded-lg text-[11px] font-semibold text-center border transition-all ${
                          selectedSeating === seating
                            ? 'bg-primary-blue text-white border-primary-blue'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}
                      >
                        {seating}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand (with logos) */}
              <div className="mb-5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Brand</h4>
                <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
                  {brands.map((brandName) => (
                    <label key={brandName} className="flex items-center gap-2 cursor-pointer py-0.5">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brandName}
                        onChange={(e) => setSelectedBrand(e.target.checked ? brandName : '')}
                        className="w-3.5 h-3.5 accent-primary-blue rounded"
                      />
                      <span className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                        <BrandLogo logo={getBrandLogo(vehicleType, brandName)} name={brandName} />
                      </span>
                      <span className="text-xs text-gray-600">{brandName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={clearAllFilters}
                className="w-full bg-gray-100 text-primary-blue py-2.5 px-4 rounded-xl font-bold text-xs border border-gray-200 hover:bg-primary-blue hover:text-white transition-all"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Vehicle Grid */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {sortedVehicles.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl shadow-sm p-8 md:p-14 text-center border border-gray-200/80">
                  <p className="text-lg font-bold text-gray-900 mb-1">No vehicles match your filters</p>
                  <p className="text-xs md:text-sm text-gray-500 mb-5">Try widening your budget or clearing a few filters.</p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 bg-primary-blue text-white rounded-xl font-bold text-xs md:text-sm"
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
                      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-200/80 hover:border-primary-blue/30 flex flex-col h-full"
                    >
                      {/* Picture with rating, fuel type and wishlist */}
                      <div className="relative bg-gray-100 aspect-[16/10] overflow-hidden">
                        <Link to={detailTo} className="block h-full w-full">
                          <SafeImage
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </Link>

                        <div className="absolute top-2 left-2 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2 py-0.5 shadow-sm">
                          <FaStar className="text-yellow-400 text-[9px]" />
                          <span className="text-[10px] font-bold text-gray-900">{vehicle.rating}</span>
                        </div>

                        <div className="absolute top-2 right-2 flex items-center gap-1.5">
                          <span className="bg-[#0B1739]/85 backdrop-blur-sm rounded-full px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wide">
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
                            className={`w-7 h-7 rounded-full flex items-center justify-center shadow-sm transition-colors ${
                              wishlisted ? 'bg-red-100 text-red-600' : 'bg-white/95 text-gray-600 hover:text-red-600'
                            }`}
                          >
                            <FaHeart className="text-[11px]" />
                          </button>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-col flex-1 p-3 md:p-4">
                        <Link to={detailTo}>
                          <h3 className="text-xs sm:text-sm md:text-base font-display font-extrabold text-gray-900 group-hover:text-primary-blue transition-colors truncate">
                            {vehicle.name}
                          </h3>
                        </Link>
                        <p className="text-[10px] md:text-xs text-gray-400 font-medium mb-1">{vehicle.brand}</p>

                        <p className="text-sm md:text-lg text-primary-red font-extrabold mb-3">
                          {displayPrice}
                        </p>

                        {/* 2x2 key specs */}
                        <div className="grid grid-cols-2 gap-1.5 mb-3.5">
                          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5 min-w-0">
                            <FaTachometerAlt className="text-primary-blue text-[10px] flex-shrink-0" />
                            <span className="text-[10px] md:text-[11px] font-bold text-gray-700 truncate">{vehicle.mileage}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5 min-w-0">
                            <FaGasPump className="text-primary-blue text-[10px] flex-shrink-0" />
                            <span className="text-[10px] md:text-[11px] font-bold text-gray-700 truncate">{vehicle.engine}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5 min-w-0">
                            <FaCogs className="text-primary-blue text-[10px] flex-shrink-0" />
                            <span className="text-[10px] md:text-[11px] font-bold text-gray-700 truncate">{vehicle.transmission}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5 min-w-0">
                            <FaUserFriends className="text-primary-blue text-[10px] flex-shrink-0" />
                            <span className="text-[10px] md:text-[11px] font-bold text-gray-700 truncate">{vehicle.seating}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-auto flex flex-col sm:flex-row gap-1.5 pt-2.5 border-t border-gray-100">
                          <Link
                            to={detailTo}
                            className="flex-1 inline-flex justify-center items-center bg-primary-red text-white py-2 px-3 rounded-xl font-bold text-[11px] md:text-xs hover:bg-primary-red-end transition-colors"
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
                              className="inline-flex justify-center items-center gap-1 border border-gray-200 text-primary-blue py-2 px-3 rounded-xl font-bold text-[11px] md:text-xs hover:border-primary-blue hover:bg-blue-50 transition-colors"
                            >
                              <FaBalanceScale className="text-[10px]" />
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
                  className="px-4 py-2 border border-gray-200 bg-white rounded-xl disabled:opacity-40 hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all font-bold text-xs md:text-sm text-primary-blue"
                >
                  Prev
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl transition-all font-bold text-xs md:text-sm ${
                      currentPage === page
                        ? 'bg-[#002147] text-white shadow-sm'
                        : 'border border-gray-200 bg-white text-primary-blue hover:border-primary-blue'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  disabled={currentPage === 3}
                  className="px-4 py-2 border border-gray-200 bg-white rounded-xl disabled:opacity-40 hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all font-bold text-xs md:text-sm text-primary-blue"
                >
                  Next
                </button>
              </div>
            )}4
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default VehicleList