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
} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { getStoredUser } from './AuthModal'
import LocationPickerModal from './location/LocationPickerModal'
import SafeImage from './ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'

const buyLinks = [
  {
    label: 'Cars',
    to: '/vehicles?type=Car',
    desc: 'Sedans, SUVs & hatchbacks',
    icon: FaCar,
  },
  {
    label: 'Bikes',
    to: '/vehicles?type=Bike',
    desc: 'Motorcycles & scooters',
    icon: FaMotorcycle,
  },
  {
    label: 'EV',
    to: '/vehicles?type=EV',
    desc: 'Electric cars & two-wheelers',
    icon: FaBolt,
  },
  {
    label: 'Tractors',
    to: '/vehicles?type=Tractor',
    desc: 'Farm & utility tractors',
    icon: FaTractor,
  },
]

const financeLinks = [
  { label: 'Finance hub', to: '/finance', desc: 'Loans & tools' },
  { label: 'EMI calculator', to: '/finance/emi-calculator', desc: 'Live EMI & breakdown' },
  { label: 'Loan eligibility', to: '/finance/loan-eligibility', desc: 'Smart checker' },
  { label: 'Budget planner', to: '/tools/budget-planner', desc: 'Monthly EMI to cars' },
  { label: 'Running cost', to: '/tools/running-cost', desc: 'Fuel & service TCO' },
]

// Icon map for the mobile sidebar's flat link list (desktop nav is untouched)
const mobileLinkIcons = {
  home: FaHome,
  sell: FaTags,
  compare: FaBalanceScale,
  popular: FaFire,
  newLaunches: FaRocket,
  brands: FaCrown,
  serviceCenters: FaTools,
  contact: FaPhoneAlt,
}

const LOCATION_STORAGE_KEY = 'autobazar_city'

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
      <header className="app-header bg-white fixed top-0 left-0 right-0 z-50 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-[72px] md:h-20">
            <Link to="/" className="flex items-center space-x-2 group">
              <SafeImage
                src="/logo-dark.png"
                alt="Auto Bazar"
                fallbackSrc={LOGO_IMAGE_FALLBACK}
                loading="eager"
                className="h-8 md:h-10 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link
                to="/"
                className="px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
              >
                Home
              </Link>

              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                >
                  Buy vehicle
                  <FaChevronDown className="text-xs opacity-70" />
                </button>
                <div className="absolute left-0 top-full pt-2 w-[min(100vw-2rem,520px)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="rounded-2xl border border-gray-100 bg-white shadow-xl shadow-gray-300/40 p-5 grid grid-cols-2 gap-3">
                    {buyLinks.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="rounded-xl p-4 hover:bg-gradient-to-br hover:from-blue-50 hover:to-white border border-transparent hover:border-primary-blue/15 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                      >
                        <span className="font-bold text-primary-blue block">
                          {item.label}
                        </span>
                        <span className="text-xs text-gray-500 mt-1 block">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                >
                  Finance
                  <FaChevronDown className="text-xs opacity-70" />
                </button>
                <div className="absolute left-0 top-full pt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="rounded-2xl border border-gray-100 bg-white shadow-xl p-2">
                    {financeLinks.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="block rounded-xl px-4 py-3 hover:bg-primary-blue hover:text-white transition-colors duration-200"
                      >
                        <span className="font-semibold text-sm block">
                          {item.label}
                        </span>
                        <span className="text-xs opacity-80">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div> */}

              <Link
                to="/sell"
                className="px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
              >
                Sell
              </Link>
              <Link
                to="/compare"
                className="px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
              >
                Compare
              </Link>
              <Link
                to="/brands"
                className="px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
              >
                Brands
              </Link>
              {/* <Link
                to="/finance#emi"
                className="px-3 py-2 rounded-xl text-body-lg font-semibold text-white bg-gradient-to-r from-primary-blue to-primary-blue-end shadow-md shadow-primary-blue/20 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                EMI
              </Link> */}

              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-body-lg font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                >
                  More
                  <FaChevronDown className="text-xs opacity-70" />
                </button>
                <div className="absolute right-0 top-full pt-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="rounded-2xl border border-gray-100 bg-white shadow-xl py-2">
                    <Link
                      to="/vehicles/popular"
                      className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                    >
                      Popular
                    </Link>
                    <Link
                      to="/vehicles/new-launches"
                      className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                    >
                      New launches
                    </Link>
                    <Link
                      to="/service-centers"
                      className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                    >
                      Service centers
                    </Link>
                    <Link
                      to="/contact"
                      className="block px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                    >
                      Contact
                    </Link>
                  </div>
                </div>
              </div>
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLocationOpen(true)}
                className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                title="Select location"
              >
                <FaMapMarkerAlt className="text-primary-blue" />
                <span className="hidden xl:inline max-w-[100px] truncate">
                  {selectedCity}
                </span>
              </button>
              <div>
                <Link to="/wishlist" className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200">
                  <FaHeart className="text-xl text-red-500" />
                </Link>
              </div>
              <div className="relative">
                {user?.verified ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        setAccountOpen((v) => !v)
                      }}
                      className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                      aria-haspopup="menu"
                      aria-expanded={accountOpen}
                      title="Account"
                    >
                      <FaUserCircle className="text-xl" />
                      <span className="hidden xl:inline">Account</span>
                      <FaChevronDown className="text-xs opacity-70" />
                    </button>

                    {accountOpen && (
                      <div
                        className="absolute right-0 top-full pt-2 z-50"
                        role="menu"
                        onMouseLeave={() => setAccountOpen(false)}
                      >
                        <div className="w-56 rounded-2xl border border-gray-100 bg-white shadow-xl py-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAccountOpen(false)
                              navigate('/account')
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                            role="menuitem"
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={openVendorRegistration}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1 flex items-center gap-2"
                            role="menuitem"
                          >
                            <FaStore className="text-primary-blue" />
                            Vendor Registration
                          </button>
                          <button
                            type="button"
                            onClick={logout}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-primary-red hover:bg-red-50 rounded-lg mx-1 flex items-center gap-2"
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
                      className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-semibold text-gray-800 hover:text-primary-blue hover:bg-blue-50/80 transition-all duration-200"
                      aria-haspopup="menu"
                      aria-expanded={signInOpen}
                      title="Sign in"
                    >
                      <FaUserCircle className="text-xl" />
                      <span className="hidden xl:inline">Sign in</span>
                      <FaChevronDown className="text-xs opacity-70" />
                    </button>

                    {signInOpen && (
                      <div
                        className="absolute right-0 top-full pt-2 z-50"
                        role="menu"
                        onMouseLeave={() => setSignInOpen(false)}
                      >
                        <div className="w-56 rounded-2xl border border-gray-100 bg-white shadow-xl py-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              setSignInOpen(false)
                              openAuth(e)
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                            role="menuitem"
                          >
                            Sign in
                          </button>
                          <button
                            type="button"
                            onClick={openAuthAsVendor}
                            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg mx-1 flex items-center gap-2"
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

            {/* Mobile-only location trigger */}
            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-gray-800 hover:bg-blue-50/80 transition-colors duration-200 max-w-[110px]"
              aria-label="Select location"
            >
              <FaMapMarkerAlt className="text-primary-blue shrink-0" />
              <span className="text-xs font-semibold truncate">{selectedCity}</span>
            </button>

            <button
              className="lg:hidden menu-toggle text-2xl text-gray-700 hover:text-primary-blue transition-colors z-[60] relative p-2 rounded-xl hover:bg-gray-100"
              onClick={(e) => {
                e.stopPropagation()
                setIsMenuOpen(!isMenuOpen)
              }}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      <div className="app-header-spacer" aria-hidden="true" />

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[70] lg:hidden transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* ============ MOBILE SIDEBAR — premium redesign, icons + tighter type ============ */}
      <div
        className={`mobile-sidebar fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-[75] transform transition-transform duration-300 ease-in-out lg:hidden pt-[var(--safe-area-top)] ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0 bg-gradient-to-r from-gray-50 to-white">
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
              className="text-gray-500 hover:text-primary-blue transition-colors p-2 rounded-full hover:bg-gray-100"
              aria-label="Close menu"
            >
              <FaTimes className="text-lg" />
            </button>
          </div>

          <nav className="flex flex-col flex-1 px-4 py-4 overflow-y-auto">
            {/* Home */}
            <Link
              to="/"
              className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gradient-to-r hover:from-primary-blue hover:to-primary-blue-end hover:text-white transition-all duration-200"
              onClick={handleLinkClick}
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-primary-blue group-hover:bg-white/20 group-hover:text-white transition-colors shrink-0">
                <FaHome className="text-sm" />
              </span>
              <span className="text-sm font-semibold flex-1">Home</span>
              <FaChevronRight className="text-[10px] opacity-0 group-hover:opacity-70 transition-opacity" />
            </Link>

            {/* Buy vehicle */}
            <p className="px-3 pt-4 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Buy vehicle
            </p>
            <div className="space-y-0.5">
              {buyLinks.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-blue-50/70 transition-colors duration-200"
                    onClick={handleLinkClick}
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors shrink-0">
                      <Icon className="text-sm" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-gray-800">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-gray-400 truncate">
                        {item.desc}
                      </span>
                    </span>
                    <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-primary-blue transition-colors shrink-0" />
                  </Link>
                )
              })}
            </div>

            {/* Sell / Compare */}
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-0.5">
              <Link
                to="/sell"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 text-primary-red shrink-0">
                  <mobileLinkIcons.sell className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Sell</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-primary-red transition-colors" />
              </Link>
              <Link
                to="/compare"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-gray-600 shrink-0">
                  <mobileLinkIcons.compare className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Compare</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
            </div>

            {/* More */}
            <p className="px-3 pt-4 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              More
            </p>
            <div className="space-y-0.5">
              <Link
                to="/vehicles/popular"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-50 text-orange-500 shrink-0">
                  <mobileLinkIcons.popular className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Popular</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
              <Link
                to="/vehicles/new-launches"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-50 text-purple-500 shrink-0">
                  <mobileLinkIcons.newLaunches className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">New launches</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
              <Link
                to="/brands"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-yellow-50 text-yellow-500 shrink-0">
                  <mobileLinkIcons.brands className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Brands</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
              <Link
                to="/service-centers"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-teal-50 text-teal-500 shrink-0">
                  <mobileLinkIcons.serviceCenters className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Service centers</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
              <Link
                to="/contact"
                className="group flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={handleLinkClick}
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-50 text-green-500 shrink-0">
                  <mobileLinkIcons.contact className="text-sm" />
                </span>
                <span className="text-sm font-semibold flex-1">Contact</span>
                <FaChevronRight className="text-[10px] text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
            </div>

            {/* Account / Auth actions */}
            <div className="mt-auto pt-5 border-t border-gray-100">
              {user?.verified ? (
                <div className="space-y-2 px-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/account')
                      handleLinkClick()
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                  >
                    <FaUserCircle className="text-base" /> Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openVendorRegistration()
                      handleLinkClick()
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary-blue/30 text-sm font-semibold text-primary-blue hover:bg-blue-50 transition"
                  >
                    <FaStore className="text-base" /> Vendor Registration
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      handleLinkClick()
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                  >
                    <FaSignOutAlt className="text-base" /> Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-2 px-1">
                  <button
                    type="button"
                    onClick={() => {
                      openAuth()
                      handleLinkClick()
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary-red to-primary-red-end shadow-lg shadow-red-200/50"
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
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-primary-blue border border-primary-blue/30 hover:bg-blue-50 transition"
                  >
                    <FaStore className="text-base" />
                    Vendor Registration
                  </button>
                </div>
              )}
            </div>
          </nav>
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
