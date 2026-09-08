import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  FaHome,
  FaCompass,
  FaHeart,
  FaSearch,
  FaUser,
  FaUserCircle,
  FaStore,
  FaSignOutAlt,
  FaSignInAlt,
  FaTimes,
  FaTags,
  FaBalanceScale,
  FaCrown,
  FaPhoneAlt,
  FaFire,
  FaRocket,
  FaCar,
  FaMotorcycle,
  FaTractor,
  FaBolt,
} from 'react-icons/fa'
import { getStoredUser } from '../AuthModal'

const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: FaHome, path: '/' },
  { key: 'explore', label: 'Explore', icon: FaCompass, sheet: 'explore' },
  { key: 'favorite', label: 'Favorite', icon: FaHeart, path: '/wishlist' },
  { key: 'find', label: 'Find', icon: FaSearch, path: '/service-centers' },
  { key: 'profile', label: 'Profile', icon: FaUser, sheet: 'profile' },
]

const EXPLORE_CATEGORIES = [
  {
    key: 'car',
    label: 'Car',
    icon: FaCar,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=400&fit=crop',
    path: '/vehicles?type=Car',
    accent: 'bg-primary-blue',
  },
  {
    key: 'bike',
    label: 'Bike',
    icon: FaMotorcycle,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&h=400&fit=crop',
    path: '/vehicles?type=Bike',
    accent: 'bg-primary-red',
  },
  {
    key: 'tractor',
    label: 'Tractor',
    icon: FaTractor,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfHwdqzjpVyPZwIaUMGK9a7gMjYWj6Dcld4Jg_KPjCnG3LsLAuZILY4fs&s=10',
    path: '/vehicles?type=Tractor',
    accent: 'bg-emerald-500',
  },
  {
    key: 'ev',
    label: 'EV',
    icon: FaBolt,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&h=400&fit=crop',
    path: '/vehicles?type=EV',
    accent: 'bg-amber-500',
  },
]

