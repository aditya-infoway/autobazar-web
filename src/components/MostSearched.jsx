import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaFire } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

const sideBanners = {
  Bike: '/img/vehicles/autobajarbike.webp',
  EV: '/img/vehicles/autobajarev.webp',
  Car: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
  Tractor: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
}

const BIKE_IMG = {
  access: 'https://cdn.bikedekho.com/processedimages/suzuki/2025-access-125/source/2025-access-12568a80430441e1.jpg?tr=w-360',
  activa: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360',
  jupiter: 'https://cdn.bikedekho.com/processedimages/tvs/jupiter/source/jupiter68c8080e2422c.jpg?tr=w-360',
  splendor: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360',
  pulsar125: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-125/source/pulsar-12568a6c4ea16bb2.jpg?tr=w-360',
  raider: 'https://cdn.bikedekho.com/processedimages/tvs/raider/source/raider68b7fd149e32c.jpg?tr=w-360',
  ninja: 'https://cdn.bikedekho.com/processedimages/kawasaki/kawasaki-ninja-zx-10r/source/kawasaki-ninja-zx-10r68e8e427b3819.jpg?tr=w-360',
  mt15: 'https://cdn.bikedekho.com/processedimages/yamaha/mt-15-v2/source/mt-15-v26911d208c13e4.jpg?tr=w-360',
  pulsarN160: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360',
  roadstar: 'https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg?tr=w-360',
  retron: 'https://cdn.bikedekho.com/processedimages/tvs/retron/source/retron68d3dde65c4d2.jpg?tr=w-360',
  jawa42: 'https://cdn.bikedekho.com/processedimages/jawa-motorcycles/42-bobber/source/42-bobber68d26def56b31.jpg?tr=w-360',
  olaBike: 'https://cdn.bikedekho.com/processedimages/ola-electric/ola-electric-bike/source/ola-electric-bike68da2a3905058.jpg?tr=w-360',
  vida: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg',
  iqube: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg',
  ather: 'https://cdn.bikedekho.com/processedimages/ather-energy/2025-450x/source/2025-450x68a6c30d69e5f.jpg',
  flash: 'https://img.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80',
}

const LOCAL_EXTS = ['webp', 'jpg', 'jpeg', 'png', 'avif']

function VehicleImage({ local, src, alt, className }) {
  const names = Array.isArray(local) ? local : local ? [local] : []
  const candidates = Array.from(
    new Set(
      [
        ...names.flatMap((name) => LOCAL_EXTS.map((ext) => `/img/vehicles/${name}.${ext}`)),
        src,
        '/img/vehicles/autobajarbike.webp',
      ].filter(Boolean)
    )
  )

  const [index, setIndex] = useState(0)
  const localKey = Array.isArray(local) ? local.join(',') : local || ''

  useEffect(() => {
    setIndex(0)
  }, [localKey, src])

  const currentSrc = candidates[index] || candidates[0] || ''

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => {
        setIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : prev))
      }}
    />
  )
}

const arrowBtn =
  'grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300 disabled:shadow-none sm:h-9 sm:w-9'

const viewBtn =
  'inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-[#003399] px-2.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#002a80] sm:h-9 sm:gap-1.5 sm:px-3.5 sm:text-xs'

