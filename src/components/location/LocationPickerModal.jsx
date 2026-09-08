import { useState, useEffect } from 'react'
import { FaTimes, FaSearch, FaCrosshairs, FaLandmark } from 'react-icons/fa'

const POPULAR_CITIES = [
  { name: 'Ahemdabad' },
  { name: 'Delhi' },
  { name: 'Gurugram' },
  { name: 'Jaipur' },
  { name: 'Kolkata' },
  { name: 'Noida' },
]

const OTHER_CITIES = [
  'Aligarh',
  'Bareilly',
  'Bhiwadi',
  'Bhopal',
  'Chandigarh',
  'Gorakhpur',
  'Guwahati',
  'Indore',
  'Jammu',
  'Kanpur',
  'Karnal',
  'Kurukshetra',
  'Lucknow',
  'Meerut',
  'Nagpur',
  'Panipat',
  'Patna',
  'Pune',
  'Ranchi',
  'Surat',
].sort()

const LocationPickerModal = ({ isOpen, onClose, currentCity, onSelect }) => {
  const [query, setQuery] = useState('')
  const [locating, setLocating] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  // Mount immediately when opened, then flip `visible` on the next frame
  // so the enter transition (opacity/translate) actually animates.
  useEffect(() => {
    let raf
    let closeTimeout
    if (isOpen) {
      setMounted(true)
      raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
    } else {
      setVisible(false)
      closeTimeout = setTimeout(() => setMounted(false), 300)
    }
    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (closeTimeout) clearTimeout(closeTimeout)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      setLocating(false)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!mounted) return null

  const q = query.trim().toLowerCase()
  const filteredPopular = POPULAR_CITIES.filter((c) =>
    c.name.toLowerCase().includes(q)
  )
  const filteredOthers = OTHER_CITIES.filter((name) =>
    name.toLowerCase().includes(q)
  )

  const handleSelect = (cityName) => {
    onSelect?.(cityName)
    onClose?.()
  }

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      handleSelect('Current Location')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocating(false)
        handleSelect('Current Location')
      },
      () => {
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end lg:items-center justify-center">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Panel: bottom sheet on mobile, wider centered modal on desktop */}
      <div
        className={`relative w-full lg:w-auto lg:max-w-2xl bg-white rounded-t-3xl lg:rounded-2xl shadow-2xl max-h-[85vh] lg:max-h-[78vh] flex flex-col transform transition-all duration-300 ease-out ${
          visible
            ? 'translate-y-0 lg:scale-100 opacity-100'
            : 'translate-y-full lg:translate-y-4 lg:scale-95 opacity-0'
        }`}
      >
        {/* Mobile drag handle */}
        <div className="lg:hidden flex justify-center pt-3 pb-1 shrink-0">
          <span className="w-10 h-1.5 rounded-full bg-gray-200" />
        </div>

        {/* Header (fixed, doesn't scroll) */}
        <div className="flex items-center justify-between px-5 lg:px-7 pt-2 lg:pt-5 pb-4 shrink-0">
          <h3 className="text-lg font-bold text-gray-900">Select Your City</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors p-1.5 rounded-full hover:bg-gray-100"
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="px-5 lg:px-7 pb-6 overflow-y-auto">
          {/* Use current location */}
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-primary-blue to-primary-blue-end shadow-md shadow-primary-blue/20 hover:shadow-lg active:scale-[0.98] transition-all duration-200 disabled:opacity-70"
          >
            <FaCrosshairs className={locating ? 'animate-spin' : ''} />
            {locating ? 'Detecting location...' : 'Use My Current Location'}
          </button>

          {/* OR divider */}
          <div className="flex items-center gap-3 my-5">
            <span className="flex-1 h-px bg-gray-100" />
            <span className="text-[11px] font-semibold text-gray-400 tracking-wide">
              OR
            </span>
            <span className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Your City"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm font-medium text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue/30 focus:border-primary-blue/40 transition-all"
            />
          </div>

          {/* Popular city grid */}
          {filteredPopular.length > 0 && (
            <div className="rounded-2xl border border-gray-100 p-4 lg:p-5">
              <div className="grid grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-2 lg:gap-x-3">
                {filteredPopular.map((city) => {
                  const isActive = currentCity === city.name
                  return (
                    <button
                      key={city.name}
                      type="button"
                      onClick={() => handleSelect(city.name)}
                      className="group flex flex-col items-center gap-2"
                    >
                      <span
                        className={`flex items-center justify-center w-14 h-14 rounded-xl border transition-all duration-200 ${
                          isActive
                            ? 'border-primary-blue bg-blue-50 text-primary-blue'
                            : 'border-gray-100 bg-gray-50 text-gray-500 group-hover:border-primary-blue/40 group-hover:text-primary-blue group-hover:bg-blue-50/60'
                        }`}
                      >
                        <FaLandmark className="text-xl" />
                      </span>
                      <span
                        className={`text-xs font-semibold text-center ${
                          isActive ? 'text-primary-blue' : 'text-gray-700'
                        }`}
                      >
                        {city.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Other cities list */}
          {filteredOthers.length > 0 && (
            <div className="mt-6">
              <p className="text-center text-sm font-bold text-gray-800 mb-3">
                Other Cities
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8">
                {filteredOthers.map((name) => {
                  const isActive = currentCity === name
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => handleSelect(name)}
                      className={`text-left py-2.5 border-b border-gray-100 text-sm font-medium truncate transition-colors duration-150 ${
                        isActive
                          ? 'text-primary-blue font-semibold'
                          : 'text-gray-700 hover:text-primary-blue'
                      }`}
                    >
                      {name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {filteredPopular.length === 0 && filteredOthers.length === 0 && (
            <p className="text-center text-sm text-gray-400 py-6">
              No cities found
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default LocationPickerModal