// Renders the category photo with a placeholder fallback
const CategoryImage = ({ src, alt, Icon }) => {
  const [imgFailed, setImgFailed] = useState(false)
  return (
    <div className="absolute inset-0 w-full h-full">
      <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
        <Icon className="text-gray-300 text-5xl" />
      </div>
      {!imgFailed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
    </div>
  )
}

// Updated CategoryCard per requested design:

const CategoryCard = ({ label, icon: Icon, image, path, accent, onSelect }) => (
  <div className="flex flex-col gap-2.5">
    <button
      type="button"
      onClick={() => onSelect(path)}
      className="group relative aspect-[4/3] rounded-[24px] overflow-hidden bg-white shadow-[0_4px_16px_rgba(15,23,42,0.1)] active:scale-[0.97] transition-all duration-200"
    >
      <CategoryImage src={image} alt={label} Icon={Icon} />

      {/* Icon placed in the top right, sitting over the curve */}
      <div className={`absolute top-0 right-0 p-3 rounded-bl-3xl ${accent}`}>
        <Icon className="text-white text-base" />
      </div>
    </button>

    {/* Category name now sits below the box */}
    <span className="text-center text-slate-900 font-extrabold text-sm tracking-wide">
      {label}
    </span>
  </div>
)

export default function MobileActionDock() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [exploreSheetOpen, setExploreSheetOpen] = useState(false)
  const [user, setUser] = useState(null)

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

  if (pathname.startsWith('/admin')) return null

  const isActive = (path) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  const handleTabClick = (item) => {
    if (item.sheet === 'explore') {
      setSheetOpen(false)
      setExploreSheetOpen(true)
    } else if (item.sheet === 'profile') {
      setExploreSheetOpen(false)
      setSheetOpen(true)
    } else {
      navigate(item.path)
    }
  }

  const openAuth = () => {
    setSheetOpen(false)
    window.dispatchEvent(new Event('autobazar:open-auth'))
  }

  const openAuthAsVendor = () => {
    setSheetOpen(false)
    window.dispatchEvent(
      new CustomEvent('autobazar:open-auth', { detail: { intent: 'vendor' } })
    )
  }

  const openVendorRegistration = () => {
    setSheetOpen(false)
    window.dispatchEvent(new Event('autobazar:open-vendor-registration'))
  }

  const logout = () => {
    localStorage.removeItem('autobazar_user')
    window.dispatchEvent(new Event('autobazar:auth-changed'))
    setSheetOpen(false)
  }

  const goTo = (path) => {
    setSheetOpen(false)
    navigate(path)
  }

  const goToCategory = (path) => {
    setExploreSheetOpen(false)
    navigate(path)
  }

  const authOptions = user?.verified
    ? [
      { key: 'account', label: 'Profile', icon: FaUserCircle, onClick: () => goTo('/account') },
      { key: 'vendor', label: 'Vendor Registration', icon: FaStore, onClick: openVendorRegistration },
      { key: 'logout', label: 'Logout', icon: FaSignOutAlt, onClick: logout, danger: true },
    ]
    : [
      { key: 'signin', label: 'Sign In', icon: FaSignInAlt, onClick: openAuth },
      { key: 'vendor', label: 'Vendor Registration', icon: FaStore, onClick: openAuthAsVendor },
    ]

  const linkOptions = [
    { key: 'sell', label: 'Sell', icon: FaTags, onClick: () => goTo('/sell') },
    { key: 'compare', label: 'Compare', icon: FaBalanceScale, onClick: () => goTo('/compare') },
    { key: 'brands', label: 'Brands', icon: FaCrown, onClick: () => goTo('/brands') },
    { key: 'popular', label: 'Popular', icon: FaFire, onClick: () => goTo('/vehicles/popular') },
    { key: 'newLaunches', label: 'New Launches', icon: FaRocket, onClick: () => goTo('/vehicles/new-launches') },
    { key: 'contact', label: 'Contact', icon: FaPhoneAlt, onClick: () => goTo('/contact') },
  ]

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-[65] lg:hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-lg mx-auto rounded-full bg-gradient-to-r from-primary-red to-primary-red-end border border-gray-200/90 shadow-[0_8px_32px_rgba(15,23,42,0.14)] px-1.5 py-1.5">
          <div className="flex items-center justify-between">
            {NAV_ITEMS.map((item) => {
              const { key, label, icon: Icon, path, sheet } = item
              const active =
                sheet === 'explore' ? exploreSheetOpen
                  : sheet === 'profile' ? sheetOpen
                    : isActive(path)
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleTabClick(item)}
                  className={`flex-1 flex flex-col items-center justify-center gap-0.5 rounded-full py-2 min-h-[52px] transition-all duration-200 touch-manipulation active:scale-[0.95] ${active
                    ? 'bg-gradient-to-r from-[#fff] to-[#fff] text-primary-red shadow-md'
                    : 'text-white'
                    }`}
                >
                  <Icon className={active ? 'text-lg' : 'text-white'} />
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wide ${active ? 'text-primary-red' : 'text-white'
                      }`}
                  >
                    {label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {exploreSheetOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setExploreSheetOpen(false)}
          />

          <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(15,23,42,0.25)] pb-[max(1rem,env(safe-area-inset-bottom))] animate-[slideUp_0.25s_ease-out] max-h-[85vh] flex flex-col">
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-gray-300" />
            </div>

            <div className="flex items-center justify-between px-5 pt-2 pb-3 shrink-0">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Explore Categories</h3>
                <p className="text-[11px] text-gray-400 font-medium mt-0.5">Pick a category to browse</p>
              </div>
              <button
                type="button"
                onClick={() => setExploreSheetOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-slate-500 active:scale-95 transition-transform shrink-0"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 pb-2">
              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                {EXPLORE_CATEGORIES.map((category) => (
                  <CategoryCard key={category.key} {...category} onSelect={goToCategory} />
                ))}
              </div>
            </div>

            <div className="h-4 shrink-0" />
          </div>
        </div>
      )}

      {sheetOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setSheetOpen(false)}
          />

          <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-[0_-8px_40px_rgba(15,23,42,0.25)] pb-[max(1rem,env(safe-area-inset-bottom))] animate-[slideUp_0.25s_ease-out] max-h-[85vh] flex flex-col">
            <div className="flex justify-center pt-3 pb-1 shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-gray-300" />
            </div>

            <div className="flex items-center justify-between px-5 pt-2 pb-3 shrink-0">
              <h3 className="text-lg font-bold text-slate-900">
                {user?.verified ? 'My Account' : 'Welcome'}
              </h3>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-slate-500 active:scale-95 transition-transform"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 pb-2">
              <div className="grid grid-cols-2 gap-3 mb-5">
                {authOptions.map(({ key, label, icon: Icon, onClick, danger }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={onClick}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-gray-50/70 py-5 px-3 active:scale-[0.97] transition-all"
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm bg-gradient-to-r ${danger
                        ? 'from-primary-red to-primary-red-end'
                        : 'from-primary-blue to-primary-blue-end'
                        }`}
                    >
                      <Icon className="text-white text-base" />
                    </div>
                    <span
                      className={`text-xs font-bold text-center leading-tight ${danger ? 'text-primary-red' : 'text-slate-700'
                        }`}
                    >
                      {label}
                    </span>
                  </button>
                ))}
              </div>

              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">
                Explore More
              </p>

              <div className="grid grid-cols-2 gap-3">
                {linkOptions.map(({ key, label, icon: Icon, onClick }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={onClick}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-gray-50/70 py-5 px-3 active:scale-[0.97] transition-all"
                  >

                    <div className="w-11 h-11 rounded-full flex items-center justify-center shadow-sm bg-gradient-to-r from-primary-blue to-primary-blue-end">
                      <Icon className="text-white text-base" />
                    </div>

                    <span className="text-xs font-bold text-center leading-tight text-slate-700">
                      {label}
                    </span>

                  </button>
                ))}
              </div>
            </div>

            <div className="h-3 shrink-0" />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </>
  )
}