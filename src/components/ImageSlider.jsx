import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { motion, AnimatePresence } from 'framer-motion'

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const touchStartX = useRef(null)

  const slides = [
    {
      id: 1,
      title: 'Find Your Dream Vehicle',
      subtitle: 'Best Deals on Bikes, Cars & More',
      image:
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=600&fit=crop&q=85',
    },
    {
      id: 2,
      title: 'Premium Collection',
      subtitle: 'Explore Top Brands & Models',
      image:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=600&fit=crop&q=85',
    },
    {
      id: 3,
      title: 'Best Offers',
      subtitle: 'Exclusive Deals & Discounts',
      image:
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=600&fit=crop&q=85',
    },
  ]

  const len = slides.length

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % len)
  }, [len])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + len) % len)
  }, [len])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(distance) < 50) return
    if (distance < 0) nextSlide()
    else prevSlide()
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5500)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <div
      className="relative h-[min(22rem,55vh)] overflow-hidden rounded-2xl shadow-elevated-lg ring-1 ring-black/5 touch-pan-y md:h-[500px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => { touchStartX.current = null }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <SafeImage
            key={currentSlide}
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            loading={currentSlide === 0 ? 'eager' : 'lazy'}
            className="media-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />
          <div className="absolute left-6 top-1/2 max-w-md -translate-y-1/2 text-white md:left-16">
            <motion.h2
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-h1-lg font-bold drop-shadow-lg md:text-4xl"
            >
              {slides[currentSlide].title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-3 text-body-lg text-white/95 drop-shadow md:text-xl"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.35 }}
              className="mt-6"
            >
              <Link
                to="/vehicles"
                className="btn-primary inline-flex items-center justify-center"
              >
                Explore Now
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={prevSlide}
        className="slider-nav-btn absolute left-3 top-1/2 z-10 -translate-y-1/2 md:left-4"
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={nextSlide}
        className="slider-nav-btn absolute right-3 top-1/2 z-10 -translate-y-1/2 md:right-4"
      >
        <FaChevronRight />
      </button>

      <div
        className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Slides"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Slide ${index + 1}`}
            aria-current={index === currentSlide}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-white shadow-md'
                : 'w-2 bg-white/45 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageSlider
