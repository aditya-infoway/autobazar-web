import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'
import SectionHeading from './ui/SectionHeading'
import ViewAllButton from './ui/ViewAllButton'

// Big image shown on the right side of the cards (one per category).
// To change a picture, just replace its path or link here.
const sideBanners = {
  Bike: '/img/vehicles/autobajarbike.webp',
  EV: '/img/vehicles/autobajarev.webp',
  Car: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
  Tractor: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
}

const GetOffers = () => {
  const { selectedCategory } = useCategory()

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
      ]
    }
  }

  const currentData = categoryData[selectedCategory] || categoryData.Car
  const categoryType = selectedCategory || 'Car'
  const sideImage = sideBanners[categoryType] || sideBanners.Car

  return (
    <section className="py-2 sm:py-4 px-0">
      <div className="flex flex-row justify-between items-center mb-4 sm:mb-6 gap-4">
        <SectionHeading className="leading-snug">
          {currentData.title}
        </SectionHeading>
        <ViewAllButton
          to={`/vehicles?type=${categoryType}`}
          label="View All Offers"
        />
      </div>

      {/* Cards on the left, one big image on the right (large screens only) */}
      <div className="lg:flex lg:items-stretch lg:gap-4">
        <div className="flex min-w-0 flex-1 gap-4 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-hide snap-x snap-mandatory lg:mx-0 lg:px-0">
          {currentData.offers.map((offer, index) => {
            const vehicleSlug = offer.name.toLowerCase().replace(/\s+/g, '-')
            return (
              <Link
                key={index}
                to={`/vehicle/${categoryType.toLowerCase()}/${vehicleSlug}`}
                className="flex-shrink-0 w-[min(17.5rem,85vw)] snap-start bg-white rounded-xl shadow-elevated overflow-hidden card-hover group border border-gray-100/90 ring-1 ring-black/5 transition-shadow hover:shadow-elevated-lg touch-manipulation"
              >
                <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-100">
                  <SafeImage
                    src={offer.image}
                    alt={offer.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-card-title text-gray-800 mb-1.5 leading-snug line-clamp-2">{offer.name}</h3>
                  <p className="text-base sm:text-body-lg font-semibold text-primary-red mb-3">{offer.price}</p>
                  <span className="flex w-full items-center justify-center bg-primary-red text-white py-2.5 rounded-xl text-sm font-semibold group-hover:opacity-95 transition-all">
                    View December Offers
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Big side image with offer text and a button */}
        <Link
          to={`/vehicles?type=${categoryType}`}
          aria-label={`View December offers on ${categoryType}`}
          className="group relative mb-3 hidden w-[min(20rem,26%)] shrink-0 overflow-hidden rounded-xl bg-gray-100 shadow-elevated ring-1 ring-black/5 transition-all duration-300 hover:shadow-elevated-lg lg:block"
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
      </div>
    </section>
  )
}

export default GetOffers