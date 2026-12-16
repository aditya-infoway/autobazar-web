// src/pages/VehicleDetail.jsx
import { useState, useEffect, useMemo } from 'react'
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom'
import {
  FaHeart,
  FaShareAlt,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheck,
  FaBalanceScale,
  FaGasPump,
  FaCogs,
  FaTachometerAlt,
  FaUserFriends,
  FaChevronLeft,
  FaChevronRight,
  FaStar,
  FaSearchPlus,
  FaSyncAlt,
  FaShieldAlt,
} from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import EMICalculator from '../components/EMICalculator'
import GetBestPriceModal from '../components/GetBestPriceModal'
import LocationSelector from '../components/location/LocationSelector'
import { useCity } from '../context/CityContext'
import { adjustPriceDisplayForCity } from '../data/cityConfig'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useCompareList } from '../hooks/useCompareList'
import { useWishlist } from '../hooks/useWishlist'
import SafeImage from '../components/ui/SafeImage'
import { getVehicleDetailBySlug } from '../data/vehicleDetailsData'

function parseLakhRupee(str) {
  const m = String(str).match(/([\d,.]+)\s*Lakh/i)
  if (m) {
    const n = parseFloat(m[1].replace(/,/g, ''))
    if (!Number.isNaN(n)) return Math.round(n * 100000)
  }
  return 800000
}

const COLOR_OPTIONS = [
  { name: 'Midnight Black', className: 'bg-slate-900' },
  { name: 'Pearl White', className: 'bg-slate-100' },
  { name: 'Racing Red', className: 'bg-red-600' },
  { name: 'Ocean Blue', className: 'bg-blue-700' },
]

