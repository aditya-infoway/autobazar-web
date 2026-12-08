import { useState, useEffect } from 'react'
import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
  FaStore,
  FaHome,
  FaCar,
  FaMotorcycle,
  FaBolt,
  FaTractor,
  FaTags,
  FaBalanceScale,
  FaFire,
  FaRocket,
  FaCrown,
  FaTools,
  FaPhoneAlt,
  FaChevronRight,
  FaHeart,
  FaMapMarkerAlt,
  FaEnvelope,
} from 'react-icons/fa'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { getStoredUser } from './AuthModal'
import LocationPickerModal from './location/LocationPickerModal'
import SafeImage from './ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'

// Top bar content - replace these placeholders with your real details
const SUPPORT_PHONE = '+91 00000 00000'
const SUPPORT_EMAIL = 'support@autobazar.example'
const TOP_BAR_SLOGAN = 'Find your next vehicle. Buy at your pace.'

const buyLinks = [
  { label: 'Cars', to: '/vehicles?type=Car', desc: 'Sedans, SUVs & hatchbacks', icon: FaCar },
  { label: 'Bikes', to: '/vehicles?type=Bike', desc: 'Motorcycles & scooters', icon: FaMotorcycle },
  { label: 'EV', to: '/vehicles?type=EV', desc: 'Electric cars & two-wheelers', icon: FaBolt },
  { label: 'Tractors', to: '/vehicles?type=Tractor', desc: 'Farm & utility tractors', icon: FaTractor },
]

// Kept for later (the Finance menu is currently not shown)
// eslint-disable-next-line no-unused-vars
const financeLinks = [
  { label: 'Finance hub', to: '/finance', desc: 'Loans & tools' },
  { label: 'EMI calculator', to: '/finance/emi-calculator', desc: 'Live EMI & breakdown' },
  { label: 'Loan eligibility', to: '/finance/loan-eligibility', desc: 'Smart checker' },
  { label: 'Budget planner', to: '/tools/budget-planner', desc: 'Monthly EMI to cars' },
  { label: 'Running cost', to: '/tools/running-cost', desc: 'Fuel & service TCO' },
]

const moreLinks = [
  { label: 'Popular', to: '/vehicles/popular', icon: FaFire },
  { label: 'New launches', to: '/vehicles/new-launches', icon: FaRocket },
  { label: 'Service centers', to: '/service-centers', icon: FaTools },
  { label: 'Contact', to: '/contact', icon: FaPhoneAlt },
]

const LOCATION_STORAGE_KEY = 'autobazar_city'

const ROUTE_LABELS = {
  brands: 'Brands',
  categories: 'Categories',
  contact: 'Contact Us',
  vehicles: 'Vehicles',
  popular: 'Popular Vehicles',
  'new-launches': 'New Launches',
  stores: 'Brand Stores',
  about: 'About Us',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  sitemap: 'Sitemap',
  account: 'Account',
  'service-centers': 'Service Centers',
  finance: 'Finance',
  'emi-calculator': 'EMI Calculator',
  'loan-eligibility': 'Loan Eligibility',
  recommendation: 'Recommendations',
  tools: 'Tools',
  'budget-planner': 'Budget Planner',
  'running-cost': 'Running Cost',
  sell: 'Sell Vehicle',
  compare: 'Compare',
  wishlist: 'Wishlist',
}

function formatSlug(slug) {
  return decodeURIComponent(slug)
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function SiteBreadcrumb() {
  const { pathname, search } = useLocation()

  if (pathname === '/' || pathname.startsWith('/admin') || pathname === '/signin') {
    return null
  }

  const segments = pathname.split('/').filter(Boolean)
  const searchParams = new URLSearchParams(search)
  const items = [{ label: 'Home', to: '/' }]

  if (segments[0] === 'vehicle' && segments.length >= 3) {
    const category = segments[1]
    const vehicleSlug = segments[2]
    const categoryTitle = category.toLowerCase() === 'ev'
      ? 'EVs'
      : `${category.charAt(0).toUpperCase() + category.slice(1)}s`
    const typeParam = category.toLowerCase() === 'ev'
      ? 'EV'
      : category.charAt(0).toUpperCase() + category.slice(1)

    items.push({ label: 'Vehicles', to: '/vehicles' })
    items.push({ label: categoryTitle, to: `/vehicles?type=${typeParam}` })
    items.push({ label: formatSlug(vehicleSlug), to: null })
  } else if (segments[0] === 'vehicles' && segments.length === 1) {
    const type = searchParams.get('type')
    const brand = searchParams.get('brand')
    items.push({ label: 'Vehicles', to: type || brand ? '/vehicles' : null })
    if (type) {
      items.push({
        label: type,
        to: brand ? `/vehicles?type=${encodeURIComponent(type)}` : null,
      })
    }
    if (brand) {
      items.push({ label: brand, to: null })
    }
  } else {
    let accPath = ''
    segments.forEach((seg, idx) => {
      accPath += `/${seg}`
      const isLast = idx === segments.length - 1
      const label = ROUTE_LABELS[seg] || formatSlug(seg)
      items.push({ label, to: isLast ? null : accPath })
    })
  }

  return (
    <div className="border-b border-slate-200/80 bg-slate-50/90">
      <nav
        aria-label="Breadcrumb"
        className="container mx-auto flex flex-wrap items-center gap-1.5 px-4 py-2.5 text-xs text-slate-500 sm:text-[13px]"
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <FaChevronRight className="text-[9px] text-slate-300" />}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 transition hover:text-primary-blue"
                >
                  {idx === 0 && <FaHome className="text-[11px] text-primary-blue" />}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span className="font-bold text-primary-blue">{item.label}</span>
              )}
            </span>
          )
        })}
      </nav>
    </div>
  )
}

