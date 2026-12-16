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
  FaCheck,
} from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import { getBrandLogo } from '../data/storeData'

const DARK_NAVY = '#071430'
const DARK_NAVY_DEEP = '#040B1C'
const DARK_NAVY_ACCENT = '#102A5C'
const SOFT_ICE = '#EEF3FA'

const SOCIAL_LINKS = [
  { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: FaYoutube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
]

export default function StoreDetailHeader({ store, vehicleType = '' }) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!store) return null

  const brandLogo = getBrandLogo(store.brand)
  const displayName = store.name.replace(` - ${store.area}`, '')
  const resolvedType = (
    vehicleType ||
    store.vehicleType ||
    store.type ||
    store.category ||
    ''
  ).toLowerCase()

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
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      /* user cancelled or unsupported */
    }
  }

  return (
    <section className="mb-8 md:mb-10 space-y-4 md:space-y-5">
      {/* Side-by-side Split Showcase: Left Image + Right Dark Navy Content Panel */}
      <div className="rounded-2xl border border-slate-200/90 bg-white shadow-elevated overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Big Vehicle / Showroom Image */}
          <div className="relative lg:col-span-6 min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] bg-slate-900 overflow-hidden">
            <SafeImage
              src={store.image}
              alt={store.name}
              fallbackSrc={LOGO_IMAGE_FALLBACK}
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,11,28,0.12) 0%, rgba(4,11,28,0.58) 100%)',
              }}
            />

            {store.city && (
              <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 backdrop-blur-xs px-3 py-1.5 text-xs font-semibold text-white">
                <FaMapMarkerAlt className="text-[11px] text-blue-300 shrink-0" />
                <span>
                  {store.area ? `${store.area}, ${store.city}` : store.city}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md hover:bg-slate-50 transition-colors"
            >
              {copied ? (
                <>
                  <FaCheck className="text-emerald-600 text-[11px]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <FaShareAlt className="text-[11px]" style={{ color: DARK_NAVY }} />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>

          {/* Right: Dark Navy Content Panel */}
          <div
            className="lg:col-span-6 p-5 sm:p-7 md:p-8 text-white flex flex-col justify-between"
            style={{
              background: `linear-gradient(135deg, ${DARK_NAVY_DEEP} 0%, ${DARK_NAVY} 62%, ${DARK_NAVY_ACCENT} 100%)`,
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-block rounded-md bg-white/10 border border-white/15 px-2.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-blue-100">
                  {resolvedType
                    ? `${store.brand} • ${resolvedType.toUpperCase()} SHOWROOM`
                    : `${store.brand} AUTHORIZED SHOWROOM`}
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white p-1.5 shadow-sm flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={brandLogo}
                    alt={store.brand}
                    fallbackSrc={LOGO_IMAGE_FALLBACK}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="text-xl sm:text-2xl md:text-[28px] font-extrabold text-white font-display tracking-tight leading-tight">
                    {displayName}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-blue-100/85 font-medium">
                    {store.brand} | {store.city}, {store.state}
                  </p>
                </div>
              </div>

              {store.address && (
                <p className="mt-4 flex items-start gap-2 text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                  <FaMapMarkerAlt className="text-blue-300 shrink-0 mt-1 text-xs" />
                  <span>{store.address}</span>
                </p>
              )}

              {Array.isArray(store.services) && store.services.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {store.services.slice(0, 4).map((service) => (
                    <span
                      key={service}
                      className="rounded-md bg-white/10 border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-blue-50"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Actions + Social */}
            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap gap-2.5">
                {store.phone && (
                  <a
                    href={`tel:${store.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold transition hover:bg-blue-50"
                    style={{ color: DARK_NAVY }}
                  >
                    <FaPhone className="text-xs -scale-x-100" />
                    Call Now
                  </a>
                )}
                {store.website && (
                  <a
                    href={store.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <FaGlobe className="text-xs" />
                    View Website
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-blue-100/80 font-medium shrink-0">Follow:</span>
                {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white hover:text-[#071430] transition-colors"
                  >
                    <Icon className="text-xs" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary card */}
      <div className="rounded-2xl border border-slate-200/90 bg-white shadow-elevated overflow-hidden">
        <div
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${DARK_NAVY_DEEP} 0%, ${DARK_NAVY} 55%, ${DARK_NAVY_ACCENT} 100%)`,
          }}
        />
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              {store.brand} Summary
            </h3>
            <span
              className="rounded-md px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
              style={{ backgroundColor: SOFT_ICE, color: DARK_NAVY }}
            >
              Showroom Overview
            </span>
          </div>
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
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold transition-colors hover:opacity-80"
            style={{ color: DARK_NAVY }}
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