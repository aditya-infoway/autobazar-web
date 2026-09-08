import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import SafeImage from '../ui/SafeImage'

export default function RecentlyViewedSection() {
  const { items } = useRecentlyViewed()

  if (items.length === 0) return null

  return (
    <section className="py-10 md:py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Recently viewed
          </h2>
          <p className="text-sm text-gray-600 mt-1">Pick up where you left off</p>
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide -mx-1 px-1">
        {items.map((v, i) => (
          <motion.div
            key={`${v.category}-${v.slug}`}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="snap-start shrink-0 w-[220px] sm:w-[240px]"
          >
            <Link
              to={`/vehicle/${v.category}/${v.slug}`}
              className="block rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                <SafeImage
                  src={v.image}
                  alt={v.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 line-clamp-2 leading-snug">
                  {v.name}
                </h3>
                <p className="text-primary-red font-bold mt-2">{v.price}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
