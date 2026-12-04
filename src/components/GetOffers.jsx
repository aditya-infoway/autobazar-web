
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaTag } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

// Big image shown on the right side of the cards (one per category).
const sideBanners = {
  Bike: '/img/vehicles/autobajarbike.webp',
  EV: '/img/vehicles/autobajarev.webp',
  Car: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
  Tractor: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
}

// Previous / Next button styling
const sideBtn =
  'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50'
const GetOffers = () => {
  const { selectedCategory } = useCategory()
  const scrollerRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const categoryData = {
    Bike: {
      title: 'Get offers on Trending Bikes',
      offers: [
        {
          name: 'Hero Xtreme 125R',
          price: '₹ 1,00,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360'
        },
        {
          name: 'Honda Shine',
          price: '₹ 85,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360'
        },
        {
          name: 'Bajaj Pulsar',
          price: '₹ 1,20,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360'
        },
        {
          name: 'Hero Splendor Plus',
          price: '₹ 75,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360'
        },
        {
          name: 'Suzuki Access 125',
          price: '₹ 1,03,419 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/suzuki/2025-access-125/source/2025-access-12568a80430441e1.jpg?tr=w-360'
        },
        {
          name: 'TVS Jupiter',
          price: '₹ 68,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/jupiter/source/jupiter68c8080e2422c.jpg?tr=w-360'
        },
      ]
    },
    Car: {
      title: 'Get offers on Trending Cars',
      offers: [
        {
          name: 'Maruti Swift',
          price: '₹ 5.73 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Hyundai Creta',
          price: '₹ 10.73 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Venue/12694/1763035052031/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Tata Nexon',
          price: '₹ 7.32 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Hyundai i20',
          price: '₹ 7.04 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'Tata Altroz',
          price: '₹ 6.00 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/10655/1755865829664/front-left-side-47.jpg?tr=w-300'
        },
        {
          name: 'Maruti Dzire',
          price: '₹ 6.26 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1758802554630/front-left-side-47.jpg?tr=w-300'
        },
      ]
    },
    Tractor: {
      title: 'Get offers on Trending Tractors',
      offers: [
        {
          name: 'Mahindra 575 DI',
          price: '₹ 8.50 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
        },
        {
          name: 'John Deere 5105',
          price: '₹ 12.50 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
        },
        {
          name: 'Sonalika DI 60',
          price: '₹ 7.80 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
        },
        {
          name: 'Massey Ferguson 241 DI',
          price: '₹ 6.50 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
        },
        {
          name: 'John Deere 5310 4WD',
          price: '₹ 14.00 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
        },
        {
          name: 'Sonalika Sikander 745 DI',
          price: '₹ 8.20 Lakh onwards',
          image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
        },
      ]
    },
    EV: {
      title: 'Get offers on Trending EVs',
      offers: [
        {
          name: 'Tata Nexon EV',
          price: '₹ 14.49 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'Ather 450X',
          price: '₹ 1.38 Lakh onwards',
          image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg'
        },
        {
          name: 'Ola S1 Pro',
          price: '₹ 1.30 Lakh onwards',
          image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg'
        },
        {
          name: 'MG Comet EV',
          price: '₹ 7.98 Lakh onwards',
          image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664'
        },
        {
          name: 'TVS iQube',
          price: '₹ 1.17 Lakh onwards',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg'
        },
        {
          name: 'Hero Electric Flash',
          price: '₹ 85,000 onwards',
          image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80'
        },
      ]
    }
  }

  const currentData = categoryData[selectedCategory] || categoryData.Car
  const categoryType = selectedCategory || 'Car'
  const sideImage = sideBanners[categoryType] || sideBanners.Car

  // Update button disabled states according to scroll position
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
  }, [updateEdge, selectedCategory])

  // Reset to first card when category changes
  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
  }, [selectedCategory])

  // Scroll one card left or right
  const scrollByCard = (direction) => {
    const el = scrollerRef.current
    if (!el) return

    const card = el.children[0]
    const gap = parseInt(window.getComputedStyle(el).columnGap) || 16
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8

    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className="py-2 sm:py-4 px-0">
      {/* Heading */}
      <div className="mb-5 flex flex-row items-center justify-between gap-4 sm:mb-6">
        <SectionHeading className="leading-snug">
          {currentData.title}
        </SectionHeading>

        <Link
          to={`/vehicles?type=${categoryType}`}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-primary-blue px-3 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:px-4 sm:text-sm"
        >
          View All Offers
          <FaArrowRight aria-hidden="true" className="text-xs" />
        </Link>
      </div>


      {/* Previous → Vehicle cards → Big banner → Next */}
      <div className="flex items-stretch gap-3 lg:gap-4">

        {/* Previous button - far left, vertically centered */}
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={edge.start}
          aria-label="Previous"
          className={`${sideBtn} static shrink-0 self-center`}
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        {/* Vehicle cards */}
        <div className="relative min-w-0 flex-1">
          <div
            ref={scrollerRef}
            className="flex h-full gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory sm:gap-6"
          >
            {currentData.offers.map((offer, index) => {
              const vehicleSlug = offer.name.toLowerCase().replace(/\s+/g, '-')

              return (
                <Link
                  key={index}
                  to={`/vehicle/${categoryType.toLowerCase()}/${vehicleSlug}`}
                  className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 touch-manipulation hover:border-primary-blue hover:shadow-elevated sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100 sm:h-48">
                    <SafeImage
                      src={offer.image}
                      alt={offer.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-1 text-base font-extrabold text-slate-900 sm:text-lg">
                      {offer.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <FaTag aria-hidden="true" className="text-primary-blue" />
                      Offer
                    </p>

                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-blue">
                        Starting price
                      </p>
                      <p className="text-lg font-extrabold text-slate-900">
                        {offer.price}
                      </p>
                    </div>

                    <div className="mt-auto pt-4">
                      <span className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white transition-colors group-hover:bg-primary-blue">
                        View Offers
                        <FaArrowRight aria-hidden="true" className="text-xs" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Big banner - fixed height so the image remains visible */}
        <Link
          to={`/vehicles?type=${categoryType}`}
          aria-label={`View December offers on ${categoryType}`}
          className="group relative hidden h-auto min-h-[424px] w-[min(20rem,26%)] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-gray-100 shadow-sm transition-all duration-300 hover:border-primary-blue hover:shadow-elevated lg:block"
        >
          <SafeImage
            key={sideImage}
            src={sideImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="mb-2 inline-block rounded-full bg-primary-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Offers
            </p>

            <h3 className="text-2xl font-extrabold leading-tight text-white drop-shadow">
              Exclusive Deals &amp; Festive Discounts
            </h3>

            <span className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-primary-red shadow-md transition-colors group-hover:bg-primary-red group-hover:text-white">
              View Offers
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </span>
          </div>
        </Link>

        {/* Next button - far right, after the banner */}
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={edge.end}
          aria-label="Next"
          className={`${sideBtn} static shrink-0 self-center`}
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>

      </div>

    </section>
  )
}

export default GetOffers
