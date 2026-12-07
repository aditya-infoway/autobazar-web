
import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

// Square control button style (previous / pause / next)
const controlBtn =
  'grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition-all duration-200 hover:border-primary-blue hover:bg-blue-50'

const ShowroomNearby = () => {
  const { selectedCategory } = useCategory()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const sliderRef = useRef(null)

  const categoryTitles = {
    'Bike': 'Get trusted Bike Showroom nearby',
    'Car': 'Get trusted Car Showroom nearby',
    'Tractor': 'Get trusted Tractor Showroom nearby',
    'EV': 'Get trusted EV Showroom nearby'
  }

  const cities = [
    { name: 'Ahmedabad', image: '/img/city/ahemdabad.png' },
    { name: 'Surat', image: '/img/city/surat.png' },
    { name: 'Vadodara', image: '/img/city/vadodara.png' },
    { name: 'Jamnagar', image: '/img/city/jamnagar.png' },
    { name: 'Bhavnagar', image: '/img/city/bhavnagar.png' },
    { name: 'Mehsana', image: '/img/city/mehsana.png' },
    { name: 'Rajkot', image: '/img/city/rajkot.png' },
  ]

  const title = categoryTitles[selectedCategory] || categoryTitles['Bike']
  const maxIndex = Math.max(0, cities.length - 1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  // Go to the next card; when the last card is already visible, start again from the first
  const handleNext = () => {
    const el = sliderRef.current
    const atEnd = el ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 : false
    setCurrentIndex((prev) => (atEnd || prev >= maxIndex ? 0 : prev + 1))
  }

  useEffect(() => {
    setCurrentIndex(0)
  }, [selectedCategory])

  // Auto-advance every 3 seconds (stops when paused)
  useEffect(() => {
    if (paused || cities.length <= 1) return
    const interval = setInterval(() => {
      handleNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [currentIndex, selectedCategory, paused])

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
      {/* Heading on the left, slider controls on the right */}
      <div className="flex flex-row items-end justify-between gap-4 mb-5 sm:mb-6">
        <div className="min-w-0">
          <SectionHeading className="leading-snug">
            {title}
          </SectionHeading>
          <p className="mt-1 text-xs sm:text-sm font-medium text-gray-500">
            Explore top locations
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2" role="group" aria-label="Showroom city slider">
          <button type="button" onClick={handlePrev} aria-label="Previous city" className={controlBtn}>
            <FaChevronLeft aria-hidden="true" className="text-xs" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play slider' : 'Pause slider'}
            className={controlBtn}
          >
            {paused ? <FaPlay aria-hidden="true" className="text-[11px]" /> : <FaPause aria-hidden="true" className="text-[11px]" />}
          </button>
          <button type="button" onClick={handleNext} aria-label="Next city" className={controlBtn}>
            <FaChevronRight aria-hidden="true" className="text-xs" />
          </button>
        </div>
      </div>

      {/* Slider: city cards with round landmark images */}
      <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
        <div
          ref={sliderRef}
          className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide pb-2 w-full touch-pan-x"
        >
          {cities.map((city, index) => (
            <Link
              key={index}
              to={`/stores?city=${encodeURIComponent(city.name)}&type=${selectedCategory || 'Bike'}`}
              className="group flex min-h-[160px] w-[42%] shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 touch-manipulation hover:-translate-y-0.5 hover:border-primary-blue/40 hover:shadow-elevated sm:min-h-[134px] sm:w-[calc((100%-3*1.5rem)/4)] lg:w-[calc((100%-4*1.5rem)/5)]"
            >
              <img
                src={city.image}
                alt={`${city.name} landmark`}
                className="h-28 w-36 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-44"
              />

              <span className="w-full px-1 text-center text-xs sm:text-sm font-semibold leading-tight text-gray-800 transition-colors group-hover:text-primary-blue line-clamp-1">
                {city.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShowroomNearby
