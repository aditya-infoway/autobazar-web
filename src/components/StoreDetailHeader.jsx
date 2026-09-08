import { useState } from 'react'
import {
  FaPhone,
  FaGlobe,
  FaShareAlt,
  FaChevronDown,
  FaChevronUp,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import { getBrandLogo } from '../data/storeData'

const SOCIAL_LINKS = [
  { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: FaYoutube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
]

export default function StoreDetailHeader({ store }) {
  const [expanded, setExpanded] = useState(false)

  if (!store) return null

  const brandLogo = getBrandLogo(store.brand)
  const displayName = store.name.replace(` - ${store.area}`, '')

  const handleShare = async () => {
    const shareData = {
      title: store.name,
      text: `${store.brand} showroom in ${store.city} — AutoBazar`,
      url: window.location.href,
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(window.location.href)
      }
    } catch {
      /* user cancelled or unsupported */
    }
  }

  return (
    <section className="mb-8 md:mb-10 space-y-4 md:space-y-5">
      {/* Profile card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-elevated overflow-hidden">
        {/* Banner */}
        <div className="relative h-36 sm:h-44 md:h-52 overflow-hidden bg-gradient-to-r from-primary-blue/10 to-primary-red/10">
          <SafeImage
            src={store.image}
            alt={store.name}
            fallbackSrc={LOGO_IMAGE_FALLBACK}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <button
            type="button"
            onClick={handleShare}
            className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-md hover:bg-slate-50 transition-colors"
          >
            <FaShareAlt className="text-[11px]" />
            Share
          </button>
        </div>

        {/* Info row — fully below banner in white area */}
        <div className="px-4 sm:px-6 pt-5 sm:pt-6 pb-5 sm:pb-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            {/* Logo */}
            <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border-2 border-slate-100 shadow-elevated flex items-center justify-center overflow-hidden">
              <SafeImage
                src={brandLogo}
                alt={store.brand}
                fallbackSrc={LOGO_IMAGE_FALLBACK}
                className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
              />
            </div>

            {/* Name & location */}
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl md:text-[1.65rem] font-extrabold text-slate-900 font-display tracking-tight">
                {displayName}
              </h2>
              <p className="mt-1 text-sm text-slate-500 font-medium">
                {store.brand} | {store.city}, {store.state}
              </p>
              <p className="mt-1.5 flex items-start gap-1.5 text-sm text-slate-600">
                <FaMapMarkerAlt className="text-primary-blue shrink-0 mt-0.5 text-xs" />
                <span>{store.address}</span>
              </p>
            </div>
          </div>

          {/* Actions + social */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${store.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <FaPhone className="text-primary-blue text-xs -scale-x-100" />
                Call Now
              </a>
              <a
                href={store.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                <FaGlobe className="text-primary-blue text-xs" />
                View Website
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 font-medium shrink-0">Follow on:</span>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-primary-blue hover:text-white transition-colors"
                  >
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary card */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-elevated p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-3">
          {store.brand} Summary
        </h3>
        <div
          className={`text-sm sm:text-[15px] leading-relaxed text-slate-600 ${
            expanded ? '' : 'line-clamp-3'
          }`}
        >
          <SummaryText text={store.summary} brand={store.brand} />
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary-blue hover:text-primary-red transition-colors"
        >
          {expanded ? (
            <>
              Read less
              <FaChevronUp className="text-[10px]" />
            </>
          ) : (
            <>
              Read more
              <FaChevronDown className="text-[10px]" />
            </>
          )}
        </button>
      </div>
    </section>
  )
}

function SummaryText({ text, brand }) {
  const parts = text.split(new RegExp(`(${brand})`, 'gi'))
  return (
    <p>
      {parts.map((part, i) =>
        part.toLowerCase() === brand.toLowerCase() ? (
          <strong key={i} className="font-bold text-slate-800">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  )
}
