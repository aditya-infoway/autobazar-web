import { useState, useEffect, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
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

function parseLakhRupee(str) {
  const m = String(str).match(/([\d,.]+)\s*Lakh/i)
  if (m) {
    const n = parseFloat(m[1].replace(/,/g, ''))
    if (!Number.isNaN(n)) return Math.round(n * 100000)
  }
  return 800000
}

const VehicleDetail = () => {
  const { id, category } = useParams()
  const navigate = useNavigate()
  const { priceMultiplier } = useCity()
  const { addView } = useRecentlyViewed()
  const { add, canAdd, isInCompare, resolveKeyByName } = useCompareList()
  const { toggle: toggleWishlist, isInWishlist } = useWishlist()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [leadOpen, setLeadOpen] = useState(false)
  const [exitShown, setExitShown] = useState(false)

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

  const vehicleData = {
    name: vehicleName || 'Maruti Swift',
    brand: 'Maruti',
    price: '₹ 5.73 - 8.67 Lakh',
    year: '2024',
    fuelType: 'Petrol',
    transmission: 'Manual',
    mileage: '23.2 kmpl',
    engine: '1.2L',
    seating: '5 Seater',
    images: [
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=800&fit=crop',
    ],
    features: [
      'Touchscreen Infotainment',
      'ABS with EBD',
      'Dual Airbags',
      'Rear Parking Camera',
      'LED Headlights',
      'Alloy Wheels',
    ],
    variants: [
      { name: 'LXI', price: '₹ 5.73 Lakh', features: ['Basic Features'] },
      { name: 'VXI', price: '₹ 6.45 Lakh', features: ['Touchscreen', 'Rear Camera'] },
      { name: 'ZXI', price: '₹ 7.89 Lakh', features: ['All Features', 'Sunroof'] },
      { name: 'ZXI+', price: '₹ 8.67 Lakh', features: ['Premium Features', 'Leather Seats'] },
    ],
    specifications: {
      'Engine & Transmission': {
        'Engine Type': 'K12M',
        Displacement: '1197 cc',
        'Max Power': '82.3 bhp @ 6000 rpm',
        'Max Torque': '113 Nm @ 4200 rpm',
        Transmission: '5-Speed Manual',
        'Fuel Type': 'Petrol',
      },
      'Dimensions & Weight': {
        Length: '3840 mm',   
        Width: '1735 mm',
        Height: '1530 mm',
        Wheelbase: '2450 mm',
        'Ground Clearance': '163 mm',
        'Kerb Weight': '860 kg',
      },
      'Fuel & Performance': {
        Mileage: '23.2 kmpl',
        'Fuel Tank Capacity': '37 L',
        'Emission Norm': 'BS6 Phase 2',
      },
    },
  }

  const variantPriceStr = vehicleData.variants[selectedVariant]?.price
  const emiPrincipal = useMemo(
    () => parseLakhRupee(variantPriceStr),
    [variantPriceStr]
  )

  const displayPrice = useMemo(
    () => adjustPriceDisplayForCity(vehicleData.price, priceMultiplier),
    [vehicleData.price, priceMultiplier]
  )

  const catalogKey = resolveKeyByName(vehicleData.name)
  const compareAdded = Boolean(catalogKey && isInCompare(catalogKey))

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
    : 'Cars'

  const quickSpecs = [
    { icon: FaGasPump, label: 'Fuel', value: vehicleData.fuelType },
    { icon: FaCogs, label: 'Transmission', value: vehicleData.transmission },
    { icon: FaTachometerAlt, label: 'Mileage', value: vehicleData.mileage },
    { icon: FaUserFriends, label: 'Seating', value: vehicleData.seating },
  ]

  return (
    <div className="min-h-screen bg-gray-50  lg:pb-10">
      <Header />

      <main className="container mx-auto px-4 md:px-6 py-6 md:py-10 max-w-[1400px]">
        <div className="sticky sticky-below-header z-30 -mx-4 px-4 md:px-0 py-0 mb-6 bg-gray-50/95 backdrop-blur border-b border-gray-200/80 md:static md:border-0 md:bg-transparent md:mb-6 md:py-0 md:mx-0">
          <LocationSelector />
        </div>
        
        <Link
          to="/vehicles"
          className="inline-flex items-center text-sm text-primary-blue hover:text-primary-red mb-5 font-semibold transition-colors"
        >
          <FaChevronLeft className="mr-2 text-xs" />
          Back to listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            {/* Gallery */}
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm overflow-hidden">
              <div className="relative h-64 sm:h-[26rem] bg-gray-100">
                <SafeImage
                  src={vehicleData.images[selectedImage]}
                  alt={vehicleData.name}
                  className="h-full w-full object-cover"
                  loading={selectedImage === 0 ? 'eager' : 'lazy'}
                />
                <div className="absolute top-3 right-3 flex space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      const productToSave = {
                        id: vehicleName + '-' + category,
                        category: category || 'car',
                        slug: id,
                        name: vehicleData.name,
                        brand: vehicleData.brand,
                        price: displayPrice,
                        image: vehicleData.images[0],
                        mileage: vehicleData.mileage,
                        fuelType: vehicleData.fuelType,
                      }
                      toggleWishlist(productToSave)
                    }}
                    className={`p-2.5 rounded-full shadow-sm hover:scale-105 transition-transform ${isInWishlist(vehicleName + '-' + category) ? 'bg-red-100' : 'bg-white/95'
                      }`}
                    aria-label="Add to wishlist"
                  >
                    <FaHeart className={`text-sm ${isInWishlist(vehicleName + '-' + category) ? 'text-red-600' : 'text-gray-500'}`} />
                  </button>
                  <button
                    type="button"
                    className="bg-white/95 p-2.5 rounded-full shadow-sm hover:scale-105 transition-transform"
                    aria-label="Share"
                  >
                    <FaShareAlt className="text-gray-500 text-sm" />
                  </button>
                </div>
              </div>
              <div className="flex gap-2 p-3 overflow-x-auto scrollbar-hide bg-gray-50/60">
                {vehicleData.images.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? 'border-primary-blue' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${vehicleData.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* EMI */}
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-5 hidden">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h3 className="text-base font-bold text-gray-900">EMI for this variant</h3>
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:text-primary-red transition-colors"
                >
                  <FaBalanceScale className="text-xs" />
                  Compare models
                </Link>
              </div>
              <EMICalculator key={selectedVariant} vehiclePrice={emiPrincipal} showChart />
            </div>

            {/* Variants */}
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-5">
              <h3 className="text-base font-bold text-gray-900 mb-3">Select variant</h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {vehicleData.variants.map((variant, index) => (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedVariant(index)}
                    className={`text-left p-3.5 rounded-xl border transition-all ${selectedVariant === index
                      ? 'border-primary-blue bg-primary-light shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm text-gray-900">{variant.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{variant.features.join(', ')}</p>
                      </div>
                      <p className="text-sm font-bold text-primary-red whitespace-nowrap">{variant.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-5">
              <h3 className="text-base font-bold text-gray-900 mb-4">Specifications</h3>
              <div className="space-y-5">
                {Object.entries(vehicleData.specifications).map(([specCategory, specs]) => (
                  <div key={specCategory}>
                    <h4 className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2.5">
                      {specCategory}
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-0 rounded-xl bg-gray-50/70 px-4">
                      {Object.entries(specs).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between items-center py-2.5 border-b border-gray-100 last:border-0 sm:[&:nth-last-child(-n+2)]:border-0"
                        >
                          <span className="text-sm text-gray-500">{key}</span>
                          <span className="text-sm font-semibold text-gray-900 text-right">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-white border border-gray-200/80 shadow-sm p-5 lg:sticky lg:top-24">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 leading-tight">
                {vehicleData.name}
              </h1>
              <p className="text-sm text-gray-500 mb-4">
                {vehicleData.brand} • {vehicleData.year}
              </p>

              <div className="mb-4 pb-4 border-b border-gray-100">
                <p className="text-2xl font-bold text-primary-red mb-1">{displayPrice}</p>
                <p className="text-xs text-gray-400">
                  Indicative range for your city (on-road factors approximated)
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-gray-100">
                {quickSpecs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-2 bg-gray-50 rounded-lg px-2.5 py-2">
                    <Icon className="text-primary-blue text-sm flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-gray-400 leading-tight">{label}</p>
                      <p className="text-xs font-bold text-gray-900 truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2.5">Key features</h3>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                  {vehicleData.features.slice(0, 6).map((feature, index) => (
                    <div key={index} className="flex items-center text-xs text-gray-700">
                      <FaCheck className="text-primary-blue mr-1.5 text-[10px] shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setLeadOpen(true)}
                  className="w-full rounded-xl py-3 text-sm font-bold text-white bg-gradient-to-r from-primary-red to-primary-red-end shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
                >
                  Get best price
                </button>
                <button
                  type="button"
                  className="w-full rounded-xl bg-white border border-primary-blue text-primary-blue py-2.5 text-sm font-bold hover:bg-primary-light transition-colors"
                >
                  Book test drive
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (catalogKey && !compareAdded && canAdd) add(catalogKey)
                    navigate('/compare')
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gray-100 text-gray-800 py-2.5 text-sm font-bold hover:bg-gray-200 transition-colors"
                >
                  <FaBalanceScale className="text-xs" />
                  {compareAdded ? 'View compare' : 'Add to compare'}
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2.5">Contact dealer</h3>
                <div className="space-y-1.5">
                  <div className="flex items-center text-xs text-gray-600">
                    <FaPhone className="mr-2 text-primary-blue text-xs shrink-0" />
                    +91 98765 43210
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <FaEnvelope className="mr-2 text-primary-blue text-xs shrink-0" />
                    dealer@autobazar.com
                  </div>
                  <div className="flex items-center text-xs text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-primary-blue text-xs shrink-0" />
                    Ahmedabad, Gujarat
                  </div>
                </div>
              </div>
            </div>
          </div>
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
