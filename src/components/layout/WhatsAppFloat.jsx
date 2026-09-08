import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

const DEFAULT_PHONE =
  import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210'

function slugToTitle(slug) {
  if (!slug) return 'AutoBazar'
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export default function WhatsAppFloat() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin')) return null

  const m = pathname.match(/^\/vehicle\/[^/]+\/([^/]+)\/?$/)
  const carName = m ? slugToTitle(m[1]) : 'AutoBazar'
  const text = encodeURIComponent(
    `Hi, I am interested in ${carName} (AutoBazar lead)`
  )
  const href = `https://wa.me/${DEFAULT_PHONE.replace(/\D/g, '')}?text=${text}`

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="hidden lg:flex fixed z-[70] h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/30 right-4 bottom-8"
      aria-label="WhatsApp us"
    >
      <FaWhatsapp className="text-3xl" />
    </motion.a>
  )
}
