import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaChevronDown,
  FaSearch,
  FaTag,
  FaCarSide,
  FaWallet,
  FaPause,
  FaPlay,
} from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'

const slides = [
  {
    id: 1,
    title: 'MAKE WAY FOR THE UNMISTAKABLE',
    subtitle: 'ALL-NEW NISSAN TEKTON • WORLD PREMIERE',
    label: 'Nissan Tekton',
    image: '/img/vehicles/autobajarcarr.webp',
  },
  {
    id: 2,
    title: 'PREMIUM SELECTION EXCLUSIVE',
    subtitle: 'Explore Top Brands & Unmatched Offers',
    label: 'Mahindra',
    image: '/img/vehicles/autobajarevv.webp',
  },
  {
    id: 3,
    title: 'THE ULTIMATE DRIVING EXPERIENCE',
    subtitle: 'Exclusive Deals & Festive Discounts Live',
    label: 'Offers',
    image: '/img/vehicles/autobajartractor.webp',
  },
  {
    id: 4,
    title: 'THE ELECTRIC REVOLUTION IS HERE',
    subtitle: 'Shaping the Future of Indian Mobility',
    label: 'EV Collection',
    image: '/img/vehicles/autobajarbike.webp',
  },
]

const vehicleData = {
  Bike: {
    brands: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield', 'Suzuki', 'KTM'],
    models: {
      Hero: ['Xtreme 125R', 'Splendor Plus', 'Passion Pro', 'Xpulse 200'],
      Honda: ['Shine', 'Activa 6G', 'CB350', 'Unicorn'],
      Bajaj: ['Pulsar', 'Platina', 'Avenger', 'Dominar'],
      TVS: ['Jupiter', 'Apache', 'Radeon', 'NTorq'],
      Yamaha: ['R15', 'FZ', 'MT-15', 'Fascino'],
      'Royal Enfield': ['Classic 350', 'Hunter 350', 'Bullet', 'Meteor'],
      Suzuki: ['Access 125', 'Gixxer', 'Burgman', 'V-Strom'],
      KTM: ['RC 200', 'Duke 200', 'RC 390', 'Duke 390'],
    },
    budgets: ['Under ₹50K', '₹50K - ₹1 Lakh', '₹1-2 Lakh', '₹2-3 Lakh', 'Above ₹3 Lakh'],
  },
  Car: {
    brands: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG'],
    models: {
      Maruti: ['Swift', 'Baleno', 'Dzire', 'Ertiga', 'Brezza'],
      Hyundai: ['Creta', 'Venue', 'i20', 'Verna', 'Alcazar'],
      Tata: ['Nexon', 'Harrier', 'Safari', 'Punch', 'Altroz'],
      Mahindra: ['Scorpio', 'XUV700', 'Thar', 'Bolero', 'XUV300'],
      Toyota: ['Innova', 'Fortuner', 'Glanza', 'Urban Cruiser'],
      Honda: ['City', 'Amaze', 'WR-V', 'Elevate'],
      Kia: ['Seltos', 'Sonet', 'Carens', 'EV6'],
      MG: ['Hector', 'Astor', 'Gloster', 'Comet'],
    },
    budgets: ['Under ₹5 Lakh', '₹5-10 Lakh', '₹10-15 Lakh', '₹15-25 Lakh', 'Above ₹25 Lakh'],
  },
  Tractor: {
    brands: ['Mahindra', 'John Deere', 'Sonalika', 'Escorts', 'New Holland', 'Farmtrac'],
    models: {
      Mahindra: ['575 DI', '475 DI', '265 DI', 'Arjun Novo'],
      'John Deere': ['5105', '5310', '5405', '5055'],
      Sonalika: ['DI 60', 'DI 55', 'DI 35', 'DI 42'],
      Escorts: ['Farmtrac 60', 'Farmtrac 45', 'Powertrac 445'],
      'New Holland': ['3630 TX', '3630', '3037 TX'],
      Farmtrac: ['60', '45', '25'],
    },
    budgets: ['Under ₹5 Lakh', '₹5-8 Lakh', '₹8-12 Lakh', '₹12-18 Lakh', 'Above ₹18 Lakh'],
  },
  EV: {
    brands: ['Hero Electric', 'Ather', 'Ola Electric', 'TVS iQube', 'Bajaj Chetak', 'Tata Nexon EV'],
    models: {
      'Hero Electric': ['Optima', 'Photon', 'NYX', 'Flash'],
      Ather: ['450X', '450S', '450 Apex'],
      'Ola Electric': ['S1 Pro', 'S1', 'S1 Air'],
      'TVS iQube': ['ST', 'S'],
      'Bajaj Chetak': ['Premium', 'Urbane'],
      'Tata Nexon EV': ['Max', 'Prime', 'XZ+'],
    },
    budgets: ['Under ₹1 Lakh', '₹1-2 Lakh', '₹2-4 Lakh', '₹4-8 Lakh', 'Above ₹8 Lakh'],
  },
}

