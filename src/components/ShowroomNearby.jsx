import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaPause, FaPlay } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

const arrowBtn =
  'grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 sm:h-9 sm:w-9'

const viewBtn =
  'inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-[#003399] px-2.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#002a80] sm:h-9 sm:gap-1.5 sm:px-3.5 sm:text-xs'

const ShowroomNearby = () => {
  const { selectedCategory } = useCategory()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const sliderRef = useRef(null)

  const categoryTitles = {
    Bike: 'Get trusted Bike Showroom nearby',
    Car: 'Get trusted Car Showroom nearby',
    Tractor: 'Get trusted Tractor Showroom nearby',
    EV: 'Get trusted EV Showroom nearby',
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

  const activeType = selectedCategory || 'Bike'
  const title = categoryTitles[selectedCategory] || categoryTitles.Bike
  const maxIndex = Math.max(0, cities.length - 1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    const el = sliderRef.current
    const atEnd = el ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 : false
    setCurrentIndex((prev) => (atEnd || prev >= maxIndex ? 0 : prev + 1))
  }

  useEffect(() => {
    setCurrentIndex(0)
  }, [selectedCategory])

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
          behavior: 'smooth',
        })
      }
    }
  }, [currentIndex])

  return (
    <section className="select-none overflow-hidden px-0 py-2 sm:py-4">
      {/* Row 1: Heading on left, colored View All button on right */}
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
        <SectionHeading className="leading-snug">
          {title}
        </SectionHeading>

        <Link to={`/stores?type=${activeType}`} className={viewBtn}>
          <span>View All</span>
          <FaArrowRight aria-hidden="true" className="text-[9px] sm:text-xs" />
        </Link>
      </div>

      {/* Row 2: Prev / Pause / Next arrows on right */}
      <div className="mb-4 flex items-center justify-end sm:mb-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2" role="group" aria-label="Showroom city slider">
          <button type="button" onClick={handlePrev} aria-label="Previous city" className={arrowBtn}>
            <FaChevronLeft aria-hidden="true" className="text-[10px] sm:text-xs" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play slider' : 'Pause slider'}
            className={arrowBtn}
          >
            {paused ? (
              <FaPlay aria-hidden="true" className="text-[9px] sm:text-[11px]" />
            ) : (
              <FaPause aria-hidden="true" className="text-[9px] sm:text-[11px]" />
            )}
          </button>
          <button type="button" onClick={handleNext} aria-label="Next city" className={arrowBtn}>
            <FaChevronRight aria-hidden="true" className="text-[10px] sm:text-xs" />
          </button>
        </div>
      </div>

      <div className="-mx-4 -mt-2 px-4 pt-2 sm:mx-0 sm:px-0">
        <div
          ref={sliderRef}
          className="flex w-full touch-pan-x items-stretch gap-3 overflow-x-auto py-3 scrollbar-hide sm:gap-6 sm:overflow-x-hidden"
        >
          {cities.map((city, index) => (
            <Link
              key={index}
              to={`/stores?city=${encodeURIComponent(city.name)}&type=${activeType}`}
              className="group flex min-h-[140px] w-[42%] shrink-0 flex-col items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 touch-manipulation hover:border-primary-blue/40 hover:shadow-elevated sm:min-h-[134px] sm:w-[calc((100%-3*1.5rem)/4)] sm:gap-3 sm:p-4 lg:w-[calc((100%-4*1.5rem)/5)]"
            >
              <img
                src={city.image}
                alt={`${city.name} landmark`}
                className="h-24 w-32 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-44"
              />

              <span className="line-clamp-1 w-full px-1 text-center text-[10px] font-semibold leading-tight text-gray-800 transition-colors group-hover:text-primary-blue sm:text-sm">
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