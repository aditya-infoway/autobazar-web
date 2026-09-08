import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SafeImage from '../components/ui/SafeImage'
import { LOGO_IMAGE_FALLBACK, VEHICLE_IMAGE_FALLBACK } from '../utils/images'
import Footer from '../components/Footer'
import { FaChevronDown, FaPhone, FaMapMarkerAlt, FaCar, FaUser, FaPlay, FaFileAlt, FaMoneyBillWave, FaUmbrella, FaArrowRight, FaSearch, FaChevronLeft, FaTimes, FaExclamationCircle } from 'react-icons/fa'

const ServiceCenters = () => {
  // Pending selections — these only reflect what the user is picking in the form,
  // they do NOT affect the results shown below until "Search" is clicked.
  const [selectedCategory, setSelectedCategory] = useState('Car')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('Ahmedabad')

  // Applied filters — these actually drive what's rendered in the results section.
  // They only change when handleSearch() runs (Search button clicked / brand tile clicked).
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

  // Used to populate the dropdown options in the form (based on pending selection)
  const currentData = vehicleData[selectedCategory] || vehicleData.Car

  // Used to render the actual results below — driven by APPLIED filters only
  const appliedData = vehicleData[appliedCategory] || vehicleData.Car
  const filteredServiceCenters = appliedBrand
    ? appliedData.serviceCenters.filter(sc => sc.name.toLowerCase().includes(appliedBrand.toLowerCase()))
    : appliedData.serviceCenters

  // Runs when the Search button is clicked (or a brand tile is picked directly)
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

  // Reset all filters (both pending and applied) back to their default state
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

  const tools = [
    { icon: FaCar, label: 'New Vehicles', color: 'primary-blue' },
    { icon: FaUser, label: 'Dealers', color: 'primary-red' },
    { icon: FaPlay, label: 'Vehicle Videos', color: 'primary-blue' },
    { icon: FaFileAlt, label: 'User Reviews', color: 'primary-red' },
    { icon: FaMoneyBillWave, label: 'Loan', color: 'primary-blue' },
    { icon: FaUmbrella, label: 'Insurance', color: 'primary-red' },
  ]

  // Explore/browse tiles — reflect the pending category so users can browse before applying
  const activeBrands = allBrands.filter(brand => brand.category === selectedCategory || selectedCategory === 'All')

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider || activeBrands.length <= 4) return

    const interval = setInterval(() => {
      if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
        slider.scrollTo({ scrollLeft: 0, behavior: 'smooth' })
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

  // Clicking a brand tile is a direct, explicit pick — select it and apply immediately
  const handleBrandTileClick = (brandName) => {
    setSelectedBrand(brandName)
    setSearchError('')
    setAppliedCategory(selectedCategory)
    setAppliedBrand(brandName)
    setAppliedLocation(selectedLocation)
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />

      <div className="container mx-auto px-4 pt-6 space-y-6">
        <section className="relative w-full h-[200px] md:h-[320px] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="absolute inset-0">
            <SafeImage
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1600&h=800&fit=crop&q=80"
              alt="Service Centers"
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>

          <div className="relative z-10 px-6 md:px-12 h-full flex items-center">
            <div className="w-full max-w-xl">
              <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-white font-display leading-tight drop-shadow-sm">
                Helping you connect to the right service centers
              </h1>
              <p className="text-xs md:text-sm text-gray-200 mt-2 opacity-90 hidden sm:block">
                Locate verified workshops, dynamic servicing, and certified vehicle mechanics near you.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-5 md:p-6 border border-gray-100">
          <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative" ref={categoryRef}>
              <label className="block text-xs font-bold text-gray-600 mb-2">Select Category</label>
              <button
                type="button"
                onClick={() => {
                  setShowCategoryDropdown(!showCategoryDropdown)
                  setShowBrandDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between hover:border-primary-blue transition-all text-left"
              >
                <span className="text-gray-800 font-semibold text-sm">{selectedCategory}</span>
                <FaChevronDown className={`transition-transform text-gray-500 text-xs ${showCategoryDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showCategoryDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto">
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
                      className={`w-full px-4 py-2.5 text-left hover:bg-primary-blue hover:text-white transition-colors text-sm ${selectedCategory === category ? 'bg-primary-blue text-white font-semibold' : 'text-gray-700'
                        }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 relative" ref={brandRef}>
              <label className="block text-xs font-bold text-gray-600 mb-2">Select Brand</label>
              <button
                type="button"
                onClick={() => {
                  setShowBrandDropdown(!showBrandDropdown)
                  setShowCategoryDropdown(false)
                  setShowLocationDropdown(false)
                }}
                className={`w-full px-4 py-3 bg-gray-50 border rounded-xl flex items-center justify-between hover:border-primary-blue transition-all text-left ${searchError ? 'border-primary-red' : 'border-gray-200'
                  }`}
              >
                <span className={`text-sm ${selectedBrand ? 'text-gray-800 font-semibold' : 'text-gray-400 font-medium'}`}>
                  {selectedBrand || 'Select Brand'}
                </span>
                <FaChevronDown className={`transition-transform text-gray-500 text-xs ${showBrandDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showBrandDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto">
                  {currentData.brands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        setSelectedBrand(brand)
                        setSearchError('')
                        setShowBrandDropdown(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left hover:bg-primary-blue hover:text-white transition-colors text-sm ${selectedBrand === brand ? 'bg-primary-blue text-white font-semibold' : 'text-gray-700'
                        }`}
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

            <div className="flex-1 relative" ref={locationRef}>
              <label className="block text-xs font-bold text-gray-600 mb-2">Select Location</label>
              <button
                type="button"
                onClick={() => {
                  setShowLocationDropdown(!showLocationDropdown)
                  setShowCategoryDropdown(false)
                  setShowBrandDropdown(false)
                }}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between hover:border-primary-blue transition-all text-left"
              >
                <span className="text-gray-800 font-semibold text-sm">{selectedLocation}</span>
                <FaChevronDown className={`transition-transform text-gray-500 text-xs ${showLocationDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showLocationDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto">
                  {locations.map((location) => (
                    <button
                      key={location}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(location)
                        setShowLocationDropdown(false)
                      }}
                      className={`w-full px-4 py-2.5 text-left hover:bg-primary-blue hover:text-white transition-colors text-sm ${selectedLocation === location ? 'bg-primary-blue text-white font-semibold' : 'text-gray-700'
                        }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-primary-red text-white rounded-xl font-bold hover:bg-opacity-95 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-98 shadow-sm h-11 md:h-12"
              >
                <FaSearch className="text-sm" />
                <span>Search</span>
              </button>

              {isFilterActive && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="w-full md:w-auto px-5 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-98 shadow-sm h-11 md:h-12 border border-gray-200"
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

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          <div className="lg:col-span-3 space-y-6">

            {!selectedBrand && (
              <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative group/section">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 font-display">
                  {selectedCategory} Service Centers in {selectedLocation}
                </h2>
                <p className="text-xs text-gray-500 mb-6">Connect to the Authorized Service Center</p>

                <div className="relative w-full flex items-center">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    className="absolute -left-2 z-10 p-2 bg-white rounded-full shadow-lg border border-gray-100 hover:text-primary-blue transition-all opacity-0 group-hover/section:opacity-100 hidden sm:block"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>

                  <div
                    ref={sliderRef}
                    className="w-full flex gap-4 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-2"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {activeBrands.map((brand, index) => (
                      <div
                        key={index}
                        className="min-w-[140px] sm:min-w-[160px] bg-gray-50 rounded-xl p-3 hover:bg-white hover:shadow-md transition-all duration-300 cursor-pointer group border border-gray-100 hover:border-primary-blue text-center snap-start shrink-0"
                        onClick={() => handleBrandTileClick(brand.name)}
                      >
                        <div className="w-full h-12 flex items-center justify-center mb-2 p-1">
                          <SafeImage
                            src={brand.logo}
                            alt={brand.name}
                            fallbackSrc={LOGO_IMAGE_FALLBACK}
                            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="text-xs font-bold text-gray-600 group-hover:text-primary-blue transition-colors truncate">
                          {brand.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="absolute -right-2 z-10 p-2 bg-white rounded-full shadow-lg border border-gray-100 hover:text-primary-blue transition-all opacity-0 group-hover/section:opacity-100 hidden sm:block"
                  >
                    <FaChevronDown className="text-xs -rotate-90" />
                  </button>
                </div>

                <div className="mt-4">
                  <Link to="/brands" className="text-primary-blue text-xs font-bold hover:text-primary-red transition-colors inline-flex items-center gap-2">
                    View All Brands <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </section>
            )}

            {appliedBrand && filteredServiceCenters.length > 0 && (
              <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6 font-display">
                  Available {appliedCategory} Service Centers
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServiceCenters.map((center, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-xl p-5 hover:border-primary-blue hover:shadow-md transition-all duration-300 flex flex-col justify-between group bg-white"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <h4 className="font-bold text-sm md:text-base text-gray-900 group-hover:text-primary-blue transition-colors line-clamp-2">
                            {center.name}
                          </h4>
                          {center.preferred && (
                            <span className="bg-primary-blue text-white text-[9px] px-1.5 py-0.5 rounded font-bold tracking-wide shrink-0">
                              PREFERRED
                            </span>
                          )}
                        </div>

                        <div className="space-y-2.5 mb-5">
                          <div className="flex items-start gap-2.5 text-gray-600">
                            <FaMapMarkerAlt className="text-primary-blue mt-1 shrink-0 text-xs md:text-sm" />
                            <span className="text-xs line-clamp-2">{center.address}</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-gray-600">
                            <FaPhone className="text-primary-blue shrink-0 text-xs md:text-sm inline-block rotate-90 text-primary-blue text-xs" />
                            <span className="text-xs font-semibold">{center.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                        <a
                          href={`tel:${center.phone.replace(/\s/g, '')}`}
                          className="px-3 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 text-xs font-bold border border-gray-200"
                        >
                          <FaPhone className="inline-block rotate-90 text-primary-blue text-xs" />
                          <span>Call Dealer</span>
                        </a>
                        <button className="px-3 py-2 bg-primary-red text-white text-xs font-bold rounded-lg hover:bg-opacity-95 transition-all duration-300">
                          Contact Dealer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3 font-display capitalize">
                New {appliedCategory.toLowerCase()} service centers
              </h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
                Auto Bazar lists {filteredServiceCenters.length * 12} {appliedCategory.toLowerCase()} service centers in India spread across {locations.length * 8} cities.
                Find authorized {appliedCategory.toLowerCase()} service centers near you. Get service center address, contact number, service timings,
                and more information. Book your {appliedCategory.toLowerCase()} service online and get the best deals on service and repairs.
              </p>
              <button className="text-primary-blue text-xs font-bold hover:text-primary-red transition-colors">
                Read More
              </button>
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 font-display">
                {appliedCategory} Service Centers in Nearest Cities
              </h3>
              <div className="flex flex-wrap gap-2">
                {nearbyCities.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedLocation(city)}
                    className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-primary-blue hover:text-white border border-gray-100 transition-all duration-200 text-xs font-bold"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6 font-display text-center">
                Tools to help you
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {tools.map((tool, index) => {
                  const Icon = tool.icon
                  const bgColor = tool.color === 'primary-blue' ? 'bg-primary-blue' : 'bg-primary-red'
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center p-3 rounded-xl hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100 transition-all duration-300 cursor-pointer group text-center"
                    >
                      <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform shadow-sm`}>
                        <Icon className="text-base text-white" />
                      </div>
                      <p className="text-[11px] text-gray-600 font-bold group-hover:text-primary-blue transition-colors line-clamp-2">
                        {tool.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <SafeImage
                src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop"
                alt="Advertisement"
                className="mb-4 h-36 w-full rounded-xl object-cover"
              />
              <h4 className="font-bold text-gray-900 text-sm mb-1">Popular Vehicle</h4>
              <p className="text-gray-500 text-[11px] mb-4">No.1 in Mid size segment. Price: 10.79 Lakhs</p>
              <div className="text-xs text-gray-500 pt-3 border-t border-gray-100">
                <p className="font-bold text-gray-700">AUTO BAZAR</p>
                <p className="font-semibold text-[11px] mt-0.5">+91 90815 40775</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <h4 className="font-bold text-gray-900 text-sm mb-4 capitalize">Popular {appliedCategory.toLowerCase()}s</h4>
              <div className="space-y-3">
                {popularVehicles.slice(0, 5).map((vehicle, index) => (
                  <Link
                    key={index}
                    to="/vehicles"
                    className="flex gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <SafeImage
                      src={vehicle.image}
                      alt={vehicle.name}
                      fallbackSrc={VEHICLE_IMAGE_FALLBACK}
                      className="h-12 w-14 rounded-lg object-cover shrink-0 transition-transform group-hover:scale-102"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-xs text-gray-800 group-hover:text-primary-blue transition-colors truncate">
                        {vehicle.name}
                      </h5>
                      <p className="text-[11px] text-gray-500 mt-0.5">{vehicle.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                to="/vehicles"
                className="text-primary-blue font-bold hover:text-primary-red transition-colors inline-flex items-center gap-1.5 mt-4 text-xs"
              >
                View All Popular {appliedCategory}s <FaArrowRight className="text-[9px]" />
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ServiceCenters