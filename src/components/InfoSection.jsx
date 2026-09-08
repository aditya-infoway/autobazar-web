import { useState, useEffect, useRef } from 'react'
import { FaShieldAlt, FaAward, FaUsers, FaHeadset } from 'react-icons/fa'
import PageHeading from './ui/PageHeading'
import SectionHeading from './ui/SectionHeading'

const InfoSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const features = [
    {
      icon: <FaShieldAlt className="text-2xl sm:text-4xl" />,
      title: 'Verified Vehicles',
      description: 'All vehicles undergo thorough inspection and verification process',
      bgClass: 'bg-primary-blue'
    },
    {
      icon: <FaAward className="text-2xl sm:text-4xl" />,
      title: 'Best Deals',
      description: 'Competitive pricing with exclusive offers and discounts',
      bgClass: 'bg-primary-red'
    },
    {
      icon: <FaUsers className="text-2xl sm:text-4xl" />,
      title: 'Expert Team',
      description: 'Experienced professionals to guide you through your purchase',
      bgClass: 'bg-primary-blue'
    },
    {
      icon: <FaHeadset className="text-2xl sm:text-4xl" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your queries',
      bgClass: 'bg-primary-red'
    }
  ]

  useEffect(() => {
    if (sliderRef.current) {
      const container = sliderRef.current
      const items = container.children
      if (items[currentIndex]) {
        const itemWidth = items[currentIndex].offsetWidth
        const gap = parseInt(window.getComputedStyle(container).gap) || 12
        container.scrollTo({
          left: currentIndex * (itemWidth + gap),
          behavior: 'smooth'
        })
      }
    }
  }, [currentIndex])

  return (
    <section className="py-8 md:py-12 select-none overflow-hidden">
      <div className="container mx-auto px-4 sm:px-3">
        <div className="text-center mb-6 md:mb-8">
          <SectionHeading className="mb-3 md:mb-4 text-3xl md:text-4xl">Why Auto Bazar?</SectionHeading>
          <p className="text-base sm:text-body-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for finding the perfect vehicle with the best service and support
          </p>
        </div>

        {/* Features Row - Grid on desktop, 2-card slider on mobile */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-8 md:mb-12">
          <div
            ref={sliderRef}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide w-full pb-2 touch-pan-x"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 sm:p-6 text-center card-hover border border-gray-100 shadow-sm w-[calc(50vw-22px)] sm:w-auto shrink-0"
              >
                <div className={`w-12 h-12 sm:w-20 sm:h-20 ${feature.bgClass} rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-white`}>
                  {feature.icon}
                </div>
                <h3 className="text-sm sm:text-xl text-gray-800 mb-1.5 sm:mb-2 font-display font-semibold line-clamp-1">{feature.title}</h3>
                <p className="text-[11px] sm:text-sm text-gray-600 line-clamp-2 h-8 sm:h-auto">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Dots Pagination for Mobile */}
          <div className="flex items-center justify-center gap-2 mt-4 sm:hidden">
            {Array.from({ length: features.length - 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-6 bg-primary-blue' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="text-center bg-gray-50/50 p-3 sm:p-0 rounded-xl border border-gray-100 sm:border-none">
            <div className="text-2xl sm:text-5xl font-bold text-primary-blue mb-1 sm:mb-2 font-display">10K+</div>
            <div className="text-xs sm:text-body-lg text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center bg-gray-50/50 p-3 sm:p-0 rounded-xl border border-gray-100 sm:border-none">
            <div className="text-2xl sm:text-5xl font-bold text-primary-red mb-1 sm:mb-2 font-display">500+</div>
            <div className="text-xs sm:text-body-lg text-gray-600">Vehicles Sold</div>
          </div>
          <div className="text-center bg-gray-50/50 p-3 sm:p-0 rounded-xl border border-gray-100 sm:border-none">
            <div className="text-2xl sm:text-5xl font-bold text-primary-blue mb-1 sm:mb-2 font-display">50+</div>
            <div className="text-xs sm:text-body-lg text-gray-600">Brands Available</div>
          </div>
          <div className="text-center bg-gray-50/50 p-3 sm:p-0 rounded-xl border border-gray-100 sm:border-none">
            <div className="text-2xl sm:text-5xl font-bold text-primary-red mb-1 sm:mb-2 font-display">15+</div>
            <div className="text-xs sm:text-body-lg text-gray-600">Cities Served</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InfoSection
