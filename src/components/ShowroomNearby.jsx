import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import ViewAllButton from './ui/ViewAllButton'
import SectionHeading from './ui/SectionHeading'

const ShowroomNearby = () => {
  const { selectedCategory } = useCategory()
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const categoryTitles = {
    'Bike': 'Get trusted Bike Showroom nearby',
    'Car': 'Get trusted Car Showroom nearby',
    'Tractor': 'Get trusted Tractor Showroom nearby',
    'EV': 'Get trusted EV Showroom nearby'
  }

  const cities = [
    'Ahmedabad',
    'Surat',
    'Vadodara',
    'Jamnagar',
    'Bhavnagar',
    'Mehsana',
    'Rajkot',
  ]

  const title = categoryTitles[selectedCategory] || categoryTitles['Bike']
  const maxIndex = Math.max(0, cities.length - 1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  useEffect(() => {
    setCurrentIndex(0)
  }, [selectedCategory])

  useEffect(() => {
    if (cities.length <= 1) return
    const interval = setInterval(() => {
      handleNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [currentIndex, selectedCategory])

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
      {/* Top Main Heading Row */}
      <div className="flex flex-row justify-between items-center mb-4 sm:mb-6 gap-4">
        <SectionHeading className="whitespace-nowrap overflow-hidden text-ellipsis">
          {title}
        </SectionHeading>
        
        <ViewAllButton to="/cities" label="View All Cities" />
      </div>

      {/* Sub-Header Actions Row matching the Brand layout */}
      <div className="flex items-center justify-between border-b border-gray-100 mb-5 sm:mb-8 pb-1 gap-4">
        <div className="text-xs sm:text-sm font-semibold text-gray-500 pb-1">
          Explore top locations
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

      {/* Slider Core Body Wrapper */}
      <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
        <div 
          ref={sliderRef}
          className="flex items-start gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide pb-2 w-full touch-pan-x"
        >
          {cities.map((city, index) => (
            <Link
              key={index}
              to={`/stores?city=${encodeURIComponent(city)}&type=${selectedCategory || 'Bike'}`}
              className="flex flex-col items-center group cursor-pointer transition-all duration-300 touch-manipulation w-[84px] sm:w-[120px] md:w-[135px] shrink-0"
            >
              {/* Premium Circular Frame - No Box containers */}
              <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center mb-2 sm:mb-3 overflow-hidden bg-white shadow-elevated ring-2 ring-gray-100 transition-all duration-300 group-hover:scale-[1.03] group-hover:bg-primary-blue group-hover:ring-primary-blue/30 group-hover:shadow-elevated-lg">
                <span className="text-xl sm:text-3xl font-black text-gray-700 group-hover:text-white transition-colors tracking-tight font-display">
                  {city.charAt(0)}
                </span>
              </div>
              
              <span className="text-center text-[11px] sm:text-sm font-semibold text-gray-800 group-hover:text-primary-blue transition-colors leading-tight line-clamp-1 w-full px-1">
                {city}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShowroomNearby
