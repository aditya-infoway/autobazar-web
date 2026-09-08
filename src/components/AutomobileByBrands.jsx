import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import SafeImage from './ui/SafeImage'
import ViewAllButton from './ui/ViewAllButton'
import SectionHeading from './ui/SectionHeading'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'

const AutomobileByBrands = () => {
  const { selectedCategory, setSelectedCategory } = useCategory()
  const [activeTab, setActiveTab] = useState('Bike')
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const tabs = ['Bike', 'Car', 'Tractor', 'EV']
  
  const tabToCategory = {
    'Bike': 'Bike',
    'Car': 'Car',
    'Tractor': 'Tractor',
    'EV': 'EV'
  }

  const categoryToTab = {
    'Bike': 'Bike',
    'Car': 'Car',
    'Tractor': 'Tractor',
    'EV': 'EV'
  }

  useEffect(() => {
    if (selectedCategory && categoryToTab[selectedCategory]) {
      setActiveTab(categoryToTab[selectedCategory])
      setCurrentIndex(0)
    }
  }, [selectedCategory])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setCurrentIndex(0)
    if (tabToCategory[tab]) {
      setSelectedCategory(tabToCategory[tab])
    }
  }
  
  const brands = {
    'Bike': [
      { name: 'Hero', logo: '/img/hero.avif' },
      { name: 'Honda', logo: '/img/honda.avif' },
      { name: 'Yamaha', logo: '/img/yamaha.avif' },
      { name: 'Royal Enfield', logo: '/img/royal-enfield.avif' },
      { name: 'Suzuki', logo: '/img/suzuki.avif' },
      { name: 'Bajaj', logo: '/img/bajaj.avif' },
      { name: 'TVS', logo: '/img/tvs.avif' },
      { name: 'KTM', logo: '/img/ktm.avif' },
    ],
    'Car': [
      { name: 'Maruti', logo: '/img/maruti.avif' },
      { name: 'Hyundai', logo: '/img/hyundai.avif' },
      { name: 'Tata', logo: '/img/tata.avif' },
      { name: 'Toyota', logo: '/img/toyota.avif' },
      { name: 'Mahindra', logo: '/img/mahindra.avif' },
      { name: 'Kia', logo: '/img/kia.avif' },
      { name: 'Honda', logo: '/img/honda-car.avif' },
    ],
    'Tractor': [
      { name: 'Massey', logo: '/img/mf.png' },
      { name: 'John Deere', logo: '/img/jd.png' },
      { name: 'Sonalika', logo: '/img/images.png' },
      { name: 'New olendH', logo: '/img/nh.png' },
      { name: 'Mahindra', logo: '/img/mahindra-tractor.png' },
      { name: 'Swaraj', logo: '/img/swaraj.png' },
    ],
    'EV': [
      { name: 'Hero Electric', logo: '/img/hero.avif' },
      { name: 'Ather', logo: '/img/ather-energy.avif' },
      { name: 'Ola Electric', logo: '/img/ola-electric.avif' },
      { name: 'Oben', logo: '/img/oben.avif' },
      { name: 'TVS iQube', logo: '/img/tvs.avif' },
      { name: 'Simple Energy', logo: '/img/simple.avif' },
    ],
  }

  const activeBrands = brands[activeTab] || []
  const maxIndex = Math.max(0, activeBrands.length - 1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  useEffect(() => {
    if (activeBrands.length <= 1) return
    const interval = setInterval(() => {
      handleNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [currentIndex, activeBrands])

  useEffect(() => {
    if (sliderRef.current) {
      const container = sliderRef.current
      const items = container.children
      if (items[currentIndex]) {
        const itemWidth = items[currentIndex].offsetWidth
        const gap = parseInt(window.getComputedStyle(container).gap) || 16
        container.scrollTo({
          left: currentIndex * (itemWidth + gap),
          behavior: 'smooth'
        })
      }
    }
  }, [currentIndex])

  return (
    <section className="py-2 sm:py-4 px-0 select-none overflow-hidden">
      <div className="flex flex-row justify-between items-center mb-4 sm:mb-6 gap-4">
        <SectionHeading className="whitespace-nowrap">
          Automobile by Brands
        </SectionHeading>
        
        <ViewAllButton to="/brands" label="View All Brands" />
      </div>

      <div className="flex items-center justify-between border-b border-gray-100 mb-5 sm:mb-8 pb-1 gap-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 sm:flex-wrap sm:overflow-visible sm:gap-4 max-w-[70%] sm:max-w-none">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 touch-manipulation sm:rounded-none sm:px-6 sm:py-2 sm:text-body-lg ${
                activeTab === tab
                  ? 'bg-primary-blue text-white shadow-md max-sm:!border-b-0 tab-active sm:bg-transparent sm:text-primary-blue sm:shadow-none'
                  : 'bg-gray-100 text-gray-600 ring-1 ring-gray-200/80 sm:ring-0 sm:bg-transparent hover:text-primary-blue'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 pb-1">
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-300"
          >
            <FaChevronLeft className="text-[10px] sm:text-xs" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:border-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-300"
          >
            <FaChevronRight className="text-[10px] sm:text-xs" />
          </button>
        </div>
      </div>

      <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
        <div 
          ref={sliderRef}
          className="flex items-start gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide pb-2 w-full touch-pan-x"
        >
          {activeBrands.map((brand, index) => {
            const vehicleType = tabToCategory[activeTab] || 'Car'
            return (
              <Link
                key={index}
                to={`/stores?type=${vehicleType}&brand=${encodeURIComponent(brand.name)}`}
                className="flex flex-col items-center group cursor-pointer transition-all duration-300 touch-manipulation w-[84px] sm:w-[120px] md:w-[135px] shrink-0"
              >
                <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center mb-2 sm:mb-3 overflow-hidden bg-white p-2 shadow-elevated ring-2 ring-gray-100 transition-all duration-300 group-hover:scale-[1.03] group-hover:bg-primary-blue group-hover:ring-primary-blue/30 group-hover:shadow-elevated-lg">
                  <SafeImage
                    src={brand.logo}
                    alt=""
                    loading="lazy"
                    fallbackSrc={LOGO_IMAGE_FALLBACK}
                    className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-center text-[11px] sm:text-sm font-semibold text-gray-800 group-hover:text-primary-blue transition-colors leading-tight line-clamp-1 w-full px-1">
                  {brand.name}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AutomobileByBrands
