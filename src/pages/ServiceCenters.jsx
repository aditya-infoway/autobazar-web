import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SafeImage from '../components/ui/SafeImage'
import { LOGO_IMAGE_FALLBACK, VEHICLE_IMAGE_FALLBACK } from '../utils/images'
import Footer from '../components/Footer'
import {
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaPhone,
  FaMapMarkerAlt,
  FaCar,
  FaUser,
  FaPlay,
  FaFileAlt,
  FaMoneyBillWave,
  FaUmbrella,
  FaArrowRight,
  FaSearch,
  FaTimes,
  FaExclamationCircle,
  FaTools,
  FaWrench,
  FaSnowflake,
  FaCog,
  FaPaintRoller,
  FaBolt,
  FaSoap,
} from 'react-icons/fa'

// Sea blue used on this page (change these values to re-color the page)
const SEA = '#1E7FB0'
const SEA_LIGHT = '#38A3D1'
const SEA_TINT = '#E6F3FA'

// Shared styles
const fieldBtn =
  'w-full px-4 py-3 bg-white border rounded-xl flex items-center justify-between transition-all text-left hover:border-[#1E7FB0] focus:outline-none focus:ring-4 focus:ring-[#1E7FB0]/10'
const dropdownBox =
  'absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto'
const labelCls = 'block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2'
const card = 'bg-white rounded-2xl border border-slate-200 shadow-sm'

