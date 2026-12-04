import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaRegCalendarAlt } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

// Round Previous / Next buttons
const sideBtn =
  'grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300 disabled:shadow-none shrink-0'

const Upcoming = () => {
  const { selectedCategory } = useCategory()
  const scrollerRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  // Each category has 8 vehicles: 4 are visible on large screens and the buttons slide to the rest.
  // The last 4 vehicles of every category are sample data - replace them with your real vehicles.
  const categoryData = {
    Bike: {
      title: 'Upcoming Bikes',
      offers: [
        {
          name: 'Hero Xtreme 125R',
          price: '₹ 1,00,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360'
        },
        {
          name: 'Honda Shine',
          price: '₹ 85,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360'
        },
        {
          name: 'Bajaj Pulsar',
          price: '₹ 1,20,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360'
        },
        {
          name: 'TVS Jupiter',
          price: '₹ 68,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/jupiter/source/jupiter68c8080e2422c.jpg?tr=w-360'
        },
        {
          name: 'Hero Splendor Plus',
          price: '₹ 75,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360'
        },
        {
          name: 'Suzuki Access 125',
          price: '₹ 1,03,419 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/suzuki/2025-access-125/source/2025-access-12568a80430441e1.jpg?tr=w-360'
        },
        {
          name: 'Yamaha MT-15 V2',
          price: '₹ 1,70,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/yamaha/mt-15-v2/source/mt-15-v26911d208c13e4.jpg?tr=w-360'
        },
        {
          name: 'TVS Raider',
          price: '₹ 95,000 onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/raider/source/raider68b7fd149e32c.jpg?tr=w-360'
        },
      ]
    },

    Car: {
      title: 'Upcoming Cars',
      offers: [
        {
          name: 'Maruti Swift',
          price: '₹ 5.73 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Hyundai Creta',
          price: '₹ 10.73 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Venue/12694/1763035052031/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Tata Nexon',
          price: '₹ 7.32 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Hyundai i20',
          price: '₹ 7.04 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'Tata Altroz',
          price: '₹ 6.00 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/10655/1755865829664/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Maruti Dzire',
          price: '₹ 6.26 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1758802554630/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Hyundai Verna',
          price: '₹ 10.69 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Honda City',
          price: '₹ 11.71 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-300'
        },
      ]
    },

    Tractor: {
      title: 'Upcoming Tractors',
      offers: [
        {
          name: 'Mahindra 575 DI',
          price: '₹ 8.50 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
        },
        {
          name: 'John Deere 5105',
          price: '₹ 12.50 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
        },
        {
          name: 'Sonalika DI 60',
          price: '₹ 7.80 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
        },
        {
          name: 'Massey Ferguson 241 DI',
          price: '₹ 6.50 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
        },
        {
          name: 'John Deere 5310 4WD',
          price: '₹ 14.00 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
        },
        {
          name: 'Sonalika Sikander 745 DI',
          price: '₹ 8.20 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
        },
        {
          name: 'Mahindra 265 DI',
          price: '₹ 6.50 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
        },
        {
          name: 'John Deere 5055',
          price: '₹ 9.80 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
        },
      ]
    },

    EV: {
      title: 'Upcoming EVs',
      offers: [
        {
          name: 'Tata Nexon EV',
          price: '₹ 14.49 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'Ather 450X',
          price: '₹ 1.38 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg'
        },
        {
          name: 'Ola S1 Pro',
          price: '₹ 1.30 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg'
        },
        {
          name: 'MG Comet EV',
          price: '₹ 7.98 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'TVS iQube',
          price: '₹ 1.17 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg'
        },
        {
          name: 'Hero Electric Flash',
          price: '₹ 85,000 onwards',
          launch: 'Coming soon',
          image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80'
        },
        {
          name: 'Bajaj Chetak',
          price: '₹ 1.15 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://cdn.bikedekho.com/processedimages/ather-energy/2025-450x/source/2025-450x68a6c30d69e5f.jpg'
        },
        {
          name: 'Hyundai Kona EV',
          price: '₹ 23.84 Lakh onwards',
          launch: 'Coming soon',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Cyberster/12221/1758802623039/front-left-side-47.jpg?tr=w-664'
        },
      ]
    }
  }

  const currentData = categoryData[selectedCategory] || categoryData.Car
  const categoryType = selectedCategory || 'Car'

  // Keep buttons in sync with scroll position
  const updateEdge = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return

    setEdge({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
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
  }, [updateEdge, selectedCategory])

  // Go back to the first card when the category changes
  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
  }, [selectedCategory])

  // Scroll one card at a time
  const scrollByCard = (direction) => {
    const el = scrollerRef.current
    if (!el) return

    const card = el.children[0]
    const gap = parseInt(window.getComputedStyle(el).columnGap) || 16
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8

    el.scrollBy({
      left: direction * step,
      behavior: 'smooth'
    })
  }

  return (
    <section className="py-2 sm:py-4 px-0">

      {/* Heading and View All */}
      <div className="mb-5 flex flex-row items-end justify-between gap-4 sm:mb-6">
        <div className="min-w-0">
          <SectionHeading className="leading-snug">
            {currentData.title}
          </SectionHeading>

          <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
            Preview vehicles before they launch
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={`/vehicles?type=${categoryType}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary-blue px-3 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:px-4 sm:text-sm"
          >
            View All <FaArrowRight aria-hidden="true" className="text-xs" />
          </Link>
        </div>
      </div>

      {/* Previous button on the left, cards in the middle, Next button on the right */}
      <div className="flex items-stretch gap-2 sm:gap-3">

        {/* Previous button - far left */}
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={edge.start}
          aria-label="Previous"
          className={`${sideBtn} self-center`}
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        {/* Vehicle cards */}
        <div className="relative min-w-0 flex-1">
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory sm:gap-6"
          >
            {currentData.offers.map((offer, index) => {
              const vehicleSlug = offer.name.toLowerCase().replace(/\s+/g, '-')

              return (
                <Link
                  key={index}
                  to={`/vehicle/${categoryType.toLowerCase()}/${vehicleSlug}`}
                  className="group w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 touch-manipulation hover:border-primary-blue hover:shadow-elevated sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100 sm:h-48">
                    <SafeImage
                      src={offer.image}
                      alt={offer.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-primary-blue">
                      <FaRegCalendarAlt aria-hidden="true" className="text-sm" />
                      {offer.launch}
                    </p>

                    <h3 className="mt-2 line-clamp-1 text-base font-extrabold text-slate-900 sm:text-lg">
                      {offer.name}
                    </h3>

                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">Starting price</p>
                        <p className="text-base font-extrabold text-slate-900 sm:text-lg">
                          {offer.price}
                        </p>
                      </div>

                      <FaArrowRight
                        aria-hidden="true"
                        className="mb-1.5 shrink-0 text-xs text-slate-700 transition-transform group-hover:translate-x-1 group-hover:text-primary-blue"
                      />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Next button - far right */}
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={edge.end}
          aria-label="Next"
          className={`${sideBtn} self-center`}
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>

      </div>
    </section>
  )
}

export default Upcoming