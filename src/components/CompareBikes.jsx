import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useCategory } from '../context/CategoryContext'
import SafeImage from './ui/SafeImage'
import ViewAllButton from './ui/ViewAllButton'
import SectionHeading from './ui/SectionHeading'

const sideBtn =
  'hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-primary-blue shadow-md transition-all duration-200 hover:border-primary-blue hover:bg-primary-blue hover:text-white sm:flex'

const CompareBikes = () => {
  const { selectedCategory } = useCategory()
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const categoryData = {
    Bike: {
      title: 'Compare Bikes',
      comparisons: [
        {
          vehicle1: {
            brand: 'Royal Enfield',
            name: 'Hunter 350',
            price: '₹ 1,00,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg?tr=w-360'
          },
          vehicle2: {
            brand: 'Yamaha',
            name: 'XSR 155',
            price: '₹ 1,05,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/yamaha/mt-15-v2/source/mt-15-v26911d208c13e4.jpg?tr=w-360'
          }
        },
        {
          vehicle1: {
            brand: 'Honda',
            name: 'CB350',
            price: '₹ 1,90,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360'
          },
          vehicle2: {
            brand: 'Bajaj',
            name: 'Dominar 400',
            price: '₹ 2,20,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360'
          }
        },
        {
          vehicle1: {
            brand: 'TVS',
            name: 'Raider 125',
            price: '₹ 95,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/tvs/raider/source/raider68b7fd149e32c.jpg?tr=w-360'
          },
          vehicle2: {
            brand: 'Hero',
            name: 'Splendor Plus',
            price: '₹ 75,000',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360'
          }
        }
      ]
    },
    Car: {
      title: 'Compare Cars',
      comparisons: [
        {
          vehicle1: {
            brand: 'Maruti',
            name: 'Swift',
            price: '₹ 5.73 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300'
          },
          vehicle2: {
            brand: 'Hyundai',
            name: 'i20',
            price: '₹ 7.04 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664'
          }
        },
        {
          vehicle1: {
            brand: 'Tata',
            name: 'Nexon',
            price: '₹ 7.32 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300'
          },
          vehicle2: {
            brand: 'Mahindra',
            name: 'XUV300',
            price: '₹ 7.99 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-300'
          }
        },
        {
          vehicle1: {
            brand: 'Honda',
            name: 'City',
            price: '₹ 11.71 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-300'
          },
          vehicle2: {
            brand: 'Hyundai',
            name: 'Verna',
            price: '₹ 10.69 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-300'
          }
        }
      ]
    },
    Tractor: {
      title: 'Compare Tractors',
      comparisons: [
        {
          vehicle1: {
            brand: 'Mahindra',
            name: '575 DI',
            price: '₹ 8.50 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
          },
          vehicle2: {
            brand: 'John Deere',
            name: '5105',
            price: '₹ 12.50 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202'
          }
        },
        {
          vehicle1: {
            brand: 'Sonalika',
            name: 'DI 60',
            price: '₹ 7.80 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
          },
          vehicle2: {
            brand: 'Escorts',
            name: 'Farmtrac 60',
            price: '₹ 9.20 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
          }
        },
        {
          vehicle1: {
            brand: 'Mahindra',
            name: '265 DI',
            price: '₹ 6.50 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404'
          },
          vehicle2: {
            brand: 'Sonalika',
            name: 'Sikander 745 DI',
            price: '₹ 8.20 Lakh',
            owner: 'Ownerd',
            image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202'
          }
        }
      ]
    },
    EV: {
      title: 'Compare EVs',
      comparisons: [
        {
          vehicle1: {
            brand: 'Tata',
            name: 'Nexon EV',
            price: '₹ 14.49 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664'
          },
          vehicle2: {
            brand: 'MG',
            name: 'Comet EV',
            price: '₹ 7.98 Lakh',
            owner: 'Ownerd',
            image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664'
          }
        },
        {
          vehicle1: {
            brand: 'Ather',
            name: '450X',
            price: '₹ 1.38 Lakh',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg'
          },
          vehicle2: {
            brand: 'Ola',
            name: 'S1 Pro',
            price: '₹ 1.30 Lakh',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg'
          }
        },
        {
          vehicle1: {
            brand: 'TVS',
            name: 'iQube',
            price: '₹ 1.17 Lakh',
            owner: 'Ownerd',
            image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg'
          },
          vehicle2: {
            brand: 'Hero',
            name: 'Electric Flash',
            price: '₹ 85,000',
            owner: 'Ownerd',
            image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80'
          }
        }
      ]
    }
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
          behavior: 'smooth'
        })
      }
    }
  }, [currentIndex])

  return (
    <section className="py-2 sm:py-4 px-0 select-none overflow-hidden">
      <div className="flex flex-row justify-between items-center mb-4 sm:mb-6 gap-4">
        <SectionHeading className="whitespace-nowrap overflow-hidden text-ellipsis">
          {currentData.title}
        </SectionHeading>

        <ViewAllButton
          to={`/vehicles?type=${selectedCategory || 'Bike'}`}
          label="Compare More"
        />
      </div>

      <div className="border-b border-gray-100 mb-5 sm:mb-8 pb-2">
        <div className="text-xs sm:text-sm font-semibold text-gray-500">
          Find the right option for you
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous"
          className={sideBtn}
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>

        <div className="-mx-4 min-w-0 flex-1 px-4 sm:mx-0 sm:px-0">
          <div
            ref={sliderRef}
            className="flex items-start gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide pb-2 w-full"
          >
            {currentData.comparisons.map((comparison, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl shadow-md border border-slate-200 p-4 sm:p-6 overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary-blue/70 hover:shadow-xl w-[78vw] sm:w-[380px] md:w-[420px] lg:w-[calc((100%_-_3rem)/3)] shrink-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary-blue via-sky-500 to-primary-red transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="flex items-center justify-between mb-4 sm:mb-6 relative">
                  <div className="flex-1 flex flex-col items-center text-center">
                    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-lg mb-2 flex items-center justify-center overflow-hidden bg-gray-50 p-1">
                      <SafeImage
                        src={comparison.vehicle1.image}
                        alt={comparison.vehicle1.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-1 w-full px-1">
                      {comparison.vehicle1.brand}
                    </h4>
                  </div>

                  <div className="px-2 z-10">
                    <span className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-primary-red/10 text-primary-red text-xs sm:text-sm font-black tracking-wider shadow-sm">
                      VS
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col items-center text-center">
                    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-lg mb-2 flex items-center justify-center overflow-hidden bg-gray-50 p-1">
                      <SafeImage
                        src={comparison.vehicle2.image}
                        alt={comparison.vehicle2.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-800 line-clamp-1 w-full px-1">
                      {comparison.vehicle2.brand}
                    </h4>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 sm:pt-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4">
                    <div className="border-r border-gray-100 pr-1 sm:pr-2">
                      <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{comparison.vehicle1.name}</p>
                      <p className="text-xs sm:text-sm text-primary-red font-bold mt-0.5">{comparison.vehicle1.price}</p>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{comparison.vehicle1.owner}</p>
                    </div>
                    <div className="text-right pl-1 sm:pl-2">
                      <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{comparison.vehicle2.name}</p>
                      <p className="text-xs sm:text-sm text-primary-red font-bold mt-0.5">{comparison.vehicle2.price}</p>
                      <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{comparison.vehicle2.owner}</p>
                    </div>
                  </div>

                  <Link
                    to={`/compare?v1=${encodeURIComponent(comparison.vehicle1.name)}&v2=${encodeURIComponent(comparison.vehicle2.name)}&type=${selectedCategory || 'Bike'}`}
                    className="block w-full text-center rounded-lg bg-primary-blue/5 border border-primary-blue/20 py-2 text-xs sm:text-sm font-bold text-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-300"
                  >
                    Compare Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next"
          className={sideBtn}
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>
      </div>
    </section>
  )
}

export default CompareBikes