const ServiceCenters = () => {
  const [selectedCategory, setSelectedCategory] = useState('Car')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('Ahmedabad')

  const [appliedCategory, setAppliedCategory] = useState('Car')
  const [appliedBrand, setAppliedBrand] = useState('')
  const [appliedLocation, setAppliedLocation] = useState('Ahmedabad')

  const [searchError, setSearchError] = useState('')

  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  const [showBrandDropdown, setShowBrandDropdown] = useState(false)
  const [showLocationDropdown, setShowLocationDropdown] = useState(false)
  const categoryRef = useRef(null)
  const brandRef = useRef(null)
  const locationRef = useRef(null)
  const sliderRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setShowCategoryDropdown(false)
      }
      if (brandRef.current && !brandRef.current.contains(event.target)) {
        setShowBrandDropdown(false)
      }
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const vehicleData = {
    Bike: {
      brands: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield', 'Suzuki', 'KTM'],
      serviceCenters: [
        { name: 'Hero Service Center - Ambawadi', address: '123, Ambawadi Circle, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Honda Service Center - Navrangpura', address: '456, Navrangpura, Ahmedabad', phone: '+91 70691 37473', preferred: true },
        { name: 'Bajaj Service Center - Satellite', address: '789, Satellite Road, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'TVS Service Center - Maninagar', address: '321, Maninagar, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'Yamaha Service Center - Vastrapur', address: '654, Vastrapur, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Royal Enfield Service Center - CG Road', address: '987, CG Road, Ahmedabad', phone: '+91 70691 37473', preferred: true },
        { name: 'Suzuki Service Center - Bopal', address: '147, Bopal, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'KTM Service Center - Prahladnagar', address: '258, Prahladnagar, Ahmedabad', phone: '+91 70691 37473', preferred: false },
      ]
    },
    Car: {
      brands: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG'],
      serviceCenters: [
        { name: 'Maruti Service Center - Ambawadi', address: '123, Ambawadi Circle, Ahmedabad', phone: '+91 90815 40775', preferred: true },
        { name: 'Hyundai Service Center - Navrangpura', address: '456, Navrangpura, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'Tata Service Center - Satellite', address: '789, Satellite Road, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Mahindra Service Center - Maninagar', address: '321, Maninagar, Ahmedabad', phone: '+91 70691 37473', preferred: true },
        { name: 'Toyota Service Center - Vastrapur', address: '654, Vastrapur, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Honda Service Center - CG Road', address: '987, CG Road, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'Kia Service Center - Bopal', address: '147, Bopal, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'MG Service Center - Prahladnagar', address: '258, Prahladnagar, Ahmedabad', phone: '+91 70691 37473', preferred: false },
      ]
    },
    Tractor: {
      brands: ['Mahindra', 'John Deere', 'Sonalika', 'Escorts', 'New Holland', 'Farmtrac'],
      serviceCenters: [
        { name: 'Mahindra Tractor Service - Narol', address: '123, Narol Industrial Area, Ahmedabad', phone: '+91 90815 40775', preferred: true },
        { name: 'John Deere Service Center - Vatva', address: '456, Vatva GIDC, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'Sonalika Service Center - Odhav', address: '789, Odhav Industrial Estate, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Escorts Service Center - Changodar', address: '321, Changodar, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'New Holland Service Center - Sanand', address: '654, Sanand, Ahmedabad', phone: '+91 90815 40775', preferred: true },
        { name: 'Farmtrac Service Center - Bavla', address: '987, Bavla, Ahmedabad', phone: '+91 70691 37473', preferred: false },
      ]
    },
    EV: {
      brands: ['Hero Electric', 'Ather', 'Ola Electric', 'TVS iQube', 'Bajaj Chetak', 'Tata Nexon EV'],
      serviceCenters: [
        { name: 'Hero Electric Service - Ambawadi', address: '123, Ambawadi Circle, Ahmedabad', phone: '+91 90815 40775', preferred: true },
        { name: 'Ather Service Center - Navrangpura', address: '456, Navrangpura, Ahmedabad', phone: '+91 70691 37473', preferred: false },
        { name: 'Ola Electric Service - Satellite', address: '789, Satellite Road, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'TVS iQube Service - Maninagar', address: '321, Maninagar, Ahmedabad', phone: '+91 70691 37473', preferred: true },
        { name: 'Bajaj Chetak Service - Vastrapur', address: '654, Vastrapur, Ahmedabad', phone: '+91 90815 40775', preferred: false },
        { name: 'Tata EV Service Center - CG Road', address: '987, CG Road, Ahmedabad', phone: '+91 70691 37473', preferred: false },
      ]
    }
  }

  const locations = ['Ahmedabad', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Kolkata', 'Hyderabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar']

  const allBrands = [
    { name: 'Maruti', category: 'Car', logo: '/img/maruti.avif' },
    { name: 'Tata', category: 'Car', logo: '/img/tata.avif' },
    { name: 'Kia', category: 'Car', logo: '/img/kia.png' },
    { name: 'Toyota', category: 'Car', logo: '/img/toyota.avif' },
    { name: 'Hyundai', category: 'Car', logo: '/img/hyundai.avif' },
    { name: 'Mahindra', category: 'Car', logo: '/img/Mahindra-Logo.png' },
    { name: 'Honda', category: 'Car', logo: '/img/honda.avif' },
    { name: 'MG', category: 'Car', logo: '/img/mg.png' },
    { name: 'Hero', category: 'Bike', logo: '/img/hero.avif' },
    { name: 'Bajaj', category: 'Bike', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Bajaj-Logo.png' },
    { name: 'TVS', category: 'Bike', logo: 'https://logos-world.net/wp-content/uploads/2020/11/TVS-Logo.png' },
    { name: 'Yamaha', category: 'Bike', logo: '/img/yamaha.avif' },
    { name: 'Royal Enfield', category: 'Bike', logo: '/img/royal-enfield.avif' },
    { name: 'Ather', category: 'EV', logo: '/img/ather-energy.avif' },
    { name: 'Ola Electric', category: 'EV', logo: '/img/ola-electric.avif' },
    { name: 'John Deere', category: 'Tractor', logo: '/img/jd.png' },
    { name: 'Sonalika', category: 'Tractor', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Sonalika-Logo.png' },
    { name: 'New Holland', category: 'Tractor', logo: '/img/nh.png' },
  ]

  const currentData = vehicleData[selectedCategory] || vehicleData.Car
  const appliedData = vehicleData[appliedCategory] || vehicleData.Car
  const filteredServiceCenters = appliedBrand
    ? appliedData.serviceCenters.filter(sc => sc.name.toLowerCase().includes(appliedBrand.toLowerCase()))
    : appliedData.serviceCenters

  const handleSearch = () => {
    if (!selectedBrand) {
      setSearchError('Please select a brand before searching.')
      return
    }
    setSearchError('')
    setAppliedCategory(selectedCategory)
    setAppliedBrand(selectedBrand)
    setAppliedLocation(selectedLocation)
    setShowCategoryDropdown(false)
    setShowBrandDropdown(false)
    setShowLocationDropdown(false)
  }

  const handleResetFilters = () => {
    setSelectedCategory('Car')
    setSelectedBrand('')
    setSelectedLocation('Ahmedabad')
    setAppliedCategory('Car')
    setAppliedBrand('')
    setAppliedLocation('Ahmedabad')
    setSearchError('')
    setShowCategoryDropdown(false)
    setShowBrandDropdown(false)
    setShowLocationDropdown(false)
  }

  const isFilterActive =
    selectedCategory !== 'Car' || selectedBrand !== '' || selectedLocation !== 'Ahmedabad' ||
    appliedCategory !== 'Car' || appliedBrand !== '' || appliedLocation !== 'Ahmedabad'

  const nearbyCities = ['Sanand', 'Anand', 'Surendranagar', 'Gandhinagar', 'Mehsana', 'Kadi', 'Himatnagar']

  const popularVehicles = [
    { name: 'Tata Punch', price: '₹6.13 - 10.20 Lakh', image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=200&h=150&fit=crop' },
    { name: 'Tata Sierra', price: '₹8.50 - 12.00 Lakh', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&h=150&fit=crop' },
    { name: 'Kia Seltos', price: '₹10.99 - 19.99 Lakh', image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=200&h=150&fit=crop' },
    { name: 'Maruti FRONX', price: '₹7.51 - 13.04 Lakh', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200&h=150&fit=crop' },
    { name: 'Tata Nexon', price: '₹8.15 - 15.80 Lakh', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&h=150&fit=crop' },
  ]

  // const tools = [
  //   { icon: FaCar, label: 'New Vehicles' },
  //   { icon: FaUser, label: 'Dealers' },
  //   { icon: FaPlay, label: 'Vehicle Videos' },
  //   { icon: FaFileAlt, label: 'User Reviews' },
  //   { icon: FaMoneyBillWave, label: 'Loan' },
  //   { icon: FaUmbrella, label: 'Insurance' },
  // ]
  const tools = [
    {
      icon: FaCar,
      label: 'New Vehicles',
      desc: 'Explore latest models & prices',
      bg: 'from-sky-50 to-blue-50/60',
      border: 'border-sky-200/80 hover:border-sky-400',
      iconBg: 'bg-gradient-to-br from-sky-500 to-blue-600',
      textHover: 'group-hover:text-sky-700',
    },
    {
      icon: FaUser,
      label: 'Dealers',
      desc: 'Find verified showrooms nearby',
      bg: 'from-indigo-50 to-violet-50/60',
      border: 'border-indigo-200/80 hover:border-indigo-400',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-violet-600',
      textHover: 'group-hover:text-indigo-700',
    },
    {
      icon: FaPlay,
      label: 'Vehicle Videos',
      desc: 'Watch walkarounds & road tests',
      bg: 'from-rose-50 to-pink-50/60',
      border: 'border-rose-200/80 hover:border-rose-400',
      iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
      textHover: 'group-hover:text-rose-700',
    },
    {
      icon: FaFileAlt,
      label: 'User Reviews',
      desc: 'Real owner ratings & feedback',
      bg: 'from-amber-50 to-orange-50/60',
      border: 'border-amber-200/80 hover:border-amber-400',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
      textHover: 'group-hover:text-amber-700',
    },
    {
      icon: FaMoneyBillWave,
      label: 'Loan',
      desc: 'Check EMI & instant approval',
      bg: 'from-emerald-50 to-teal-50/60',
      border: 'border-emerald-200/80 hover:border-emerald-400',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
      textHover: 'group-hover:text-emerald-700',
    },
    {
      icon: FaUmbrella,
      label: 'Insurance',
      desc: 'Compare & renew policy online',
      bg: 'from-cyan-50 to-sky-50/60',
      border: 'border-cyan-200/80 hover:border-cyan-400',
      iconBg: 'bg-gradient-to-br from-cyan-500 to-sky-600',
      textHover: 'group-hover:text-cyan-700',
    },
  ]

  const activeBrands = allBrands.filter(brand => brand.category === selectedCategory || selectedCategory === 'All')

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider || activeBrands.length <= 4) return

    const interval = setInterval(() => {
      if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 2) {
        slider.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        slider.scrollBy({ left: 200, behavior: 'smooth' })
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [selectedCategory, activeBrands])

  const handlePrevSlide = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -200, behavior: 'smooth' })
    }
  }

  const handleNextSlide = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 200, behavior: 'smooth' })
    }
  }

  const handleBrandTileClick = (brandName) => {
    setSelectedBrand(brandName)
    setSearchError('')
    setAppliedCategory(selectedCategory)
    setAppliedBrand(brandName)
    setAppliedLocation(selectedLocation)
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />

      <div className="container mx-auto px-4 pt-6">
        {/* Hero banner */}
        <section className="relative w-full h-[340px] md:h-[460px] rounded-3xl overflow-hidden shadow-md bg-[#9BBBD4]">
          <div className="absolute inset-0">
            <SafeImage
              src="/img/serviceimage.webp"
              fallbackSrc="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1600&h=800&fit=crop&q=80"
              alt="Service Centers"
              loading="eager"
              className="h-full w-full object-cover object-[70%_center]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, rgba(15, 23, 42, 0.82) 0%, rgba(30, 127, 176, 0.52) 48%, rgba(30, 127, 176, 0.08) 100%)`,
              }}
            />
          </div>

          <div className="relative z-10 px-6 md:px-12 h-full flex items-center">
            <div className="w-full max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.15em] text-white ring-1 ring-white/40">
                <FaTools className="text-[10px]" />
                SERVICE CENTERS
              </span>
              <h1 className="mt-3 text-2xl md:text-4xl font-extrabold text-white font-display leading-tight">
                Helping you connect to the right service centers
              </h1>
              <p className="text-xs md:text-sm text-white/90 mt-2 hidden sm:block">
                Locate verified workshops, dynamic servicing, and certified vehicle mechanics near you.
              </p>
            </div>
          </div>
        </section>

        {/* Search form */}
        <section className={`${card} relative z-20 mt-6 mx-2 md:mx-8 p-5 md:p-6 shadow-lg`}>
          <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="flex flex-col md:flex-row gap-4">
            {/* Category */}
            <div className="flex-1 relative" ref={categoryRef}>
              <label className={labelCls}>Select Category</label>
              <button
                type="button"
                onClick={() => {
                  setShowCategoryDropdown(!showCategoryDropdown)
                  setShowBrandDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className={`${fieldBtn} border-slate-200`}
              >
                <span className="text-slate-800 font-semibold text-sm">{selectedCategory}</span>
                <FaChevronDown className={`transition-transform text-slate-400 text-xs ${showCategoryDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showCategoryDropdown && (
                <div className={dropdownBox}>
                  {['Bike', 'Car', 'Tractor', 'EV'].map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setSelectedBrand('')
                        setSearchError('')
                        setShowCategoryDropdown(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors text-sm ${
                        selectedCategory === category
                          ? 'text-white font-semibold'
                          : 'text-slate-700 hover:bg-[#E6F3FA]'
                      }`}
                      style={selectedCategory === category ? { backgroundColor: SEA } : undefined}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Brand */}
            <div className="flex-1 relative" ref={brandRef}>
              <label className={labelCls}>Select Brand</label>
              <button
                type="button"
                onClick={() => {
                  setShowBrandDropdown(!showBrandDropdown)
                  setShowCategoryDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className={`${fieldBtn} ${searchError ? 'border-primary-red' : 'border-slate-200'}`}
              >
                <span className={`text-sm ${selectedBrand ? 'text-slate-800 font-semibold' : 'text-slate-400 font-medium'}`}>
                  {selectedBrand || 'Select Brand'}
                </span>
                <FaChevronDown className={`transition-transform text-slate-400 text-xs ${showBrandDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showBrandDropdown && (
                <div className={dropdownBox}>
                  {currentData.brands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(brand)
                        setSearchError('')
                        setShowBrandDropdown(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors text-sm ${
                        selectedBrand === brand
                          ? 'text-white font-semibold'
                          : 'text-slate-700 hover:bg-[#E6F3FA]'
                      }`}
                      style={selectedBrand === brand ? { backgroundColor: SEA } : undefined}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}
              {searchError && (
                <p className="mt-1.5 text-[11px] font-semibold text-primary-red flex items-center gap-1.5">
                  <FaExclamationCircle className="text-[10px]" />
                  {searchError}
                </p>
              )}
            </div>

            {/* Location */}
            <div className="flex-1 relative" ref={locationRef}>
              <label className={labelCls}>Select Location</label>
              <button
                type="button"
                onClick={() => {
                  setShowLocationDropdown(!showLocationDropdown)
                  setShowCategoryDropdown(false)
                  setShowBrandDropdown(false)
                }}
                className={`${fieldBtn} border-slate-200`}
              >
                <span className="text-slate-800 font-semibold text-sm">{selectedLocation}</span>
                <FaChevronDown className={`transition-transform text-slate-400 text-xs ${showLocationDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showLocationDropdown && (
                <div className={dropdownBox}>
                  {locations.map((location) => (
                    <button
                      key={location}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(location)
                        setShowLocationDropdown(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left transition-colors text-sm ${
                        selectedLocation === location
                          ? 'text-white font-semibold'
                          : 'text-slate-700 hover:bg-[#E6F3FA]'
                      }`}
                      style={selectedLocation === location ? { backgroundColor: SEA } : undefined}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 text-white rounded-xl font-bold hover:brightness-95 transition-all duration-300 flex items-center justify-center gap-2 shadow-md h-12"
                style={{ backgroundColor: SEA }}
              >
                <FaSearch className="text-sm" />
                <span>Search</span>
              </button>

              {isFilterActive && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="w-full md:w-auto px-5 py-3 bg-white text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all duration-300 flex items-center justify-center gap-2 h-12 border border-slate-200"
                  title="Reset Filters"
                >
                  <FaTimes className="text-sm" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </form>
        </section>
      </div>

      {/* Quick services strip */}
      <section className={`${card} mt-4 mx-2 md:mx-8 p-4 md:p-6`}>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm md:text-base font-extrabold text-slate-900 font-display">
              Popular {selectedCategory} Services in {selectedLocation}
            </h2>
            <p className="text-[11px] text-slate-500">
              Pick a service type or select a brand below to find nearby centers
            </p>
          </div>
          <span
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs"
            style={{ backgroundColor: SEA_TINT, color: SEA }}
          >
            <span className="h-2 w-2 rounded-full bg-[#1E7FB0] animate-ping" />
            Verified Workshops
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {[
            {
              title: 'Periodic Service',
              tag: 'Every 10k km',
              icon: FaWrench,
              bg: 'bg-sky-50 hover:bg-sky-100/80',
              border: 'border-sky-200 hover:border-sky-500',
              iconBg: 'bg-sky-500 text-white',
              titleColor: 'group-hover:text-sky-700',
            },
            {
              title: 'AC & Cooling',
              tag: 'Deep Check',
              icon: FaSnowflake,
              bg: 'bg-cyan-50 hover:bg-cyan-100/80',
              border: 'border-cyan-200 hover:border-cyan-500',
              iconBg: 'bg-cyan-500 text-white',
              titleColor: 'group-hover:text-cyan-700',
            },
            {
              title: 'Tyres & Wheel Care',
              tag: 'Align & Balance',
              icon: FaCog,
              bg: 'bg-indigo-50 hover:bg-indigo-100/80',
              border: 'border-indigo-200 hover:border-indigo-500',
              iconBg: 'bg-indigo-500 text-white',
              titleColor: 'group-hover:text-indigo-700',
            },
            {
              title: 'Denting & Paint',
              tag: 'Color Match',
              icon: FaPaintRoller,
              bg: 'bg-amber-50 hover:bg-amber-100/80',
              border: 'border-amber-200 hover:border-amber-500',
              iconBg: 'bg-amber-500 text-white',
              titleColor: 'group-hover:text-amber-700',
            },
            {
              title: 'Battery & Lights',
              tag: 'Quick Fix',
              icon: FaBolt,
              bg: 'bg-rose-50 hover:bg-rose-100/80',
              border: 'border-rose-200 hover:border-rose-500',
              iconBg: 'bg-rose-500 text-white',
              titleColor: 'group-hover:text-rose-700',
            },
            {
              title: 'Car Spa & Detailing',
              tag: 'Interior & Wash',
              icon: FaSoap,
              bg: 'bg-emerald-50 hover:bg-emerald-100/80',
              border: 'border-emerald-200 hover:border-emerald-500',
              iconBg: 'bg-emerald-500 text-white',
              titleColor: 'group-hover:text-emerald-700',
            },
          ].map((item) => {
            const ServiceIcon = item.icon
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setSearchError('')
                  setAppliedCategory(selectedCategory)
                  setAppliedLocation(selectedLocation)
                }}
                className={`p-3.5 rounded-2xl border ${item.bg} ${item.border} transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md active:scale-95 text-left group relative overflow-hidden`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div
                    className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <ServiceIcon className="text-sm" />
                  </div>
                  <FaArrowRight className="text-[10px] text-slate-400 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
                <p className={`text-xs font-extrabold text-slate-800 ${item.titleColor} transition-colors line-clamp-1`}>
                  {item.title}
                </p>
                <p className="text-[10px] font-medium text-slate-500 mt-0.5">{item.tag}</p>
              </button>
            )
          })}
        </div>
      </section>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            {/* Brand tiles */}
            {!selectedBrand && (
              <section className={`${card} p-6 relative`}>
                <div className="flex items-end justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 font-display">
                      {selectedCategory} Service Centers in {selectedLocation}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">Connect to the Authorized Service Center</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous brands"
                      className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-[#E6F3FA]"
                      style={{ color: SEA }}
                    >
                      <FaChevronLeft className="text-xs" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next brands"
                      className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-[#E6F3FA]"
                      style={{ color: SEA }}
                    >
                      <FaChevronRight className="text-xs" />
                    </button>
                  </div>
                </div>

                <div
                  ref={sliderRef}
                  className="w-full flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {activeBrands.map((brand, index) => (
                    <button
                      type="button"
                      key={index}
                      className="min-w-[140px] sm:min-w-[160px] bg-white rounded-xl p-4 hover:shadow-md transition-all duration-300 group border border-slate-200 hover:border-[#1E7FB0] text-center snap-start shrink-0"
                      onClick={() => handleBrandTileClick(brand.name)}
                    >
                      <div
                        className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full p-2 ring-4"
                        style={{ backgroundColor: '#fff', '--tw-ring-color': SEA_TINT }}
                      >
                        <SafeImage
                          src={brand.logo}
                          alt={brand.name}
                          fallbackSrc={LOGO_IMAGE_FALLBACK}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-xs font-bold text-slate-700 group-hover:text-[#1E7FB0] transition-colors truncate">
                        {brand.name}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <Link
                    to="/brands"
                    className="text-xs font-bold hover:underline inline-flex items-center gap-2"
                    style={{ color: SEA }}
                  >
                    View All Brands <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </section>
            )}

            {/* Results */}
            {appliedBrand && filteredServiceCenters.length > 0 && (
              <section className={`${card} p-6`}>
                <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mb-6 font-display">
                  Available {appliedCategory} Service Centers
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServiceCenters.map((center, index) => (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-2xl p-5 hover:border-[#1E7FB0] hover:shadow-md transition-all duration-300 flex flex-col justify-between group bg-white"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h4 className="font-bold text-sm md:text-base text-slate-900 group-hover:text-[#1E7FB0] transition-colors line-clamp-2">
                            {center.name}
                          </h4>
                          {center.preferred && (
                            <span
                              className="text-white text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wide shrink-0"
                              style={{ backgroundColor: SEA }}
                            >
                              PREFERRED
                            </span>
                          )}
                        </div>

                        <div className="space-y-2.5 mb-5">
                          <div className="flex items-start gap-2.5 text-slate-600">
                            <FaMapMarkerAlt className="mt-1 shrink-0 text-xs md:text-sm" style={{ color: SEA }} />
                            <span className="text-xs line-clamp-2">{center.address}</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-slate-600">
                            <FaPhone className="shrink-0 text-xs md:text-sm rotate-90" style={{ color: SEA }} />
                            <span className="text-xs font-semibold">{center.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                        <a
                          href={`tel:${center.phone.replace(/\s/g, '')}`}
                          className="px-3 py-2.5 bg-white text-slate-700 rounded-lg hover:bg-[#E6F3FA] transition-colors flex items-center justify-center gap-2 text-xs font-bold border border-slate-200"
                        >
                          <FaPhone className="rotate-90 text-xs" style={{ color: SEA }} />
                          <span>Call Dealer</span>
                        </a>
                        <button
                          type="button"
                          className="px-3 py-2.5 text-white text-xs font-bold rounded-lg hover:brightness-95 transition-all duration-300"
                          style={{ backgroundColor: SEA }}
                        >
                          Contact Dealer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* About */}
            <section className={`${card} p-6`}>
              <h3 className="text-lg font-extrabold text-slate-900 mb-3 font-display capitalize">
                New {appliedCategory.toLowerCase()} service centers
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-3">
                Auto Bazar lists {filteredServiceCenters.length * 12} {appliedCategory.toLowerCase()} service centers in India spread across {locations.length * 8} cities.
                Find authorized {appliedCategory.toLowerCase()} service centers near you. Get service center address, contact number, service timings,
                and more information. Book your {appliedCategory.toLowerCase()} service online and get the best deals on service and repairs.
              </p>
              <button type="button" className="text-xs font-bold hover:underline" style={{ color: SEA }}>
                Read More
              </button>
            </section>
            {/* Nearest cities */}
            <section className={`${card} p-6 md:p-7 overflow-hidden relative`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5"
                    style={{ backgroundColor: SEA_TINT, color: SEA }}
                  >
                    Regional Coverage
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 font-display">
                    {appliedCategory} Service Centers in Nearest Cities
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  Click a city to switch location instantly
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {nearbyCities.map((city, index) => {
                  const isActive = selectedLocation === city
                  const cityStyles = [
                    'bg-sky-50/80 text-sky-800 border-sky-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-indigo-800 border-indigo-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-teal-800 border-teal-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-amber-800 border-amber-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-cyan-800 border-cyan-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-emerald-800 border-emerald-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                    'bg-sky-50/80 text-rose-800 border-rose-200 hover:bg-sky-500 hover:text-white hover:border-sky-500',
                  ]
                  const styleCls = cityStyles[index % cityStyles.length]

                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(city)
                        setAppliedLocation(city)
                      }}
                      className={`group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md active:scale-95 ${
                        isActive
                          ? 'text-white border-transparent shadow-md -translate-y-0.5'
                          : styleCls
                      }`}
                      style={isActive ? { backgroundColor: SEA } : undefined}
                    >
                      <FaMapMarkerAlt
                        className={`text-[11px] transition-transform duration-300 group-hover:scale-110 ${
                          isActive ? 'text-white' : 'opacity-80 group-hover:text-white'
                        }`}
                      />
                      <span>{city}</span>
                      <FaArrowRight className="text-[9px] opacity-0 -ml-1 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:ml-0 group-hover:translate-x-0" />
                    </button>
                  )
                })}
              </div>
            </section>
            {/* Tools */}
            <section className={`${card} p-6 md:p-7 overflow-hidden relative`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5"
                    style={{ backgroundColor: SEA_TINT, color: SEA }}
                  >
                    Smart Auto Utilities
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 font-display">
                    Tools to help you
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  Everything you need before & after servicing your vehicle
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 md:gap-4">
                {tools.map((tool, index) => {
                  const Icon = tool.icon
                  return (
                    <div
                      key={index}
                      className={`group relative rounded-2xl border ${tool.border} bg-gradient-to-br ${tool.bg} p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg cursor-pointer overflow-hidden`}
                    >
                      {/* Decorative soft circle in corner */}
                      <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/60 transition-transform duration-500 group-hover:scale-150" />

                      <div className="relative z-10 flex items-start justify-between mb-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl ${tool.iconBg} flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                        >
                          <Icon className="text-white text-base" />
                        </div>

                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                          Explore <FaArrowRight className="text-[9px]" />
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h4 className={`text-sm font-extrabold text-slate-800 ${tool.textHover} transition-colors`}>
                          {tool.label}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                          {tool.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6">
            <div className={`${card} overflow-hidden`}>
              <SafeImage
                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=360&fit=crop&q=80"
                fallbackSrc={VEHICLE_IMAGE_FALLBACK}
                alt="Popular Vehicle"
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: SEA_TINT, color: SEA }}
                >
                  Popular Vehicle
                </span>
                <h4 className="text-base font-extrabold text-slate-900 mt-2 font-display">
                  Featured Performance
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Trusted listings and verified workshop support on Auto Bazar.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-xs font-extrabold text-slate-900">AUTO BAZAR</p>
                  <p className="text-xs font-semibold text-slate-600 mt-0.5">+91 90815 40775</p>
                </div>
              </div>
            </div>

            <div className={`${card} p-5`}>
              <h4 className="text-base font-extrabold text-slate-900 mb-4 font-display">
                Popular Cars
              </h4>
              <div className="space-y-3">
                {popularVehicles.map((vehicle, idx) => (
                  <div key={idx} className="flex items-center gap-3 group cursor-pointer">
                    <SafeImage
                      src={vehicle.image}
                      fallbackSrc={VEHICLE_IMAGE_FALLBACK}
                      alt={vehicle.name}
                      className="w-16 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 group-hover:text-[#1E7FB0] truncate">
                        {vehicle.name}
                      </p>
                      <p className="text-[11px] text-slate-500">{vehicle.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ServiceCenters