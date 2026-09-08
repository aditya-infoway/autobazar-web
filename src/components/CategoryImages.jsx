import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import PageHeading from './ui/PageHeading'
import SectionHeading from './ui/SectionHeading'

const CategoryImages = () => {
  const categories = [
    {
      name: 'Bike',
      count: 250,
      image: 'https://cdn.bikedekho.com/processedimages/bsa/b65-scrambler/source/b65-scrambler688a194a4f31b.jpg?tr=w-360',
      type: 'Bike',
      description: 'Bikes, scooters & motorcycles'
    },
    {
      name: 'Car',
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
      count: 180,
      type: 'Car',
      description: 'Sedans, SUVs & hatchbacks'
    },
    {
      name: 'Tractor',
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
      count: 45,
      type: 'Tractor',
      description: 'Agricultural & farm tractors'
    },
    {
      name: 'EV',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XEV-9e/9262/1755776058045/front-left-side-47.jpg?tr=w-664',
      count: 75,
      type: 'EV',
      description: 'E-Bikes, E-Cars & EV Solutions'
    }
  ]

  return (
    <section className="py-6 sm:py-8 md:py-12 bg-gradient-to-br from-gray-50 to-blue-50 mt-4 sm:mt-6 md:mt-8">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="text-center mb-6 md:mb-8">
          <SectionHeading className="mb-2 md:mb-4">Browse by Category</SectionHeading>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto text-xs sm:text-base px-2">
            Explore our wide range of vehicle categories and find the perfect match for your needs
          </p>
        </div>

        {/* Updated grid-cols-2 for exact mobile side-by-side presentation */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.type}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-48px' }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                to={`/vehicles?type=${category.type}`}
                className="group relative block overflow-hidden rounded-xl sm:rounded-2xl shadow-elevated ring-1 ring-black/5 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-elevated-lg hover:ring-primary-blue/20"
              >
                <div className="relative h-40 xs:h-48 sm:h-64 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-100">
                  <SafeImage
                    src={category.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />
                  
                  {/* Content details optimized for compact grid layout handles */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6">
                    <h3 className="text-sm sm:text-xl font-bold text-white mb-0.5 sm:mb-1.5 font-display drop-shadow-sm">
                      {category.name}
                    </h3>
                    <p className="text-[10px] sm:text-sm text-white/85 mb-2 line-clamp-1 sm:line-clamp-2 hidden xs:block">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center justify-between gap-1 mt-1 sm:mt-0">
                      <span className="text-[11px] sm:text-base font-extrabold text-white drop-shadow whitespace-nowrap">
                        {category.count}+ Vehicles
                      </span>
                      <div className="flex items-center gap-1 sm:gap-2 text-white transition-all group-hover:gap-3">
                        <span className="text-[10px] font-semibold sm:text-sm hidden sm:inline">Explore</span>
                        <span className="flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-sm transition-transform group-hover:translate-x-0.5 group-hover:bg-white/25">
                          <FaArrowRight className="text-[9px] sm:text-sm" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryImages