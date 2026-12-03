import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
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
    // The background color and spacing come from the band in Home.jsx
    <section>
      <div className="container mx-auto px-2 sm:px-4">
        <div className="text-center mb-6 md:mb-8">
          <SectionHeading className="mb-2 md:mb-4">Browse by Category</SectionHeading>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto text-xs sm:text-base px-2">
            Explore our wide range of vehicle categories and find the perfect match for your needs
          </p>
        </div>

        {/* 2 cards per row on phones and tablets, 4 on large screens */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.type}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-48px' }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Card style: white card, picture on top, details, black button at the bottom */}
              <Link
                to={`/vehicles?type=${category.type}`}
                className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-elevated transition-all duration-300 hover:-translate-y-1 hover:border-primary-blue/30 hover:shadow-elevated-lg sm:rounded-2xl"
              >
                <div className="relative h-28 overflow-hidden bg-slate-100 sm:h-48">
                  <SafeImage
                    src={category.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-3 sm:p-4">
                  <h3 className="font-display text-sm font-bold text-slate-900 sm:text-xl">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 sm:line-clamp-2 sm:text-sm">
                    {category.description}
                  </p>

                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Available
                    </p>
                    <p className="text-sm font-extrabold text-primary-blue sm:text-base">
                      {category.count}+ Vehicles
                    </p>
                  </div>

                  <span className="mt-3 flex min-h-9 items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 text-xs font-bold text-white transition-colors group-hover:bg-primary-blue sm:min-h-11 sm:text-sm">
                    Explore {category.name}
                    <FaArrowRight aria-hidden="true" className="text-[10px] sm:text-xs" />
                  </span>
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