const MostSearched = () => {
  const { selectedCategory } = useCategory()
  const scrollerRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const categoryTabs = {
    Bike: {
      title: 'The most Searched Bike',
      tabs: ['SCOOTERS', 'BEST MILEAGE BIKES', 'SPORTS', 'CRUISERS'],
      defaultTab: 'SCOOTERS',
    },
    Car: {
      title: 'The most Searched Cars',
      tabs: ['HATCHBACK', 'SUV', 'SEDAN', 'LUXURY'],
      defaultTab: 'HATCHBACK',
    },
    Tractor: {
      title: 'The most Searched Tractors',
      tabs: ['COMPACT', 'UTILITY', 'ROW CROP', 'ORCHARD'],
      defaultTab: 'COMPACT',
    },
    EV: {
      title: 'The most Searched EVs',
      tabs: ['E-BIKES', 'E-SCOOTERS', 'E-CARS', 'E-TRUCKS'],
      defaultTab: 'E-BIKES',
    },
  }

  const [activeTab, setActiveTab] = useState(categoryTabs[selectedCategory]?.defaultTab || 'SCOOTERS')
  const currentCategoryData = categoryTabs[selectedCategory] || categoryTabs.Bike

  const vehicles = {
    SCOOTERS: [
      { name: 'Suzuki Access 125', price: '₹ 1,03,419', image: BIKE_IMG.access, local: ['access125', 'accsec125'] },
      { name: 'Honda Activa 6G', price: '₹ 75,000', image: BIKE_IMG.activa, local: 'activa' },
      { name: 'TVS Jupiter', price: '₹ 68,000', image: BIKE_IMG.jupiter, local: 'jupiter' },
      { name: 'TVS iQube', price: '₹ 1.17 Lakh', image: BIKE_IMG.iqube, local: 'tvsiqube' },
      { name: 'Ather 450X', price: '₹ 1.38 Lakh', image: BIKE_IMG.ather, local: 'ather450' },
      { name: 'Hero Electric Flash', price: '₹ 85,000', image: BIKE_IMG.flash, local: 'flash' },
      { name: 'Vida VX2', price: '₹ 1,10,000', image: BIKE_IMG.vida, local: ['VIDAA', 'vide', 'vida'] },
    ],
    'BEST MILEAGE BIKES': [
      { name: 'Hero Splendor Plus', price: '₹ 75,000', image: BIKE_IMG.splendor },
      { name: 'Bajaj Platina', price: '₹ 65,000', image: BIKE_IMG.pulsar125 },
      { name: 'TVS Radeon', price: '₹ 60,000', image: BIKE_IMG.raider },
      { name: 'Bajaj Pulsar N160', price: '₹ 1,20,000', image: BIKE_IMG.pulsarN160 },
      { name: 'TVS Retron', price: '₹ 1,50,000', image: BIKE_IMG.retron },
      { name: 'Yamaha MT-15 V2', price: '₹ 1,70,000', image: BIKE_IMG.mt15 },
      { name: 'Jawa 42 Bobber', price: '₹ 1,80,000', image: BIKE_IMG.jawa42 },
    ],
    SPORTS: [
      { name: 'Yamaha R15', price: '₹ 1,80,000', image: BIKE_IMG.ninja },
      { name: 'KTM RC 200', price: '₹ 2,00,000', image: BIKE_IMG.mt15 },
      { name: 'Bajaj Pulsar', price: '₹ 1,20,000', image: BIKE_IMG.pulsarN160 },
      { name: 'Bajaj Pulsar 125', price: '₹ 90,000', image: BIKE_IMG.pulsar125 },
      { name: 'TVS Raider', price: '₹ 95,000', image: BIKE_IMG.raider },
      { name: 'TVS Retron', price: '₹ 1,50,000', image: BIKE_IMG.retron },
      { name: 'Royal Enfield Roadstar', price: '₹ 2,00,000', image: BIKE_IMG.roadstar },
    ],
    CRUISERS: [
      { name: 'Royal Enfield Classic', price: '₹ 2,00,000', image: BIKE_IMG.roadstar },
      { name: 'Bajaj Avenger', price: '₹ 1,50,000', image: BIKE_IMG.retron },
      { name: 'Java 42', price: '₹ 1,80,000', image: BIKE_IMG.jawa42 },
      { name: 'Yamaha MT-15 V2', price: '₹ 1,70,000', image: BIKE_IMG.mt15 },
      { name: 'Bajaj Pulsar N160', price: '₹ 1,25,000', image: BIKE_IMG.pulsarN160 },
      { name: 'Ola Electric Bike', price: '₹ 1,50,000', image: BIKE_IMG.olaBike },
      { name: 'Hero Splendor Plus', price: '₹ 75,000', image: BIKE_IMG.splendor },
    ],
    HATCHBACK: [
      { name: 'Maruti Swift', price: '₹ 5.73 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300' },
      { name: 'Hyundai i20', price: '₹ 7.04 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664' },
      { name: 'Tata Altroz', price: '₹ 6.00 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/10655/1755865829664/front-left-side-47.jpg?tr=w-300' },
    ],
    SUV: [
      { name: 'Hyundai Creta', price: '₹ 10.73 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Venue/12694/1763035052031/front-left-side-47.jpg?tr=w-300' },
      { name: 'Tata Nexon', price: '₹ 7.32 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300' },
      { name: 'Mahindra XUV300', price: '₹ 7.99 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-300' },
    ],
    SEDAN: [
      { name: 'Honda City', price: '₹ 11.71 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-300' },
      { name: 'Hyundai Verna', price: '₹ 10.69 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-300' },
      { name: 'Maruti Dzire', price: '₹ 6.26 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1758802554630/front-left-side-47.jpg?tr=w-300' },
    ],
    LUXURY: [
      { name: 'BMW 3 Series', price: '₹ 43.60 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M5/11821/1762779160108/front-left-side-47.jpg?tr=w-300' },
      { name: 'Mercedes C-Class', price: '₹ 44.50 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/G-Class/10258/1763533134182/front-left-side-47.jpg?tr=w-664' },
      { name: 'Audi A4', price: '₹ 46.25 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A4/10548/1757137106350/front-left-side-47.jpg?impolicy=resize&imwidth=480' },
    ],
    COMPACT: [
      { name: 'Mahindra 265 DI', price: '₹ 6.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
      { name: 'John Deere 5105', price: '₹ 12.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
      { name: 'Sonalika DI 60', price: '₹ 7.80 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
    ],
    UTILITY: [
      { name: 'Mahindra 265 DI', price: '₹ 6.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
      { name: 'John Deere 5105', price: '₹ 12.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
      { name: 'Sonalika DI 60', price: '₹ 7.80 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
    ],
    'ROW CROP': [
      { name: 'Mahindra 265 DI', price: '₹ 6.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
      { name: 'John Deere 5105', price: '₹ 12.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
      { name: 'Sonalika DI 60', price: '₹ 7.80 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
    ],
    ORCHARD: [
      { name: 'Mahindra 265 DI', price: '₹ 6.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
      { name: 'John Deere 5105', price: '₹ 12.50 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
      { name: 'Sonalika DI 60', price: '₹ 7.80 Lakh', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
    ],
    'E-BIKES': [
      { name: 'Hero Electric Optima', price: '₹ 75,000', image: 'https://cdn.bikedekho.com/processedimages/ola-electric/ola-electric-bike/source/ola-electric-bike68da2a3905058.jpg?tr=w-360' },
      { name: 'Ather 450X', price: '₹ 1.38 Lakh', image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg', local: 'ather450' },
      { name: 'Ola S1 Pro', price: '₹ 1.30 Lakh', image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg' },
    ],
    'E-SCOOTERS': [
      { name: 'TVS iQube', price: '₹ 1.17 Lakh', image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg', local: 'tvsiqube' },
      { name: 'Bajaj Chetak', price: '₹ 1.15 Lakh', image: 'https://cdn.bikedekho.com/processedimages/ather-energy/2025-450x/source/2025-450x68a6c30d69e5f.jpg' },
      { name: 'Hero Electric Flash', price: '₹ 85,000', image: 'https://img.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80', local: 'flash' },
    ],
    'E-CARS': [
      { name: 'Tata Nexon EV', price: '₹ 14.49 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Cyberster/12221/1758802623039/front-left-side-47.jpg?tr=w-664' },
      { name: 'MG Comet EV', price: '₹ 7.98 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664' },
      { name: 'Hyundai Kona EV', price: '₹ 23.84 Lakh', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664' },
    ],
    'AUTO RICKSHAW': [
      { name: 'Bajaj Auto Rickshaw', price: '₹ 2.50 Lakh', image: 'https://images.carDekho.com/web/images/bajaj/re-apc/2025/1/bajaj-re-apc-1.jpg' },
      { name: 'Piaggio Ape', price: '₹ 2.80 Lakh', image: 'https://images.carDekho.com/web/images/piaggio/ape-dx/2025/1/piaggio-ape-dx-1.jpg' },
      { name: 'Mahindra Alfa', price: '₹ 2.60 Lakh', image: 'https://images.carDekho.com/web/images/mahindra/alfa/2025/1/mahindra-alfa-1.jpg' },
    ],
    'GOODS CARRIER': [
      { name: 'Bajaj Maxima', price: '₹ 3.20 Lakh', image: 'https://images.carDekho.com/web/images/bajaj/maxima-c/2025/1/bajaj-maxima-c-1.jpg' },
      { name: 'Piaggio Ape Xtra', price: '₹ 3.50 Lakh', image: 'https://images.carDekho.com/web/images/piaggio/ape-xtra/2025/1/piaggio-ape-xtra-1.jpg' },
      { name: 'Mahindra Champion', price: '₹ 3.00 Lakh', image: 'https://images.carDekho.com/web/images/mahindra/champion-plus-cng/2025/1/mahindra-champion-plus-cng-1.jpg' },
    ],
    PASSENGER: [
      { name: 'Bajaj RE', price: '₹ 2.40 Lakh', image: 'https://images.carDekho.com/web/images/bajaj/re-ps/2025/1/bajaj-re-ps-1.jpg' },
      { name: 'TVS King', price: '₹ 2.30 Lakh', image: 'https://images.carDekho.com/web/images/tvs/king-deluxe/2025/1/tvs-king-deluxe-1.jpg' },
      { name: 'Mahindra Alfa Plus', price: '₹ 2.70 Lakh', image: 'https://images.carDekho.com/web/images/mahindra/alfa-plus/2025/1/mahindra-alfa-plus-1.jpg' },
    ],
    ELECTRIC: [
      { name: 'Mahindra Treo', price: '₹ 2.50 Lakh', image: 'https://images.carDekho.com/web/images/mahindra/treo-zor/2025/1/mahindra-treo-zor-1.jpg' },
      { name: 'Piaggio Ape E', price: '₹ 2.80 Lakh', image: 'https://images.carDekho.com/web/images/piaggio/ape-e-city/2025/1/piaggio-ape-e-city-1.jpg' },
      { name: 'Bajaj RE Electric', price: '₹ 2.60 Lakh', image: 'https://images.carDekho.com/web/images/bajaj/re-e-4s/2025/1/bajaj-re-e-4s-1.jpg' },
    ],
  }

  useEffect(() => {
    if (selectedCategory && categoryTabs[selectedCategory]) {
      setActiveTab(categoryTabs[selectedCategory].defaultTab)
    }
  }, [selectedCategory])

  const currentVehicles = vehicles[activeTab] || vehicles.SCOOTERS
  const categoryType = selectedCategory || 'Car'
  const sideImage = sideBanners[categoryType] || sideBanners.Car
  const viewAllLabel = `View All ${selectedCategory === 'Bike' ? 'Bikes' : selectedCategory === 'Car' ? 'Cars' : 'Vehicles'}`

  const featured = currentVehicles[6]
  const vehicleHref = (vehicle) =>
    `/vehicle/${categoryType.toLowerCase()}/${vehicle.name.toLowerCase().replace(/\s+/g, '-')}`

  const updateEdge = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setEdge({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    })
  }, [])

  useEffect(() => {
    updateEdge()
    const el = scrollerRef.current
    el?.addEventListener('scroll', updateEdge, { passive: true })
    window.addEventListener('resize', updateEdge)
    return () => {
      el?.removeEventListener('scroll', updateEdge)
      window.removeEventListener('resize', updateEdge)
    }
  }, [updateEdge, selectedCategory, activeTab])

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
  }, [activeTab, selectedCategory])

  const scrollByCard = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.children[0]
    const gap = parseInt(window.getComputedStyle(el).columnGap) || 16
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className="px-0 py-2 sm:py-4">
      {/* Row 1: Heading on left, colored View All button on right */}
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
        <SectionHeading className="leading-snug">
          {currentCategoryData.title}
        </SectionHeading>

        <Link to={`/vehicles?type=${categoryType}`} className={viewBtn}>
          <span>{viewAllLabel}</span>
          <FaArrowRight aria-hidden="true" className="text-[9px] sm:text-xs" />
        </Link>
      </div>

      {/* Row 2: Tabs on left, Prev/Next arrows on right */}
      <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide sm:flex-wrap sm:gap-3 sm:overflow-visible">
          {currentCategoryData.tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 touch-manipulation whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition-all duration-300 sm:rounded-none sm:px-3.5 sm:py-1.5 sm:text-xs sm:normal-case sm:tracking-normal ${
                activeTab === tab
                  ? 'bg-[#003399] text-white shadow-sm sm:border-b-2 sm:border-[#003399] sm:bg-transparent sm:text-[#003399] sm:shadow-none'
                  : 'bg-gray-100 text-gray-600 ring-1 ring-gray-200/80 hover:text-[#003399] sm:bg-transparent sm:ring-0'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 lg:hidden" role="group" aria-label="Most searched slider">
          <button type="button" onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label="Previous" className={arrowBtn}>
            <FaChevronLeft aria-hidden="true" className="text-[10px]" />
          </button>
          <button type="button" onClick={() => scrollByCard(1)} disabled={edge.end} aria-label="Next" className={arrowBtn}>
            <FaChevronRight aria-hidden="true" className="text-[10px]" />
          </button>
        </div>
      </div>

      {/* Cards & Banner */}
      <div className="lg:flex lg:items-stretch lg:gap-4">
        <div
          ref={scrollerRef}
          className="-mx-1 flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 scrollbar-hide sm:gap-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:content-start lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {currentVehicles.map((vehicle, index) => (
            <Link
              key={`${activeTab}-${index}`}
              to={vehicleHref(vehicle)}
              className={`group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 touch-manipulation hover:border-primary-blue hover:shadow-elevated sm:w-[calc((100%-1.5rem)/2)] lg:w-auto ${
                featured && index >= 6 ? 'lg:hidden' : ''
              }`}
            >
              <div className="relative h-44 overflow-hidden bg-gray-100 sm:h-48">
                <VehicleImage
                  local={vehicle.local}
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-1 text-base font-extrabold text-slate-900 sm:text-lg">
                  {vehicle.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <FaFire aria-hidden="true" className="text-primary-blue" />
                  {activeTab}
                </p>

                <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-blue">
                    on Road Price, city
                  </p>
                  <p className="text-lg font-extrabold text-slate-900">{vehicle.price}</p>
                </div>

                <div className="mt-auto pt-4">
                  <span className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white transition-colors group-hover:bg-primary-blue">
                    See Details
                    <FaArrowRight aria-hidden="true" className="text-xs" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {featured ? (
          <Link
            to={vehicleHref(featured)}
            className="group hidden w-[min(24rem,32%)] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-primary-blue/40 bg-white shadow-sm transition-all duration-300 hover:border-primary-blue hover:shadow-elevated lg:flex"
          >
            <div className="relative min-h-[18rem] flex-1 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-200">
              <VehicleImage
                key={featured.image}
                local={featured.local}
                src={featured.image}
                alt={featured.name}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-primary-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                <FaFire aria-hidden="true" className="text-[10px]" />
                Most Searched
              </span>
            </div>

            <div className="p-4">
              <h3 className="line-clamp-1 text-lg font-extrabold text-slate-900">{featured.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <FaFire aria-hidden="true" className="text-primary-blue" />
                {activeTab}
              </p>

              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-blue">
                  on Road Price, city
                </p>
                <p className="text-lg font-extrabold text-slate-900">{featured.price}</p>
              </div>

              <span className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary-blue px-4 text-sm font-bold text-white transition hover:brightness-110">
                See Details
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </span>
            </div>
          </Link>
        ) : (
          <Link
            to={`/vehicles?type=${categoryType}`}
            aria-label={`View all ${categoryType} vehicles`}
            className="group relative mb-3 hidden w-[min(20rem,26%)] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-gray-100 shadow-sm transition-all duration-300 hover:border-primary-blue hover:shadow-elevated lg:block"
          >
            <SafeImage
              key={sideImage}
              src={sideImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="text-2xl font-extrabold leading-tight text-white drop-shadow">
                Find Your Perfect {categoryType}
              </h3>
              <span className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary-red px-4 text-sm font-bold text-white shadow-md transition-colors group-hover:bg-primary-blue">
                {viewAllLabel}
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </span>
            </div>
          </Link>
        )}
      </div>
    </section>
  )
}

export default MostSearched