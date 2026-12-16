import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import SafeImage from './ui/SafeImage'
import SectionHeading from './ui/SectionHeading'

const sideBtn =
  'hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition-all duration-200 hover:border-primary-blue hover:bg-primary-blue hover:text-white sm:flex'

const arrowBtn =
  'grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition-all duration-200 hover:border-primary-blue hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300'

const viewBtn =
  'inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-[#003399] px-2.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#002a80] sm:h-9 sm:gap-1.5 sm:px-3.5 sm:text-xs'

const CompareBikes = () => {
  const { selectedCategory } = useCategory()
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const categoryData = {
    Bike: {
      title: 'Compare Bikes',
      comparisons: [
        {
          vehicle1: { brand: 'Royal Enfield', name: 'Hunter 350', price: '₹ 1,00,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg?tr=w-360' },
          vehicle2: { brand: 'Yamaha', name: 'XSR 155', price: '₹ 1,05,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/yamaha/mt-15-v2/source/mt-15-v26911d208c13e4.jpg?tr=w-360' },
        },
        {
          vehicle1: { brand: 'Honda', name: 'CB350', price: '₹ 1,90,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360' },
          vehicle2: { brand: 'Bajaj', name: 'Dominar 400', price: '₹ 2,20,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360' },
        },
        {
          vehicle1: { brand: 'TVS', name: 'Raider 125', price: '₹ 95,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/tvs/raider/source/raider68b7fd149e32c.jpg?tr=w-360' },
          vehicle2: { brand: 'Hero', name: 'Splendor Plus', price: '₹ 75,000', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360' },
        },
      ],
    },
    Car: {
      title: 'Compare Cars',
      comparisons: [
        {
          vehicle1: { brand: 'Maruti', name: 'Swift', price: '₹ 5.73 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300' },
          vehicle2: { brand: 'Hyundai', name: 'i20', price: '₹ 7.04 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664' },
        },
        {
          vehicle1: { brand: 'Tata', name: 'Nexon', price: '₹ 7.32 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300' },
          vehicle2: { brand: 'Mahindra', name: 'XUV300', price: '₹ 7.99 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-300' },
        },
        {
          vehicle1: { brand: 'Honda', name: 'City', price: '₹ 11.71 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-300' },
          vehicle2: { brand: 'Hyundai', name: 'Verna', price: '₹ 10.69 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-300' },
        },
      ],
    },
    Tractor: {
      title: 'Compare Tractors',
      comparisons: [
        {
          vehicle1: { brand: 'Mahindra', name: '575 DI', price: '₹ 8.50 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
          vehicle2: { brand: 'John Deere', name: '5105', price: '₹ 12.50 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202' },
        },
        {
          vehicle1: { brand: 'Sonalika', name: 'DI 60', price: '₹ 7.80 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
          vehicle2: { brand: 'Escorts', name: 'Farmtrac 60', price: '₹ 9.20 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
        },
        {
          vehicle1: { brand: 'Mahindra', name: '265 DI', price: '₹ 6.50 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404' },
          vehicle2: { brand: 'Sonalika', name: 'Sikander 745 DI', price: '₹ 8.20 Lakh', owner: 'Ownerd', image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202' },
        },
      ],
    },
    EV: {
      title: 'Compare EVs',
      comparisons: [
        {
          vehicle1: { brand: 'Tata', name: 'Nexon EV', price: '₹ 14.49 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664' },
          vehicle2: { brand: 'MG', name: 'Comet EV', price: '₹ 7.98 Lakh', owner: 'Ownerd', image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664' },
        },
        {
          vehicle1: { brand: 'Ather', name: '450X', price: '₹ 1.38 Lakh', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg' },
          vehicle2: { brand: 'Ola', name: 'S1 Pro', price: '₹ 1.30 Lakh', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg' },
        },
        {
          vehicle1: { brand: 'TVS', name: 'iQube', price: '₹ 1.17 Lakh', owner: 'Ownerd', image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg' },
          vehicle2: { brand: 'Hero', name: 'Electric Flash', price: '₹ 85,000', owner: 'Ownerd', image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80' },
        },
      ],
    },
  }

  const currentData = categoryData[selectedCategory] || categoryData.Bike
  const maxIndex = Math.max(0, currentData.comparisons.length - 1)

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
      {/* Row 1: Heading on left, colored Compare More button on right */}
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
        <SectionHeading className="truncate">
          {currentData.title}
        </SectionHeading>

        <Link to={`/vehicles?type=${selectedCategory || 'Bike'}`} className={viewBtn}>
          <span>Compare More</span>
          <FaArrowRight aria-hidden="true" className="text-[9px] sm:text-xs" />
        </Link>
      </div>

      {/* Row 2: Prev/Next arrows on right */}
      <div className="mb-4 flex items-center justify-end sm:mb-6 sm:hidden">
        <div className="flex items-center gap-1.5" role="group" aria-label="Compare slider">
          <button type="button" onClick={handlePrev} aria-label="Previous" className={arrowBtn}>
            <FaChevronLeft aria-hidden="true" className="text-[10px]" />
          </button>
          <button type="button" onClick={handleNext} aria-label="Next" className={arrowBtn}>
            <FaChevronRight aria-hidden="true" className="text-[10px]" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button type="button" onClick={handlePrev} aria-label="Previous" className={sideBtn}>
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        <div className="-mx-3 min-w-0 flex-1 px-3 sm:mx-0 sm:px-0">
          <div
            ref={sliderRef}
            className="flex w-full items-stretch gap-3 overflow-x-auto pb-2 scrollbar-hide sm:gap-6 sm:overflow-x-hidden"
          >
            {currentData.comparisons.map((comparison, index) => (
              <div
                key={index}
                className="group relative flex w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary-blue/70 hover:shadow-xl sm:w-[380px] sm:p-6 md:w-[420px] lg:w-[calc((100%_-_3rem)/3)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary-blue via-sky-500 to-primary-red transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="relative mb-3 flex items-center justify-between sm:mb-6">
                  <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                    <div className="mb-1.5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-gray-50 p-1 sm:mb-2 sm:h-28 sm:w-28">
                      <SafeImage
                        src={comparison.vehicle1.image}
                        alt={comparison.vehicle1.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h4 className="w-full truncate px-1 text-[10px] font-bold text-gray-800 sm:text-sm">
                      {comparison.vehicle1.brand}
                    </h4>
                  </div>

                  <div className="z-10 px-1.5 sm:px-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-red/10 text-[10px] font-black tracking-wider text-primary-red shadow-sm sm:h-9 sm:w-9 sm:text-sm">
                      VS
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                    <div className="mb-1.5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-gray-50 p-1 sm:mb-2 sm:h-28 sm:w-28">
                      <SafeImage
                        src={comparison.vehicle2.image}
                        alt={comparison.vehicle2.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h4 className="w-full truncate px-1 text-[10px] font-bold text-gray-800 sm:text-sm">
                      {comparison.vehicle2.brand}
                    </h4>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-2.5 sm:pt-4">
                  <div className="mb-3 grid grid-cols-2 gap-2 sm:mb-4 sm:gap-4">
                    <div className="min-w-0 border-r border-gray-100 pr-1.5 sm:pr-2">
                      <p className="truncate text-[10px] font-bold text-gray-900 sm:text-sm">
                        {comparison.vehicle1.name}
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-primary-red sm:text-sm">
                        {comparison.vehicle1.price}
                      </p>
                      <p className="mt-0.5 text-[9px] text-gray-400 sm:text-xs">
                        {comparison.vehicle1.owner}
                      </p>
                    </div>
                    <div className="min-w-0 pl-1.5 text-right sm:pl-2">
                      <p className="truncate text-[10px] font-bold text-gray-900 sm:text-sm">
                        {comparison.vehicle2.name}
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-primary-red sm:text-sm">
                        {comparison.vehicle2.price}
                      </p>
                      <p className="mt-0.5 text-[9px] text-gray-400 sm:text-xs">
                        {comparison.vehicle2.owner}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/compare?v1=${encodeURIComponent(comparison.vehicle1.name)}&v2=${encodeURIComponent(comparison.vehicle2.name)}&type=${selectedCategory || 'Bike'}`}
                    className="block w-full rounded-lg border border-primary-blue/20 bg-primary-blue/5 py-1.5 text-center text-[10px] font-bold text-primary-blue transition-all duration-300 hover:bg-primary-blue hover:text-white sm:py-2 sm:text-sm"
                  >
                    Compare Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button type="button" onClick={handleNext} aria-label="Next" className={sideBtn}>
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>
      </div>
    </section>
  )
}

export default CompareBikes