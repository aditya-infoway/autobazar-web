import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaTag } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'

const sideBanners = {
  Bike: '/img/vehicles/autobajarbike.webp',
  EV: '/img/vehicles/autobajarev.webp',
  Car: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
  Tractor: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
}

const sideBtn =
  'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50'

const arrowBtn =
  'grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300'

const viewBtn =
  'inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-[#003399] px-2.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#002a80] sm:h-9 sm:gap-1.5 sm:px-3.5 sm:text-xs'

const GetOffers = () => {
  const { selectedCategory } = useCategory()
  const scrollerRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const categoryData = {
    Bike: {
      title: 'Get offers on Trending Bikes',
      offers: [
        { name: 'Hero Xtreme 125R', price: '₹ 1,00,000 onwards', image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360' },
        { name: 'Honda Shine', price: '₹ 85,000 onwards', image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360' },
        { name: 'Bajaj Pulsar', price: '₹ 1,20,000 onwards', image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360' },
        { name: 'Hero Splendor Plus', price: '₹ 75,000 onwards', image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360' },
        { name: 'Suzuki Access 125', price: '₹ 1,03,419 onwards', image: 'https://cdn.bikedekho.com/processedimages/suzuki/2025-access-125/source/2025-access-12568a80430441e1.jpg?tr=w-360' },
        { name: 'TVS Jupiter', price: '₹ 68,000 onwards', image: 'https://cdn.bikedekho.com/processedimages/tvs/jupiter/source/jupiter68c8080e2422c.jpg?tr=w-360' },
      ],
    },
    Car: {
      title: 'Get offers on Trending Cars',
      offers: [
        { name: 'Maruti Swift', price: '₹ 5.73 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300' },
        { name: 'Hyundai Creta', price: '₹ 10.73 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Venue/12694/1763035052031/front-left-side-47.jpg?tr=w-300' },
        { name: 'Tata Nexon', price: '₹ 7.32 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300' },
        { name: 'Hyundai i20', price: '₹ 7.04 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664' },
        { name: 'Tata Altroz', price: '₹ 6.00 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/10655/1755865829664/front-left-side-47.jpg?tr=w-300' },
        { name: 'Maruti Dzire', price: '₹ 6.26 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1758802554630/front-left-side-47.jpg?tr=w-300' },
      ],
    },
    Tractor: {
      title: 'Get offers on Trending Tractors',
      offers: [
        { name: 'Mahindra 575 DI', price: '₹ 8.50 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
        { name: 'John Deere 5105', price: '₹ 12.50 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
        { name: 'Sonalika DI 60', price: '₹ 7.80 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
        { name: 'Massey Ferguson 241 DI', price: '₹ 6.50 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
        { name: 'John Deere 5310 4WD', price: '₹ 14.00 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
        { name: 'Sonalika Sikander 745 DI', price: '₹ 8.20 Lakh onwards', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
      ],
    },
    EV: {
      title: 'Get offers on Trending EVs',
      offers: [
        { name: 'Tata Nexon EV', price: '₹ 14.49 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664' },
        { name: 'Ather 450X', price: '₹ 1.38 Lakh onwards', image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg' },
        { name: 'Ola S1 Pro', price: '₹ 1.30 Lakh onwards', image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg' },
        { name: 'MG Comet EV', price: '₹ 7.98 Lakh onwards', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664' },
        { name: 'TVS iQube', price: '₹ 1.17 Lakh onwards', image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg' },
        { name: 'Hero Electric Flash', price: '₹ 85,000 onwards', image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80' },
      ],
    },
  }

  const currentData = categoryData[selectedCategory] || categoryData.Car
  const categoryType = selectedCategory || 'Car'
  const sideImage = sideBanners[categoryType] || sideBanners.Car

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

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
  }, [selectedCategory])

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
        <SectionHeading className="text-[17px] sm:text-h2-lg text-black font-display font-bold leading-snug">
          {currentData.title}
        </SectionHeading>

        <Link to={`/vehicles?type=${categoryType}`} className={viewBtn}>
          <span>View All Offers</span>
          <FaArrowRight aria-hidden="true" className="text-[9px] sm:text-xs" />
        </Link>
      </div>

      {/* Row 2: Prev/Next arrows on right */}
      <div className="mb-4 flex items-center justify-end sm:mb-6 lg:hidden">
        <div className="flex items-center gap-1.5" role="group" aria-label="Trending offers slider">
          <button type="button" onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label="Previous" className={arrowBtn}>
            <FaChevronLeft aria-hidden="true" className="text-[10px]" />
          </button>
          <button type="button" onClick={() => scrollByCard(1)} disabled={edge.end} aria-label="Next" className={arrowBtn}>
            <FaChevronRight aria-hidden="true" className="text-[10px]" />
          </button>
        </div>
      </div>

      <div className="flex items-stretch gap-3 lg:gap-4">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={edge.start}
          aria-label="Previous"
          className={`${sideBtn} static hidden shrink-0 self-center lg:grid`}
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        <div className="relative min-w-0 flex-1">
          <div
            ref={scrollerRef}
            className="flex h-full snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scrollbar-hide sm:gap-6"
          >
            {currentData.offers.map((offer, index) => {
              const vehicleSlug = offer.name.toLowerCase().replace(/\s+/g, '-')
              return (
                <Link
                  key={index}
                  to={`/vehicle/${categoryType.toLowerCase()}/${vehicleSlug}`}
                  className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 touch-manipulation hover:border-primary-blue hover:shadow-elevated sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <div className="relative h-36 overflow-hidden bg-gray-100 sm:h-48">
                    <SafeImage
                      src={offer.image}
                      alt={offer.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-1 text-sm font-extrabold text-slate-900 sm:text-lg">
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
                      <p className="text-base font-extrabold text-slate-900 sm:text-lg">
                        {offer.price}
                      </p>
                    </div>

                    <div className="mt-auto pt-4">
                      <span className="flex min-h-9 items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 text-xs font-bold text-white transition-colors group-hover:bg-primary-blue sm:min-h-11 sm:px-4 sm:text-sm">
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

        <Link
  to={`/vehicles?type=${categoryType}`}
  aria-label={`View December offers on ${categoryType}`}
  className="group relative hidden lg:mb-3 w-[min(20rem,26%)] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-gray-100 shadow-sm transition-all duration-300 hover:border-primary-blue hover:shadow-elevated lg:block"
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

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={edge.end}
          aria-label="Next"
          className={`${sideBtn} static hidden shrink-0 self-center lg:grid`}
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>
      </div>
    </section>
  )
}

export default GetOffers