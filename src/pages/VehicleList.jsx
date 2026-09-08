// src/pages/VehicleList.jsx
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
  FaMoneyBillWave,
  FaRoad,
  FaFileContract,
  FaShieldAlt,
  FaCarSide,
  FaHeart,
} from 'react-icons/fa'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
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

const VehicleList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('popularity')
  const [currentPage, setCurrentPage] = useState(1)

  // Get filter params from URL
  const vehicleType = searchParams.get('type') || 'Car'
  const brand = searchParams.get('brand') || ''
  const storeId = searchParams.get('store') || ''
  const model = searchParams.get('model') || ''
  const budget = searchParams.get('budget') || ''

  // Filter states - Initialize from URL params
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

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Update states when URL params change
  useEffect(() => {
    if (budget) setSelectedBudget(budget)
    if (brand) setSelectedBrand(brand)
  }, [budget, brand])

  // Vehicle data based on type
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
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
        fuelType: 'Diesel'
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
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
        fuelType: 'Diesel'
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
      }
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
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
        fuelType: 'Petrol'
      }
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
        fuelType: 'Diesel'
      }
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
        fuelType: 'Electric'
      }
    ]
  }

  const vehicles = vehicleData[vehicleType] || vehicleData.Car

  const filteredVehicles = vehicles.filter(vehicle => {
    if (brand && vehicle.brand !== brand) return false
    if (model && !vehicle.name.toLowerCase().includes(model.toLowerCase())) return false
    if (selectedFuelType && vehicle.fuelType !== selectedFuelType) return false
    if (selectedTransmission && vehicle.transmission !== selectedTransmission) return false
    if (selectedSeating && vehicle.seating !== selectedSeating) return false
    return true
  })

  const cityFilteredVehicles = filteredVehicles.filter((vehicle) =>
    isVehicleAvailableInCity(vehicle.name, cityId)
  )

  // Sorting functionality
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

  const brandsRef = useRef(null)
  const brandTouchStartX = useRef(null)
  const [brandIndex, setBrandIndex] = useState(0)
  const [brandCardStep, setBrandCardStep] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    setBrandIndex(0)
  }, [vehicleType])

  const moveBrandSlider = (direction) => {
    setBrandIndex((prev) => (prev + direction + brands.length) % brands.length)
  }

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

  const updateBrandCardStep = useCallback(() => {
    if (!brandsRef.current) return
    const row = brandsRef.current.querySelector('[data-brand-row]')
    const card = brandsRef.current.querySelector('[data-brand-card]')
    if (!row || !card) return

    const cardRect = card.getBoundingClientRect()
    const rowStyle = window.getComputedStyle(row)
    const gap = parseFloat(rowStyle.gap || rowStyle.columnGap || '0')
    setBrandCardStep(Math.round(cardRect.width + gap))
  }, [])

  useEffect(() => {
    updateBrandCardStep()
    window.addEventListener('resize', updateBrandCardStep)
    return () => window.removeEventListener('resize', updateBrandCardStep)
  }, [updateBrandCardStep, vehicleType, brands.length])

  // Auto-slide one brand at a time
  useEffect(() => {
    const id = window.setInterval(() => {
      if (isPaused) return
      setBrandIndex((prev) => (prev + 1) % brands.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [brands.length, isPaused])

  const features = ['Sunroof', 'Cruise Control', 'Ventilated Seats', 'Wireless Charger', '360 Degree Camera', 'ADAS', 'Airbags', 'ABS', 'Power Steering', 'Power Windows', 'Touchscreen Display', 'Alloy Wheels', 'Fog Lights', 'Rear Parking Sensors']

  const toggleFeature = (feature) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    )
  }

  // Update URL params when filters change (avoid using `searchParams` in deps to prevent loop)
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
    ...selectedFeatures
  ].filter(Boolean).length

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 md:px-6 py-6 md:py-10 max-w-[1400px]">
        {/* Dynamic Sticky Location Banner */}
        <div className="sticky sticky-below-header z-30 -mx-4 px-4 md:px-0 py-0 mb-6 bg-gray-50/95 backdrop-blur border-b border-gray-200/80 md:static md:border-0 md:bg-transparent md:mb-6 md:py-0 md:mx-0">
          <LocationSelector />
        </div>

        {/* Brand Slider Panel */}
        <div className="mb-8 bg-white border border-gray-200/80 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm">
          <div className="relative">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <h2 className="text-base md:text-xl text-primary-blue font-display font-extrabold tracking-tight">Top Brands</h2>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[11px] font-bold">
                  {brands.length} Total
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous"
                  className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-600 bg-white hover:border-primary-blue hover:text-primary-blue active:scale-95 transition-all"
                  onClick={() => moveBrandSlider(-1)}
                >
                  <FaChevronLeft className="text-[10px] md:text-xs" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-600 bg-white hover:border-primary-blue hover:text-primary-blue active:scale-95 transition-all"
                  onClick={() => moveBrandSlider(1)}
                >
                  <FaChevronRight className="text-[10px] md:text-xs" />
                </button>
              </div>
            </div>

            <div
              ref={brandsRef}
              className="relative overflow-hidden py-1"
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
                className="flex gap-2.5 md:gap-4 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${brandIndex * (brandCardStep || 180)}px)` }}
              >
                {brands.map((brandName, idx) => {
                  const isActive = selectedBrand === brandName
                  return (
                    <button
                      key={brandName}
                      type="button"
                      data-brand-card
                      onClick={() => {
                        const next = selectedBrand === brandName ? '' : brandName
                        setSelectedBrand(next)
                        setBrandIndex(idx)
                        const params = new URLSearchParams(window.location.search)
                        if (next) params.set('brand', next)
                        else params.delete('brand')
                        params.set('type', vehicleType)
                        setSearchParams(params, { replace: true })
                      }}
                      className={`flex-shrink-0 w-[105px] sm:w-40 bg-gray-50/50 rounded-xl md:rounded-2xl p-2.5 md:p-4 text-center border transition-all duration-300 relative ${isActive
                        ? 'bg-white border-primary-blue shadow-md ring-1 ring-primary-blue/20 scale-[1.02]'
                        : 'border-gray-200/70 hover:border-gray-300 hover:bg-white hover:shadow-sm'
                        }`}
                    >
                      <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white border flex items-center justify-center mx-auto mb-2 p-2 shadow-inner transition-colors duration-300 ${isActive ? 'border-primary-blue/30' : 'border-gray-100'}`}>
                        <SafeImage
                          src={`/img/${brandName.toLowerCase().replace(/\s+/g, '')}.avif`}
                          alt={brandName}
                          className="h-full w-full object-contain"
                          fallbackSrc={LOGO_IMAGE_FALLBACK}
                        />
                      </div>
                      <span className={`block text-[11px] sm:text-xs font-bold truncate tracking-tight transition-colors ${isActive ? 'text-primary-blue' : 'text-gray-700'}`}>
                        {brandName}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {filteredVehicles.length > cityFilteredVehicles.length && (
          <p className="text-xs sm:text-sm text-primary-blue-end bg-primary-light border border-primary-blue/15 rounded-xl sm:rounded-2xl px-4 py-3 mb-6">
            Some listings are hidden for {cityId} (availability). Change city above to see the full catalogue.
          </p>
        )}

        {selectedStore && <StoreDetailHeader store={selectedStore} />}

        {/* Page Title */}
        <div className="mb-6 md:mb-9">
          <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-primary-red mb-1 sm:mb-3">
            {selectedStore ? `${selectedStore.brand} at ${selectedStore.city}` : `${vehicleType} Marketplace`}
          </span>
          <h1 className="text-2xl md:text-5xl font-display font-extrabold text-primary-blue tracking-tight mb-2">
            {selectedStore
              ? `Products at ${selectedStore.area}`
              : `${getCategoryTitle()} ${budget ? `Under ${budget}` : 'in India'}`}
          </h1>
          <p className="text-xs md:text-lg text-gray-500 max-w-2xl">
            {selectedStore
              ? `Browse ${sortedVehicles.length} ${getCategoryTitle().toLowerCase()} available at this ${vehicleType === 'Tractor' ? 'dealer' : 'showroom'}.`
              : `Explore ${sortedVehicles.length} ${getCategoryTitle().toLowerCase()} available in India with best prices and offers.`}
          </p>
        </div>

        {/* Sort and Filter Panel */}
        <div className="sticky sticky-below-header z-20 md:static flex justify-between items-center mb-6 bg-white/95 backdrop-blur-md md:backdrop-blur-none px-4 py-3 md:px-5 md:py-4 rounded-xl md:rounded-2xl shadow-sm border border-gray-200/80">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs md:text-base font-bold text-primary-blue">
              {sortedVehicles.length} {getCategoryTitle()} found
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="pl-3 pr-8 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-xs md:text-sm font-semibold text-primary-blue focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/10 focus:outline-none appearance-none hover:border-gray-300 transition-colors"
              >
                <option value="popularity">Sort: Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating: High to Low</option>
              </select>
              <FaChevronDown className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-[10px] pointer-events-none" />
            </div>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden relative flex items-center gap-1.5 px-3 py-2 bg-primary-blue text-white rounded-lg font-semibold text-xs shadow-sm active:scale-95 transition-transform"
          >
            <FaFilter className="text-[10px]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 flex items-center justify-center bg-primary-red text-white text-[9px] font-bold rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-8 relative items-start">
          {/* Mobile Filter Overlay Backdrop */}
          {showFilters && (
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setShowFilters(false)}
            />
          )}

          {/* Left Sidebar - Filters */}
          <aside
            className={`${showFilters ? 'block fixed left-0 top-0 bottom-0 z-[45]' : 'hidden'} md:block md:sticky md:top-24 w-full max-w-[20rem] sm:w-[22rem] md:w-72 flex-shrink-0 self-start`}
          >
            <div className="bg-white h-full md:h-auto rounded-none md:rounded-2xl shadow-sm p-5 md:p-6 max-h-screen md:max-h-[calc(100vh-7rem)] overflow-y-auto border border-gray-200/80">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-display font-extrabold text-primary-blue">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="text-xs font-semibold text-primary-red hover:underline mt-0.5"
                    >
                      Clear {activeFilterCount} applied
                    </button>   
                  )}
                </div>
                <button
                  onClick={() => setShowFilters(false)}
                  className="md:hidden text-gray-500 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Budget Filter */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Budget</h4>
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
                      <span className={`inline-block px-3 py-1.5 rounded-full text-[11px] md:text-xs font-semibold text-center border transition-all duration-200 ${selectedBudget === option
                        ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}>
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Body Type Filter */}
              {bodyTypes.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Body Type</h4>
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
                        <span className={`block w-full px-1 py-1.5 rounded-lg text-[10px] md:text-[11px] font-semibold text-center border transition-all duration-200 ${selectedBodyType === type
                          ? 'bg-primary-red text-white border-primary-red shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                          }`}>
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Fuel Type Filter */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Fuel Type</h4>
                <div className="flex flex-wrap gap-1.5">
                  {fuelTypes.map((type) => (
                    <label key={type} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFuelType === type}
                        onChange={(e) => setSelectedFuelType(e.target.checked ? type : '')}
                        className="sr-only"
                      />
                      <span className={`inline-block px-3 py-1.5 rounded-full text-[11px] md:text-xs font-semibold text-center border transition-all duration-200 ${selectedFuelType === type
                        ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Transmission Filter */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Transmission</h4>
                <div className="flex flex-wrap gap-1.5">
                  {transmissions.map((trans) => (
                    <label key={trans} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTransmission === trans}
                        onChange={(e) => setSelectedTransmission(e.target.checked ? trans : '')}
                        className="sr-only"
                      />
                      <span className={`inline-block px-3 py-1.5 rounded-full text-[11px] md:text-xs font-semibold text-center border transition-all duration-200 ${selectedTransmission === trans
                        ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}>
                        {trans}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Features Filter */}     
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Features</h4>
                <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                  {features.map((feature) => (
                    <label key={feature} className="flex items-center gap-2 cursor-pointer py-1 group">
                      <input
                        type="checkbox"
                        checked={selectedFeatures.includes(feature)}
                        onChange={() => toggleFeature(feature)}
                        className="w-3.5 h-3.5 accent-primary-blue rounded"
                      />
                      <span className="text-xs md:text-sm text-gray-600 group-hover:text-primary-blue transition-colors">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mileage Filter */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Mileage</h4>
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
                      <span className={`inline-block px-3 py-1.5 rounded-full text-[11px] md:text-xs font-semibold text-center border transition-all duration-200 ${selectedMileage === option
                        ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}>
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Seating Capacity */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Seating Capacity</h4>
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
                      <span className={`block w-full px-1 py-1.5 rounded-lg text-[10px] md:text-[11px] font-semibold text-center border transition-all duration-200 ${selectedSeating === seating
                        ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-primary-blue/40'
                        }`}>
                        {seating}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Brand</h4>
                <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                  {brands.map((brandName) => (
                    <label key={brandName} className="flex items-center gap-2 cursor-pointer py-1 group">
                      <input
                        type="checkbox"
                        checked={selectedBrand === brandName}
                        onChange={(e) => setSelectedBrand(e.target.checked ? brandName : '')}
                        className="w-3.5 h-3.5 accent-primary-blue rounded"
                      />
                      <span className="text-xs md:text-sm text-gray-600 group-hover:text-primary-blue transition-colors">{brandName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={clearAllFilters}
                className="w-full bg-gray-50 text-primary-blue py-2.5 px-4 rounded-xl font-bold text-xs md:text-sm border border-gray-200 hover:bg-primary-blue hover:text-white hover:border-primary-blue transition-all duration-200"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Main Content - Vehicle Listings (2 Cards per row on mobile) */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {sortedVehicles.length === 0 ? (
                <div className="col-span-full bg-white rounded-2xl shadow-sm p-8 md:p-16 text-center border border-gray-200/80">
                  <p className="text-lg md:text-xl font-bold text-primary-blue mb-1">No vehicles match your filters</p>
                  <p className="text-xs md:text-sm text-gray-500 mb-4 md:mb-6">Try widening your budget or clearing a few filters.</p>
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 md:px-8 md:py-3 bg-primary-blue text-white rounded-xl font-bold text-xs md:text-sm hover:bg-primary-blue-end transition-colors"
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
                  return (
                    <article
                      key={vehicle.id}
                      className="bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200/80 hover:border-primary-blue/25 flex flex-col h-full"
                    >
                      {/* Image */}
                      <Link
                        to={detailTo}
                        className="relative block overflow-hidden bg-gray-100 aspect-[16/10]"
                      >
                        <SafeImage
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-1.5 left-1.5 md:top-2.5 md:left-2.5 flex items-center gap-0.5 bg-white/95 backdrop-blur-sm rounded-full px-1.5 py-0.5 shadow-sm">
                          <FaStar className="text-yellow-400 text-[8px] md:text-[10px]" />
                          <span className="text-[9px] md:text-[11px] font-bold text-primary-blue">{vehicle.rating}</span>
                        </div>
                        <div className="absolute top-1.5 right-1.5 md:top-2.5 md:right-2.5 bg-primary-blue/90 backdrop-blur-sm rounded-full px-1.5 py-0.5">
                          <span className="text-[8px] md:text-[9px] font-bold text-white uppercase tracking-wide">{vehicle.fuelType}</span>
                        </div>
                      </Link>

                      {/* Details */}
                      <div className="flex flex-col flex-1 p-2.5 md:p-4">
                        <Link to={detailTo}>
                          <h3 className="text-xs md:text-base font-display font-extrabold text-primary-blue group-hover:text-primary-red transition-colors truncate leading-tight">
                            {vehicle.name}
                          </h3>
                        </Link>
                        <p className="text-[9px] md:text-[11px] text-gray-400 font-medium mb-1 md:mb-2">{vehicle.brand}</p>

                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2 md:mb-3">
                          <p className="text-sm md:text-lg text-primary-red font-extrabold leading-none">
                            {displayPrice}
                          </p>
                          <div className="hidden sm:flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={`text-[10px] ${i < Math.round(vehicle.rating) ? 'text-yellow-400' : 'text-gray-200'}`}
                              />
                            ))}
                            <span className="text-[10px] font-bold text-gray-500 ml-0.5">{vehicle.rating}/5</span>
                          </div>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 gap-1 md:gap-1.5 mb-3">
                          <div className="flex items-center gap-1 bg-gray-50 rounded-md md:rounded-lg px-1.5 py-1 md:px-2 md:py-1.5 min-w-0">
                            <FaTachometerAlt className="text-primary-blue text-[8px] md:text-[10px] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="hidden md:block text-[8px] text-gray-400 leading-none mb-0.5">Mileage</p>
                              <p className="text-[9px] md:text-[10px] font-bold text-primary-blue truncate leading-none">{vehicle.mileage}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-gray-50 rounded-md md:rounded-lg px-1.5 py-1 md:px-2 md:py-1.5 min-w-0">
                            <FaGasPump className="text-primary-blue text-[8px] md:text-[10px] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="hidden md:block text-[8px] text-gray-400 leading-none mb-0.5">Engine</p>
                              <p className="text-[9px] md:text-[10px] font-bold text-primary-blue truncate leading-none">{vehicle.engine}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-gray-50 rounded-md md:rounded-lg px-1.5 py-1 md:px-2 md:py-1.5 min-w-0">
                            <FaCogs className="text-primary-blue text-[8px] md:text-[10px] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="hidden md:block text-[8px] text-gray-400 leading-none mb-0.5">Transmission</p>
                              <p className="text-[9px] md:text-[10px] font-bold text-primary-blue truncate leading-none">{vehicle.transmission}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-gray-50 rounded-md md:rounded-lg px-1.5 py-1 md:px-2 md:py-1.5 min-w-0">
                            <FaUserFriends className="text-primary-blue text-[8px] md:text-[10px] flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="hidden md:block text-[8px] text-gray-400 leading-none mb-0.5">Seating</p>
                              <p className="text-[9px] md:text-[10px] font-bold text-primary-blue truncate leading-none">{vehicle.seating}</p>
                            </div>
                          </div>
                        </div>

                        {/* Actions Stack */}
                        <div className="mt-auto flex flex-col sm:flex-row gap-1 md:gap-2 pt-2 md:pt-3 border-t border-gray-100">
                          <Link
                            to={detailTo}
                            className="w-full sm:flex-1 inline-flex justify-center items-center bg-gradient-to-r from-primary-red to-primary-red-end text-white py-1.5 md:px-4 md:py-2 rounded-md md:rounded-lg font-bold text-[10px] md:text-xs hover:shadow-lg transition-all"
                          >
                            Offers
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              const productToSave = {
                                id: vehicle.id,
                                category: vehicleType.toLowerCase(),
                                slug: vehicleSlug,
                                name: vehicle.name,
                                brand: vehicle.brand,
                                price: displayPrice,
                                image: vehicle.image,
                                mileage: vehicle.mileage,
                                fuelType: vehicle.fuelType,
                              }
                              toggleWishlist(productToSave)
                            }}
                            title={isInWishlist(vehicle.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                            className={`w-full sm:w-auto inline-flex justify-center items-center gap-1 py-1.5 px-2 md:px-3 md:py-2 rounded-md md:rounded-lg font-bold text-[10px] md:text-xs transition-colors flex-shrink-0 ${isInWishlist(vehicle.id)
                              ? 'bg-red-100 text-red-600 border border-red-200 hover:bg-red-200'
                              : 'border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-600'
                              }`}
                          >
                            <FaHeart className={`text-[9px] md:text-xs ${isInWishlist(vehicle.id) ? 'fill-current' : ''}`} />
                            <span className="sm:inline">Wishlist</span>
                          </button>
                          {catalogKey && (
                            <button
                              type="button"
                              onClick={() => {
                                if (!inList && canAdd) add(catalogKey)
                                window.location.href = '/compare'
                              }}
                              title={inList ? 'In compare' : 'Add to compare'}
                              className="w-full sm:w-auto inline-flex justify-center items-center gap-1 border border-gray-200 text-primary-blue py-1.5 px-2 md:px-3 md:py-2 rounded-md md:rounded-lg font-bold text-[10px] md:text-xs hover:border-primary-blue hover:bg-primary-light transition-colors flex-shrink-0"
                            >
                              <FaBalanceScale className="text-[9px] md:text-xs" />
                              <span className="sm:inline">{inList ? 'Added' : 'Compare'}</span>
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
              <div className="flex justify-center items-center gap-1.5 md:gap-2 mt-8 md:mt-12">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 md:px-5 md:py-2.5 border border-gray-200 rounded-lg md:rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-200 font-bold text-xs md:text-sm text-primary-blue"
                >
                  Prev
                </button>

                {[1, 2, 3].map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 md:w-11 md:h-11 rounded-lg md:rounded-xl transition-all duration-200 font-bold text-xs md:text-sm ${currentPage === page
                      ? 'bg-primary-blue text-white shadow-sm'
                      : 'border border-gray-200 text-primary-blue hover:border-primary-blue'
                      }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  disabled={currentPage === 3}
                  className="px-3 py-2 md:px-5 md:py-2.5 border border-gray-200 rounded-lg md:rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-200 font-bold text-xs md:text-sm text-primary-blue"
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