// Desktop nav link style (plain text, blue on hover)
const navLink =
  'rounded-sm px-1 py-2 text-sm font-semibold text-slate-700 transition hover:text-primary-blue xl:px-1.5 xl:text-[15px]'

// Outlined and solid button styles for the right side of the header
const outlineBtn =
  'flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition hover:bg-blue-50 hover:text-primary-blue xl:text-sm'
const solidBtn =
  'flex min-h-10 items-center gap-2 rounded-lg bg-primary-blue px-3.5 text-xs font-bold text-white shadow-md transition hover:brightness-110 xl:text-sm'

// One row of the mobile sidebar
const MobileLink = ({ to, icon: Icon, label, desc, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="group flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
  >
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-primary-blue transition-colors group-hover:bg-primary-blue group-hover:text-white">
      <Icon className="text-sm" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block">{label}</span>
      {desc && <span className="block truncate text-[11px] font-normal text-slate-400">{desc}</span>}
    </span>
    <FaChevronRight className="shrink-0 text-[10px] text-slate-300 transition-colors group-hover:text-primary-blue" />
  </Link>
)

const Header = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const [signInOpen, setSignInOpen] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState('Select City')

  useEffect(() => {
    const sync = () => setUser(getStoredUser())
    sync()
    window.addEventListener('storage', sync)
    window.addEventListener('autobazar:auth-changed', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('autobazar:auth-changed', sync)
    }
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem(LOCATION_STORAGE_KEY)
    if (stored) setSelectedCity(stored)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen) {
        const sidebar = document.querySelector('.mobile-sidebar')
        const toggle = document.querySelector('.menu-toggle')
        if (
          sidebar &&
          toggle &&
          !sidebar.contains(event.target) &&
          !toggle.contains(event.target)
        ) {
          setIsMenuOpen(false)
        }
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const handleLinkClick = () => setIsMenuOpen(false)

  const openAuth = (e) => {
    e?.preventDefault()
    window.dispatchEvent(new Event('autobazar:open-auth'))
  }

  const openAuthAsVendor = (e) => {
    e?.preventDefault()
    setSignInOpen(false)
    window.dispatchEvent(
      new CustomEvent('autobazar:open-auth', { detail: { intent: 'vendor' } })
    )
  }

  const openVendorRegistration = (e) => {
    e?.preventDefault()
    setAccountOpen(false)
    setSignInOpen(false)
    window.dispatchEvent(new Event('autobazar:open-vendor-registration'))
  }

  const logout = () => {
    localStorage.removeItem('autobazar_user')
    window.dispatchEvent(new Event('autobazar:auth-changed'))
    setAccountOpen(false)
  }

  const handleCitySelect = (cityName) => {
    setSelectedCity(cityName)
    localStorage.setItem(LOCATION_STORAGE_KEY, cityName)
    window.dispatchEvent(
      new CustomEvent('autobazar:city-changed', { detail: { city: cityName } })
    )
  }

  return (
    <>
      <header className="app-header fixed left-0 right-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        {/* Dark top bar (hidden on phones to save space) */}
        <div className="hidden h-8 bg-[#060f1e] text-blue-100 sm:block">
          <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 text-[11px] font-medium lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <FaPhoneAlt aria-hidden="true" className="text-[10px] text-blue-300" />
                {SUPPORT_PHONE}
              </span>
              <span className="hidden items-center gap-1.5 whitespace-nowrap md:inline-flex">
                <FaEnvelope aria-hidden="true" className="text-[10px] text-blue-300" />
                {SUPPORT_EMAIL}
              </span>
            </div>
            <p className="hidden text-center font-semibold text-white lg:block">{TOP_BAR_SLOGAN}</p>
            <nav aria-label="Support links" className="flex items-center justify-end gap-3 whitespace-nowrap">
              <Link to="/contact" className="hover:text-white hover:underline">Help</Link>
              <Link to="/contact#faq" className="hover:text-white hover:underline">FAQ</Link>
              <Link to="/contact" className="hover:text-white hover:underline">Contact Us</Link>
            </nav>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex h-[72px] items-center justify-between gap-2 md:h-20 lg:gap-3">
            <Link to="/" className="group flex shrink-0 items-center space-x-2">
              <SafeImage
                src="/logo-dark.png"
                alt="Auto Bazar"
                fallbackSrc={LOGO_IMAGE_FALLBACK}
                loading="eager"
                className="h-8 w-auto transition-transform duration-300 group-hover:scale-105 md:h-10"
              />
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-5">
              <Link to="/" className={navLink}>Home</Link>

              <div className="group relative">
                <button type="button" className={`${navLink} flex items-center gap-1`}>
                  Buy vehicle
                  <FaChevronDown className="text-xs opacity-70" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 w-[min(100vw-2rem,520px)] pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/40">
                    {buyLinks.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="rounded-xl border border-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-blue/15 hover:bg-blue-50/60 hover:shadow-md"
                      >
                        <span className="block font-bold text-primary-blue">{item.label}</span>
                        <span className="mt-1 block text-xs text-gray-500">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/sell" className={navLink}>Sell</Link>
              <Link to="/compare" className={navLink}>Compare</Link>
              <Link to="/brands" className={navLink}>Brands</Link>

              <div className="group relative">
                <button type="button" className={`${navLink} flex items-center gap-1`}>
                  More
                  <FaChevronDown className="text-xs opacity-70" />
                </button>
                <div className="invisible absolute right-0 top-full z-50 w-52 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                    {moreLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="mx-1 block rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-primary-blue"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className={outlineBtn}
                title="Select location"
              >
                <FaMapMarkerAlt className="text-primary-blue" />
                <span className="hidden max-w-[100px] truncate xl:inline">{selectedCity}</span>
              </button>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="grid h-10 w-10 place-items-center rounded-lg transition hover:bg-red-50"
              >
                <FaHeart className="text-xl text-red-500" />
              </Link>

              <div className="relative">
                {user?.verified ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        setAccountOpen((v) => !v)
                      }}
                      className={outlineBtn}
                      aria-haspopup="menu"
                      aria-expanded={accountOpen}
                      title="Account"
                    >
                      <FaUserCircle className="text-lg" />
                      <span className="hidden xl:inline">Account</span>
                      <FaChevronDown className="text-xs opacity-70" />
                    </button>

                    {accountOpen && (
                      <div
                        className="absolute right-0 top-full z-50 pt-2"
                        role="menu"
                        onMouseLeave={() => setAccountOpen(false)}
                      >
                        <div className="w-56 rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                          <button
                            type="button"
                            onClick={() => {
                              setAccountOpen(false)
                              navigate('/account')
                            }}
                            className="mx-1 w-[calc(100%-0.5rem)] rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={openVendorRegistration}
                            className="mx-1 flex w-[calc(100%-0.5rem)] items-center gap-2 rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            <FaStore className="text-primary-blue" />
                            Vendor Registration
                          </button>
                          <button
                            type="button"
                            onClick={logout}
                            className="mx-1 flex w-[calc(100%-0.5rem)] items-center gap-2 rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-primary-red hover:bg-red-50"
                            role="menuitem"
                          >
                            <FaSignOutAlt />
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        setSignInOpen((v) => !v)
                      }}
                      className={solidBtn}
                      aria-haspopup="menu"
                      aria-expanded={signInOpen}
                      title="Sign in"
                    >
                      <FaUserCircle className="text-lg" />
                      <span>Sign in</span>
                      <FaChevronDown className="text-xs opacity-80" />
                    </button>

                    {signInOpen && (
                      <div
                        className="absolute right-0 top-full z-50 pt-2"
                        role="menu"
                        onMouseLeave={() => setSignInOpen(false)}
                      >
                        <div className="w-56 rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                          <button
                            type="button"
                            onClick={(e) => {
                              setSignInOpen(false)
                              openAuth(e)
                            }}
                            className="mx-1 w-[calc(100%-0.5rem)] rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            Sign in
                          </button>
                          <button
                            type="button"
                            onClick={openAuthAsVendor}
                            className="mx-1 flex w-[calc(100%-0.5rem)] items-center gap-2 rounded-lg px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-gray-50"
                            role="menuitem"
                          >
                            <FaStore className="text-primary-blue" />
                            Vendor Registration
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Mobile: location trigger and menu button */}
            <div className="ml-auto flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="flex max-w-[120px] items-center gap-1.5 rounded-lg px-2.5 py-2 text-slate-800 transition-colors hover:bg-blue-50"
                aria-label="Select location"
              >
                <FaMapMarkerAlt className="shrink-0 text-primary-blue" />
                <span className="truncate text-xs font-semibold">{selectedCity}</span>
              </button>

              <button
                className="menu-toggle relative z-[60] grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-xl text-slate-700 transition hover:bg-blue-50 hover:text-primary-blue"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsMenuOpen(!isMenuOpen)
                }}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacers: one for the main bar, one for the top bar (sm and up) */}
      <div className="app-header-spacer" aria-hidden="true" />
      <div className="hidden h-8 sm:block" aria-hidden="true" />

      {/* Global Breadcrumb Bar (All pages except Home, Admin, SignIn) */}
      <SiteBreadcrumb />

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#060f1e]/50 transition-opacity duration-300 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile sidebar: slides in from the right */}
      <div
        aria-hidden={!isMenuOpen}
        className={`mobile-sidebar fixed right-0 top-0 z-[75] h-full w-[calc(100%-1.5rem)] max-w-sm transform border-l border-slate-200 bg-white pt-[var(--safe-area-top)] shadow-2xl transition-all duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'visible translate-x-0' : 'invisible translate-x-full'}`}
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
            <Link to="/" className="flex items-center space-x-2" onClick={handleLinkClick}>
              <SafeImage
                src="/logo-dark.png"
                alt="Auto Bazar"
                fallbackSrc={LOGO_IMAGE_FALLBACK}
                loading="eager"
                className="h-7 w-auto"
              />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-blue-50 hover:text-primary-blue"
              aria-label="Close menu"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
            <p className="mb-2 text-base font-extrabold text-[#060f1e]">Explore Auto Bazar</p>

            <div className="grid gap-1">
              <MobileLink to="/" icon={FaHome} label="Home" onClick={handleLinkClick} />
            </div>

            <p className="px-2 pb-1.5 pt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Buy vehicle</p>
            <div className="grid gap-1">
              {buyLinks.map((item) => (
                <MobileLink key={item.to} to={item.to} icon={item.icon} label={item.label} desc={item.desc} onClick={handleLinkClick} />
              ))}
            </div>

            <div className="mt-4 grid gap-1 border-t border-slate-200 pt-4">
              <MobileLink to="/sell" icon={FaTags} label="Sell" onClick={handleLinkClick} />
              <MobileLink to="/compare" icon={FaBalanceScale} label="Compare" onClick={handleLinkClick} />
            </div>

            <p className="px-2 pb-1.5 pt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">More</p>
            <div className="grid gap-1">
              <MobileLink to="/vehicles/popular" icon={FaFire} label="Popular" onClick={handleLinkClick} />
              <MobileLink to="/vehicles/new-launches" icon={FaRocket} label="New launches" onClick={handleLinkClick} />
              <MobileLink to="/brands" icon={FaCrown} label="Brands" onClick={handleLinkClick} />
              <MobileLink to="/service-centers" icon={FaTools} label="Service centers" onClick={handleLinkClick} />
              <MobileLink to="/contact" icon={FaPhoneAlt} label="Contact" onClick={handleLinkClick} />
            </div>
          </nav>

          {/* Account / auth actions */}
          <div className="grid shrink-0 gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
            {user?.verified ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/account')
                    handleLinkClick()
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-800 transition hover:bg-blue-50"
                >
                  <FaUserCircle className="text-base" /> Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openVendorRegistration()
                    handleLinkClick()
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-primary-blue/30 bg-white text-sm font-bold text-primary-blue transition hover:bg-blue-50"
                >
                  <FaStore className="text-base" /> Vendor Registration
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    handleLinkClick()
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-slate-800 transition hover:bg-gray-50"
                >
                  <FaSignOutAlt className="text-base" /> Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    openAuth()
                    handleLinkClick()
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-blue text-sm font-bold text-white shadow-md transition hover:brightness-110"
                >
                  <FaUserCircle className="text-base" />
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openAuthAsVendor()
                    handleLinkClick()
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-primary-blue/30 bg-white text-sm font-bold text-primary-blue transition hover:bg-blue-50"
                >
                  <FaStore className="text-base" />
                  Vendor Registration
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <LocationPickerModal
        isOpen={locationOpen}
        onClose={() => setLocationOpen(false)}
        currentCity={selectedCity}
        onSelect={handleCitySelect}
      />
    </>
  )
}

export default Header