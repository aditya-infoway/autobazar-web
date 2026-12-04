import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaFire } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

// Big image shown on the right side of the cards (one per category).
// To change a picture, just replace its path or link here.
const sideBanners = {
  Bike: '/img/vehicles/autobajarbike.webp',
  EV: '/img/vehicles/autobajarev.webp',
  Car: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80',
  Tractor: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
}

// Round Previous / Next button: far left and far right of the whole block, centered vertically.
// Hidden on phones (the cards swipe there) and shown from the sm size up.
const sideBtn =
  'hidden h-10 w-10 shrink-0 place-items-center self-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300 disabled:shadow-none sm:grid'

const HotDeal = () => {
  const { selectedCategory } = useCategory()
  const scrollerRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  // Each category has 6 vehicles so the row can slide (3 are visible on large screens).
  // The last 3 vehicles of every category are sample data - replace them with your real vehicles.
  const categoryData = {
    Bike: {
      title: 'Hot Deal Bikes',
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
          name: 'TVS Retron',
          price: '₹ 1,50,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/tvs/retron/source/retron68d3dde65c4d2.jpg?tr=w-360'
        },
        {
          name: 'Royal Enfield Roadstar',
          price: '₹ 2,00,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg?tr=w-360'
        },
        {
          name: 'Bajaj Pulsar 125',
          price: '₹ 90,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-125/source/pulsar-12568a6c4ea16bb2.jpg?tr=w-360'
        },
      ]
    },
    Car: {
      title: 'Hot Deal Cars',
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
      title: 'Hot Deal Tractors',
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
      title: 'Hot Deal EVs',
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
          name: 'Hero Electric Flash',
          price: '₹ 85,000 onwards',
          image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80'
        },
        {
          name: 'Ola Electric Bike',
          price: '₹ 1,50,000 onwards',
          image: 'https://cdn.bikedekho.com/processedimages/ola-electric/ola-electric-bike/source/ola-electric-bike68da2a3905058.jpg?tr=w-360'
        },
      ]
    }
  }

  const currentData = categoryData[selectedCategory] || categoryData.Car
  const categoryType = selectedCategory || 'Car'
  const sideImage = sideBanners[categoryType] || sideBanners.Car

  // Keep the side buttons in sync with the scroll position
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

  // Go back to the first card when the category changes
  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
  }, [selectedCategory])

  // Scroll one card to the left (-1) or right (1)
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
      {/* Heading on the left, View All on the right */}
      <div className="mb-5 flex flex-row items-center justify-between gap-4 sm:mb-6">
        <SectionHeading className="leading-snug">
          {currentData.title}
        </SectionHeading>

        <Link
          to={`/vehicles?type=${categoryType}`}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-primary-blue px-3 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:px-4 sm:text-sm"
        >
          View All Offers <FaArrowRight aria-hidden="true" className="text-xs" />
        </Link>
      </div>

      {/* Cards on the left (with Previous / Next on both sides), the big image on the right (large screens only) */}
      <div className="flex items-stretch gap-2 sm:gap-3">
        {/* Previous button: far left, centered */}
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={edge.start}
          aria-label="Previous"
          className={sideBtn}
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        {/* Cards and the big image */}
        <div className="min-w-0 flex-1 lg:flex lg:items-stretch lg:gap-4">
          <div
            ref={scrollerRef}
            className="flex min-w-0 flex-1 gap-4 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-hide snap-x snap-mandatory sm:gap-6 lg:mx-0 lg:px-0"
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
                      <FaFire aria-hidden="true" className="text-primary-red" />
                      Hot Deal
                    </p>

                    {/* Price box with its own border */}
                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-blue">
                        Starting price
                      </p>
                      <p className="text-lg font-extrabold text-slate-900">{offer.price}</p>
                    </div>

                    {/* Black button, turns blue on hover */}
                    <div className="mt-auto pt-4">
                      <span className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white transition-colors group-hover:bg-primary-blue">
                        View December Offers
                        <FaArrowRight aria-hidden="true" className="text-xs" />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

        {/* Big side image with text and a button */}
        <Link
          to={`/vehicles?type=${categoryType}`}
          aria-label={`View hot deals on ${categoryType}`}
          className="group relative mb-3 hidden w-[min(20rem,26%)] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-gray-100 shadow-sm transition-all duration-300 hover:border-primary-blue hover:shadow-elevated lg:block"
        >
          <SafeImage
            key={sideImage}
            src={sideImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Dark fade so the text is readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="mb-2 inline-block rounded-full bg-primary-red px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Hot Deal
            </p>
            <h3 className="text-2xl font-extrabold leading-tight text-white drop-shadow">
              Exclusive Deals &amp; Festive Discounts Live
            </h3>
            <span className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-primary-red shadow-md transition-colors group-hover:bg-primary-red group-hover:text-white">
              View Offers
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </span>
          </div>
        </Link>
        </div>

        {/* Next button: far right, centered */}
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={edge.end}
          aria-label="Next"
          className={sideBtn}
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>
      </div>
    </section>
  )
}

export default HotDeal