const VehicleDetail = () => {
  const { id, category } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { cityId, priceMultiplier } = useCity()
  const { addView } = useRecentlyViewed()
  const { add, canAdd, isInCompare, resolveKeyByName } = useCompareList()
  const { toggle: toggleWishlist, isInWishlist } = useWishlist()

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [activeTab, setActiveTab] = useState('overview')
  const [leadOpen, setLeadOpen] = useState(false)
  const [exitShown, setExitShown] = useState(false)

  // Interactive Hover Zoom & 360° Drag Rotation State
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })
  const [is360Mode, setIs360Mode] = useState(false)
  const [dragStartX, setDragStartX] = useState(null)

  useEffect(() => {
    const h = () => setLeadOpen(true)
    window.addEventListener('autobazar:open-lead', h)
    return () => window.removeEventListener('autobazar:open-lead', h)
  }, [])

  useEffect(() => {
    const el = document.documentElement
    const onLeave = (e) => {
      if (leadOpen || exitShown) return
      if (typeof e.clientY === 'number' && e.clientY <= 0) {
        setExitShown(true)
        setLeadOpen(true)
      }
    }
    el.addEventListener('mouseleave', onLeave)
    return () => el.removeEventListener('mouseleave', onLeave)
  }, [leadOpen, exitShown])

  const vehicleName = id
    ? id.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : ''

  const compareVehicle = location.state?.vehicleFromCompare

  const vehicleData = useMemo(() => {
    const base = getVehicleDetailBySlug(id, vehicleName)
    if (!compareVehicle) return base

    const formattedPrice =
      typeof compareVehicle.price === 'number'
        ? `₹ ${(compareVehicle.price / 100000).toFixed(2)} Lakh`
        : compareVehicle.price || base.price

    const compareImg = compareVehicle.image
    const mergedImages = compareImg
      ? [compareImg, ...(base.images || []).filter((img) => img !== compareImg)]
      : base.images

    return {
      ...base,
      name: `${compareVehicle.brand || ''} ${compareVehicle.name || base.name}`.trim(),
      brand: compareVehicle.brand || base.brand,
      price: formattedPrice,
      rating: compareVehicle.rating || base.rating,
      fuelType: compareVehicle.fuel || base.fuelType,
      transmission: compareVehicle.transmission || base.transmission,
      mileage: compareVehicle.mileage
        ? `${compareVehicle.mileage} kmpl`
        : compareVehicle.range
          ? `${compareVehicle.range} km`
          : base.mileage,
      seating: compareVehicle.seating
        ? `${compareVehicle.seating} Seater`
        : base.seating,
      images: mergedImages,
      variants:
        base.variants && base.variants.length > 0
          ? [
            {
              ...base.variants[0],
              name: `${compareVehicle.name} Standard`,
              price: formattedPrice,
            },
            ...base.variants.slice(1),
          ]
          : base.variants,
    }
  }, [id, vehicleName, compareVehicle])

  useEffect(() => {
    setSelectedImage(0)
    setSelectedVariant(0)
  }, [id])


  const variantObj = vehicleData.variants[selectedVariant] || vehicleData.variants[0]
  const variantPriceStr = variantObj?.price

  const emiPrincipal = useMemo(
    () => parseLakhRupee(variantPriceStr),
    [variantPriceStr]
  )

  const approxMonthlyEmi = useMemo(() => {
    const monthlyRate = 0.095 / 12
    const months = 60
    const loan = emiPrincipal * 0.85
    const emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
    return Math.round(emi).toLocaleString('en-IN')
  }, [emiPrincipal])

  const displayPrice = useMemo(
    () => adjustPriceDisplayForCity(vehicleData.price, priceMultiplier),
    [vehicleData.price, priceMultiplier]
  )

  const catalogKey = resolveKeyByName(vehicleData.name)
  const compareAdded = Boolean(catalogKey && isInCompare(catalogKey))
  const wishlistKey = `${vehicleName}-${category}`
  const wishlisted = isInWishlist(wishlistKey)

  useEffect(() => {
    addView({
      slug: id,
      category: category || 'car',
      name: vehicleData.name,
      image: vehicleData.images[0],
      price: displayPrice,
    })
  }, [id, category, vehicleData.name, displayPrice, addView])

  const categoryLabel = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'Car'

  const quickSpecs = [
    { icon: FaGasPump, label: 'Fuel', value: vehicleData.fuelType },
    { icon: FaCogs, label: 'Transmission', value: vehicleData.transmission },
    { icon: FaTachometerAlt, label: 'Mileage', value: vehicleData.mileage },
    { icon: FaUserFriends, label: 'Seating', value: vehicleData.seating },
  ]

  const jumpTabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'variants', label: 'Variants & Price' },
    { id: 'specs', label: 'Specs & Features' },
    { id: 'emi', label: 'EMI Calculator' },
  ]

  const handleJump = (tabId) => {
    setActiveTab(tabId)
    const el = document.getElementById(`section-${tabId}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const prevImage = () =>
    setSelectedImage((prev) => (prev - 1 + vehicleData.images.length) % vehicleData.images.length)
  const nextImage = () =>
    setSelectedImage((prev) => (prev + 1) % vehicleData.images.length)

  // Hover Zoom + 360° Drag Handlers
  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (is360Mode) {
      if (dragStartX !== null) {
        const delta = e.clientX - dragStartX
        if (Math.abs(delta) > 45) {
          setDragStartX(e.clientX)
          if (delta > 0) nextImage()
          else prevImage()
        }
      }
      return
    }
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) })
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] pb-14 overflow-x-hidden max-w-full">
      <Header />

     <main className="container mx-auto px-4 md:px-6 pt-2 pb-6 md:py-4 max-w-[1400px]">
        {/* Sticky Location Selector */}
       <div className="sticky sticky-below-header z-30 px-3 md:px-0 mb-2 bg-[#F4F6FA]/95 backdrop-blur border-b border-gray-200/80 md:static md:border-0 md:bg-transparent">
          <LocationSelector />
        </div>

        {/* Modern Hero Title Header (No Breadcrumb) */}
        <div
          id="section-overview"
          className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-gray-200/80 rounded-2xl p-4 md:p-5 mb-3 shadow-sm"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/vehicles"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 hover:bg-primary-blue hover:text-white text-xs font-bold text-gray-700 transition-colors"
              >
                <FaChevronLeft className="text-[9px]" />
                <span>All Vehicles</span>
              </Link>
              <span className="px-2.5 py-1 rounded-full bg-blue-50 text-primary-blue text-[11px] font-bold uppercase tracking-wider">
                {vehicleData.year} {categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-700 text-[11px] font-bold">
                <FaStar className="text-amber-400 text-[10px]" />
                {vehicleData.rating} / 5
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-gray-900 tracking-tight">
              {vehicleData.year} {vehicleData.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                <FaMapMarkerAlt className="text-primary-red text-xs" />
                {cityId || 'Ahmedabad, Gujarat'}
              </span>
              <span>•</span>
              <span>{vehicleData.brand} Certified Showroom</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">Instant Offers Available</span>
            </p>
          </div>

          {/* Color Swatches */}
          <div className="flex flex-col items-start md:items-end gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
              Color: <span className="text-gray-800">{COLOR_OPTIONS[selectedColor].name}</span>
            </span>
            <div className="flex items-center gap-2">
              {COLOR_OPTIONS.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColor(idx)}
                  className={`w-6 h-6 rounded-full border border-gray-300 transition-all ${color.className} ${selectedColor === idx ? 'ring-2 ring-primary-blue ring-offset-2 scale-110' : 'opacity-80 hover:opacity-100'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sub-Navigation Jump Tabs */}
        <div className="bg-white border border-gray-200/80 rounded-xl px-4 md:px-6 mb-3.5 shadow-sm overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-7 min-w-max">
            {jumpTabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleJump(tab.id)}
                  className={`py-3.5 text-xs md:text-sm font-bold uppercase tracking-wide border-b-2 transition-colors ${isActive
                    ? 'border-primary-red text-primary-red'
                    : 'border-transparent text-gray-500 hover:text-primary-blue'
                    }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Gallery with Vertical Thumbnails + 360° & Hover Zoom */}
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-3 md:p-4">
              <div className="flex flex-col-reverse sm:flex-row gap-3">
                {/* Vertical Thumbnails */}
                <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:w-24 flex-shrink-0 scrollbar-hide">
                  {vehicleData.images.map((img, index) => {
                    const labels = ['Exterior', 'Angle 2', 'Showcase']
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        className={`relative flex-shrink-0 w-24 h-16 sm:w-full sm:h-20 rounded-xl overflow-hidden border-2 transition-all group ${selectedImage === index
                          ? 'border-primary-red ring-2 ring-primary-red/20'
                          : 'border-gray-200 opacity-75 hover:opacity-100'
                          }`}
                      >
                        <SafeImage
                          src={img}
                          alt={`${vehicleData.name} ${labels[index] || index + 1}`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white bg-black/60 rounded px-1 py-0.5 text-center truncate">
                          {labels[index] || `View ${index + 1}`}
                        </span>
                      </button>
                    )
                  })}

                  {/* 360° Toggle Thumbnail Tile */}
                  <button
                    type="button"
                    onClick={() => {
                      setIs360Mode((prev) => !prev)
                      setIsZoomed(false)
                    }}
                    className={`flex-shrink-0 w-24 h-16 sm:w-full sm:h-20 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${is360Mode
                      ? 'border-primary-blue bg-primary-blue text-white shadow-md'
                      : 'border-dashed border-gray-300 bg-gray-50 text-primary-blue hover:border-primary-blue'
                      }`}
                  >
                    <FaSyncAlt className={`text-sm ${is360Mode ? 'animate-spin' : ''}`} />
                    <span className="text-[10px] font-extrabold uppercase tracking-wide">360° Spin</span>
                  </button>
                </div>

                {/* Main Interactive Image Stage */}
                <div
                  onMouseEnter={() => {
                    if (!is360Mode) setIsZoomed(true)
                  }}
                  onMouseLeave={() => {
                    setIsZoomed(false)
                    setDragStartX(null)
                  }}
                  onMouseDown={(e) => {
                    if (is360Mode) setDragStartX(e.clientX)
                  }}
                  onMouseUp={() => setDragStartX(null)}
                  onMouseMove={handleStageMouseMove}
                  className={`relative flex-1 rounded-2xl overflow-hidden bg-slate-950 h-64 sm:h-[27rem] select-none ${is360Mode ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                    }`}
                >
                  <SafeImage
                    src={vehicleData.images[selectedImage]}
                    alt={vehicleData.name}
                    style={
                      isZoomed && !is360Mode
                        ? {
                          transform: 'scale(1.8)',
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        }
                        : {
                          transform: 'scale(1)',
                          transformOrigin: '50% 50%',
                        }
                    }
                    className="h-full w-full object-cover transition-transform duration-200 ease-out pointer-events-none"
                    loading={selectedImage === 0 ? 'eager' : 'lazy'}
                  />

                  {/* Top-Left Mode Indicator Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setIs360Mode((prev) => !prev)
                        setIsZoomed(false)
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold backdrop-blur-md shadow transition-colors ${is360Mode
                        ? 'bg-primary-red text-white'
                        : 'bg-black/60 text-white hover:bg-black/80'
                        }`}
                    >
                      <FaSyncAlt className={`text-[10px] ${is360Mode ? 'animate-spin' : ''}`} />
                      <span>{is360Mode ? '360° Active (Drag Left/Right)' : '360° View'}</span>
                    </button>

                    {!is360Mode && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/90 text-gray-800 text-[10px] font-bold shadow">
                        <FaSearchPlus className="text-primary-blue text-[10px]" />
                        <span>{isZoomed ? 'Zoom Active' : 'Hover to Zoom'}</span>
                      </span>
                    )}
                  </div>

                  {/* Top-Right Wishlist & Share */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleWishlist({
                          id: wishlistKey,
                          category: category || 'car',
                          slug: id,
                          name: vehicleData.name,
                          brand: vehicleData.brand,
                          price: displayPrice,
                          image: vehicleData.images[0],
                          mileage: vehicleData.mileage,
                          fuelType: vehicleData.fuelType,
                        })
                      }}
                      className={`p-2.5 rounded-full shadow-md backdrop-blur-sm transition-transform hover:scale-105 ${wishlisted ? 'bg-red-100 text-red-600' : 'bg-white/95 text-gray-600'
                        }`}
                      aria-label="Add to wishlist"
                    >
                      <FaHeart className="text-sm" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (navigator.share) {
                          navigator.share({ title: vehicleData.name, url: window.location.href }).catch(() => { })
                        }
                      }}
                      className="bg-white/95 text-gray-600 p-2.5 rounded-full shadow-md backdrop-blur-sm hover:scale-105 transition-transform"
                      aria-label="Share"
                    >
                      <FaShareAlt className="text-sm" />
                    </button>
                  </div>

                  {/* Bottom Counter & Prev/Next Arrows */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-xs font-semibold">
                    Angle {selectedImage + 1} / {vehicleData.images.length}
                  </div>
                  <div className="absolute bottom-3 right-3 flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        prevImage()
                      }}
                      aria-label="Previous angle"
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <FaChevronLeft className="text-xs" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        nextImage()
                      }}
                      aria-label="Next angle"
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                    >
                      <FaChevronRight className="text-xs" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Trust Badges Strip */}
              <div className="grid grid-cols-3 gap-2.5 mt-4 pt-3 border-t border-gray-100 text-center">
                <div className="bg-blue-50/60 rounded-xl py-2 px-3">
                  <p className="text-[11px] font-extrabold text-primary-blue">Verified Listing</p>
                  <p className="text-[10px] text-gray-500">Updated {vehicleData.year} Pricing</p>
                </div>
                <div className="bg-emerald-50/70 rounded-xl py-2 px-3">
                  <p className="text-[11px] font-extrabold text-emerald-700">EMI from ₹{approxMonthlyEmi}/mo</p>
                  <p className="text-[10px] text-gray-500">Easy Dealer Finance</p>
                </div>
                <div className="bg-amber-50/70 rounded-xl py-2 px-3">
                  <p className="text-[11px] font-extrabold text-amber-700">Priority Test Drive</p>
                  <p className="text-[10px] text-gray-500">At Nearest Showroom</p>
                </div>
              </div>
            </div>


            {/* Variants Selector */}

            <div
              id="section-variants"
              className="w-full max-w-full rounded-2xl bg-white border border-gray-200/80 shadow-sm p-4 sm:p-5 md:p-6 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="min-w-0">
                  <h2 className="text-lg font-display font-extrabold text-gray-900">Select Variant</h2>
                  <p className="text-xs text-gray-500">Choose a trim to update estimated EMI &amp; offers</p>
                </div>
                <span className="shrink-0 text-xs font-bold text-primary-blue bg-blue-50 px-3 py-1 rounded-full">
                  {vehicleData.variants.length} Variants
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {vehicleData.variants.map((variant, index) => {
                  const active = selectedVariant === index
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(index)}
                      className={`w-full min-w-0 text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all overflow-hidden ${active
                          ? 'border-primary-blue bg-blue-50/40 shadow-sm'
                          : 'border-gray-200/80 hover:border-gray-300 bg-white'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-2 w-full min-w-0">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-extrabold text-sm text-gray-900">{variant.name}</h3>
                            {active && (
                              <span className="shrink-0 px-2 py-0.5 rounded bg-primary-blue text-white text-[10px] font-bold">
                                Selected
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-1 break-words">
                            {variant.features.join(' • ')}
                          </p>
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-primary-red shrink-0 text-right">
                          {variant.price}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Specifications */}
            <div
              id="section-specs"
              className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                <div>
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1"
                    style={{ backgroundColor: '#E6F3FA', color: '#1E7FB0' }}
                  >
                    Detailed Tech Sheet
                  </span>
                  <h2
                    className="text-lg sm:text-xl font-extrabold"
                    style={{ color: '#0F294A' }}
                  >
                    Specifications &amp; Features
                  </h2>
                </div>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{ backgroundColor: '#F4F9FD', color: '#0F294A' }}
                >
                  {Object.keys(vehicleData.specifications || {}).length} Categories
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {Object.entries(vehicleData.specifications || {}).map(
                  ([specCategory, specs]) => (
                    <div
                      key={specCategory}
                      className="rounded-2xl border border-slate-200/90 bg-[#F4F9FD]/60 hover:border-[#1E7FB0]/60 transition-colors overflow-hidden flex flex-col"
                    >
                      <div
                        className="px-4 py-2.5 text-white flex items-center justify-between"
                        style={{
                          background:
                            'linear-gradient(120deg, #0F294A 0%, #1E7FB0 100%)',
                        }}
                      >
                        <h3 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-sky-200 inline-block" />
                          {specCategory}
                        </h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-sky-100">
                          {Object.keys(specs).length} specs
                        </span>
                      </div>

                      <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-white/80 flex-1">
                        {Object.entries(specs).map(([key, value]) => (
                          <div
                            key={key}
                            className="rounded-xl border border-slate-200/80 bg-[#F4F9FD] px-3 py-2.5 flex items-start gap-2.5 hover:border-[#1E7FB0] transition-colors"
                          >
                            <span
                              className="mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                              style={{ backgroundColor: '#E6F3FA', color: '#1E7FB0' }}
                            >
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[11px] font-semibold text-slate-500 truncate">
                                {key}
                              </p>
                              <p
                                className="text-xs sm:text-sm font-extrabold mt-0.5 break-words"
                                style={{ color: '#0F294A' }}
                              >
                                {value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Interactive EMI Calculator */}

            <div
              id="section-emi"
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
            >
              <div
                className="px-5 py-4 md:px-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                style={{
                  background:
                    'linear-gradient(120deg, #0F294A 0%, #1E7FB0 100%)',
                }}
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-sky-100 mb-1">
                    Finance &amp; Monthly Plan
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-white">
                    EMI Calculator — {variantObj.name}
                  </h2>
                  <p className="text-xs text-sky-100/90 mt-0.5">
                    Adjust loan tenure and down payment to estimate monthly cost
                  </p>
                </div>

                <Link
                  to="/compare"
                  className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold shadow-2xs transition hover:bg-sky-50"
                  style={{ color: '#0F294A' }}
                >
                  <FaBalanceScale className="text-xs" style={{ color: '#1E7FB0' }} />
                  Compare Models
                </Link>
              </div>

              <div className="p-5 md:p-6 bg-[#F4F9FD]/60">
                <div className="rounded-2xl bg-white border border-slate-200/90 p-3 sm:p-4">
                  <EMICalculator
                    key={selectedVariant}
                    vehiclePrice={emiPrincipal}
                    showChart
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Deep-Navy Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-[#0B1739] via-[#102354] to-[#17337A] text-white p-5 md:p-6 shadow-xl border border-blue-900/40">
              <div className="pb-4 border-b border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                    Price Summary • {variantObj.name}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    <FaShieldAlt className="text-[9px]" /> Best Deal
                  </span>
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-white mt-1.5">{displayPrice}</p>
                <p className="text-[11px] text-blue-200/85 mt-1">
                  Selected trim: <strong className="text-white">{variantPriceStr}</strong> • EMI ~₹{approxMonthlyEmi}/mo
                </p>
              </div>

              {/* 2x2 Quick Specs */}
              <div className="grid grid-cols-2 gap-2.5 my-4">
                {quickSpecs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-2.5 bg-white/10 border border-white/10 rounded-xl px-3 py-2.5">
                    <Icon className="text-blue-300 text-sm flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-blue-200/80 leading-tight">{label}</p>
                      <p className="text-xs font-bold text-white truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Features */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 mb-5">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-2.5">
                  Key Highlights
                </h3>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                  {vehicleData.features.slice(0, 6).map((feature, index) => (
                    <div key={index} className="flex items-center text-xs text-blue-50">
                      <FaCheck className="text-emerald-400 mr-1.5 text-[10px] shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setLeadOpen(true)}
                  className="w-full rounded-xl py-3 text-sm font-bold text-white bg-gradient-to-r from-primary-red to-primary-red-end shadow-lg transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  Get Best Price & Offers
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLeadOpen(true)}
                    className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white py-2.5 text-xs font-bold transition-colors"
                  >
                    Book Test Drive
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (catalogKey && !compareAdded && canAdd) add(catalogKey)
                      navigate('/compare')
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-white text-[#0B1739] py-2.5 text-xs font-bold hover:bg-blue-50 transition-colors"
                  >
                    <FaBalanceScale className="text-xs" />
                    {compareAdded ? 'In Compare' : 'Compare'}
                  </button>
                </div>
              </div>

              {/* Contact Dealer */}
              <div className="mt-5 pt-4 border-t border-white/10 space-y-1.5 text-xs text-blue-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-2">
                  Authorized Dealer
                </p>
                <div className="flex items-center gap-2">
                  <FaPhone className="text-blue-300 text-xs shrink-0" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaEnvelope className="text-blue-300 text-xs shrink-0" />
                  <span>dealer@autobazar.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-300 text-xs shrink-0" />
                  <span>{cityId || 'Ahmedabad, Gujarat'}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />

      <GetBestPriceModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        vehicleName={vehicleData.name}
        vehicleSlug={id}
        category={category}
      />
    </div>
  )
}

export default VehicleDetail