const HeroSlider = () => {
  const navigate = useNavigate()
  const { selectedCategory, setSelectedCategory } = useCategory()

  const [currentSlide, setCurrentSlide] = useState(0)
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const [selectedType, setSelectedType] = useState(selectedCategory)
  const [showBrandDropdown, setShowBrandDropdown] = useState(false)
  const [showModelDropdown, setShowModelDropdown] = useState(false)
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [selectedBudget, setSelectedBudget] = useState('')

  useEffect(() => {
    setSelectedType(selectedCategory)
  }, [selectedCategory])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.vehicle-search-form')) {
        setShowBrandDropdown(false)
        setShowBudgetDropdown(false)
        setShowModelDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleBrandSelect = (brand) => {
    setSelectedBrand(brand)
    setShowBrandDropdown(false)
    setSelectedModel('')
  }

  const handleModelSelect = (model) => {
    setSelectedModel(model)
    setShowModelDropdown(false)
  }

  const handleBudgetSelect = (budget) => {
    setSelectedBudget(budget)
    setShowBudgetDropdown(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedType && selectedBrand && selectedBudget) {
      const params = new URLSearchParams({
        type: selectedType,
        brand: selectedBrand,
        budget: selectedBudget,
      })
      if (selectedModel) params.append('model', selectedModel)
      navigate(`/vehicles?${params.toString()}`)
    } else {
      alert('Please fill all required fields (Vehicle Type, Brand, and Budget)')
    }
  }

  const currentData = vehicleData[selectedType] || vehicleData.Car
  const availableModels =
    selectedBrand && currentData.models[selectedBrand]
      ? currentData.models[selectedBrand]
      : []

  const dropdownList =
    'absolute left-0 right-0 top-full z-50 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-xl'

  const fieldButton =
    'flex h-10 w-full items-center justify-between rounded-lg border bg-white px-3 text-left transition sm:h-11'

  const formPanel = (
    <div className="w-full rounded-xl bg-white p-3.5 text-slate-950 shadow-lg sm:rounded-2xl sm:p-6">
      <h3 className="text-sm font-extrabold tracking-tight sm:text-xl">
        Find your right vehicle
      </h3>

      <form className="vehicle-search-form mt-3 sm:mt-4" onSubmit={handleSubmit}>
        <div
          className="mb-3 flex border-b border-gray-200 sm:mb-4"
          role="radiogroup"
          aria-label="Vehicle type"
        >
          {['Bike', 'Car', 'Tractor', 'EV'].map((type) => (
            <label
              key={type}
              className={`min-w-0 flex-1 cursor-pointer border-b-2 pb-2 text-center text-xs font-bold transition-all sm:pb-2.5 sm:text-sm md:text-[16px] ${
                selectedType === type
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-[#5f6368] hover:text-[#24272c]'
              }`}
            >
              <input
                type="radio"
                name="vehicleType"
                value={type}
                checked={selectedType === type}
                onChange={(e) => {
                  const newType = e.target.value
                  setSelectedType(newType)
                  setSelectedCategory(newType)
                  setSelectedBrand('')
                  setSelectedModel('')
                  setSelectedBudget('')
                }}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>

        <div className="mb-3 flex gap-4 text-[11px] font-semibold text-[#5f6368] sm:mb-4 sm:text-xs">
          <label className="flex cursor-pointer items-center gap-1.5 text-primary-blue">
            <input
              type="radio"
              defaultChecked
              className="accent-primary-blue"
              name="filterStyle"
            />
            By Budget
          </label>

          <label className="flex cursor-not-allowed items-center gap-1.5 opacity-60">
            <input
              type="radio"
              disabled
              className="accent-primary-blue"
              name="filterStyle"
            />
            By Brand
          </label>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowBrandDropdown(!showBrandDropdown)
                setShowModelDropdown(false)
                setShowBudgetDropdown(false)
              }}
              className={`${fieldButton} border-gray-300 hover:border-gray-400`}
            >
              <span className="flex items-center gap-2 truncate text-xs text-[#24272c] sm:text-sm">
                <FaTag className="shrink-0 text-xs text-gray-400" />
                <span className={selectedBrand ? 'font-medium text-gray-900' : 'text-gray-400'}>
                  {selectedBrand || 'Select Brand'}
                </span>
              </span>
              <FaChevronDown className="shrink-0 text-xs text-gray-400" />
            </button>

            {showBrandDropdown && (
              <div className={dropdownList}>
                {currentData.brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleBrandSelect(brand)
                    }}
                    className={`w-full px-4 py-2 text-left text-xs transition hover:bg-gray-50 sm:text-sm ${
                      selectedBrand === brand
                        ? 'bg-gray-50 font-bold text-primary-blue'
                        : 'text-gray-700'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (selectedBrand) {
                  setShowModelDropdown(!showModelDropdown)
                  setShowBrandDropdown(false)
                  setShowBudgetDropdown(false)
                }
              }}
              disabled={!selectedBrand}
              className={`${fieldButton} ${
                selectedBrand
                  ? 'border-gray-300 hover:border-gray-400'
                  : 'cursor-not-allowed border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              <span className="flex items-center gap-2 truncate text-xs text-[#24272c] sm:text-sm">
                <FaCarSide className="shrink-0 text-xs text-gray-400" />
                <span className={selectedModel ? 'font-medium text-gray-900' : 'text-gray-400'}>
                  {selectedModel || 'Select Model (Optional)'}
                </span>
              </span>
              <FaChevronDown className="shrink-0 text-xs text-gray-400" />
            </button>

            {showModelDropdown && availableModels.length > 0 && (
              <div className={dropdownList}>
                {availableModels.map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleModelSelect(model)
                    }}
                    className={`w-full px-4 py-2 text-left text-xs transition hover:bg-gray-50 sm:text-sm ${
                      selectedModel === model
                        ? 'bg-gray-50 font-bold text-primary-blue'
                        : 'text-gray-700'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowBudgetDropdown(!showBudgetDropdown)
                setShowBrandDropdown(false)
                setShowModelDropdown(false)
              }}
              className={`${fieldButton} border-gray-300 hover:border-gray-400`}
            >
              <span className="flex items-center gap-2 truncate text-xs text-[#24272c] sm:text-sm">
                <FaWallet className="shrink-0 text-xs text-gray-400" />
                <span className={selectedBudget ? 'font-medium text-gray-900' : 'text-gray-400'}>
                  {selectedBudget || 'Select Budget'}
                </span>
              </span>
              <FaChevronDown className="shrink-0 text-xs text-gray-400" />
            </button>

            {showBudgetDropdown && (
              <div className={dropdownList}>
                {currentData.budgets.map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleBudgetSelect(budget)
                    }}
                    className={`w-full px-4 py-2 text-left text-xs transition hover:bg-gray-50 sm:text-sm ${
                      selectedBudget === budget
                        ? 'bg-gray-50 font-bold text-primary-blue'
                        : 'text-gray-700'
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="mt-1 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#003399] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#002a80] active:scale-[0.99] sm:min-h-11 sm:py-2.5 sm:text-sm"
          >
            <FaSearch className="text-xs sm:text-sm" aria-hidden="true" />
            <span>Search</span>
          </button>
        </div>
      </form>

      <div className="mt-2.5 text-right sm:mt-3">
        <span className="cursor-pointer text-[11px] font-medium text-[#5f6368] transition hover:text-primary-blue sm:text-xs">
          Advanced Search →
        </span>
      </div>
    </div>
  )

  const activeSlide = slides[currentSlide]

 return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#060f1e] text-white"
    >
      {/* DESKTOP IMAGE - FULL WIDTH ON RIGHT */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[72%] lg:block"
      >
        {slides.map((slide, index) => (
          <SafeImage
            key={slide.id}
            src={slide.image}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-contain object-right transition-opacity duration-700 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#060f1e_0%,rgba(6,15,30,0.85)_18%,rgba(6,15,30,0.35)_38%,transparent_60%)]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-3 py-3 sm:px-4 sm:py-5 lg:min-h-[30rem] lg:py-8">
        <div className="w-full lg:max-w-[29rem]">

          {/* DESKTOP SLIDE TEXT */}
          <div className="hidden w-full lg:grid">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                aria-hidden={index !== currentSlide}
                className={`[grid-area:1/1] transition-opacity duration-700 ${
                  index === currentSlide
                    ? 'opacity-100'
                    : 'pointer-events-none opacity-0'
                }`}
              >
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
                  {slide.subtitle}
                </p>

                <h2 className="text-[clamp(2rem,3.2vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
                  {slide.title}
                </h2>
              </div>
            ))}
          </div>

          {/* MOBILE: IMAGE WITH SMALL CONTENT AT BOTTOM + DOTS BELOW CONTENT */}
          <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-[#0b172d] lg:hidden">
            <SafeImage
              src={activeSlide.image}
              alt={activeSlide.label}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060f1e]/85 via-[#060f1e]/20 to-transparent" />

            <div className="relative z-10 flex h-full flex-col items-center justify-end px-3 pb-2.5 text-center">
              <h2 className="text-xs font-bold leading-snug text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.9)]">
                {activeSlide.title}
              </h2>
              <p className="mt-0.5 text-[8px] font-medium text-white/95 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
                {activeSlide.subtitle}
              </p>

              {/* Only dots below content */}
              <div
                className="mt-2 flex items-center justify-center gap-1.5"
                role="group"
                aria-label="Banner slides"
              >
                {slides.map((slide, index) => {
                  const active = currentSlide === index
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setCurrentSlide(index)
                        setPaused(true)
                      }}
                      aria-label={`Show ${slide.label} banner`}
                      aria-pressed={active}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? 'w-3.5 bg-white' : 'w-1.5 bg-white/55'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>

          {/* SEARCH CARD */}
          <div className="relative mt-2.5 w-full sm:mt-3 lg:mt-4">
            {formPanel}
          </div>
        </div>
      </div>

      {/* DESKTOP SLIDER CONTROLS */}
      <div className="relative z-20 mx-auto hidden w-full max-w-7xl px-4 pb-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
        <div className="flex items-center justify-end">
          <div className="flex items-center" role="group" aria-label="Banner slides">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setCurrentSlide(index)
                  setPaused(true)
                }}
                aria-label={`Show ${slide.label} banner`}
                aria-pressed={currentSlide === index}
                className="grid h-11 w-8 place-items-center rounded-md"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'w-5 bg-white' : 'w-2 bg-white/55'
                  }`}
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-[#060f1e]/70 text-white transition hover:bg-primary-blue"
            >
              {paused ? (
                <FaPlay aria-hidden="true" className="text-[11px]" />
              ) : (
                <FaPause aria-hidden="true" className="text-[11px]" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider