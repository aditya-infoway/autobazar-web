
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
    image: '/img/vehicles/autobajarcarr.webp'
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
    image: '/img/vehicles/autobajartractor.webp'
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
      'Hero': ['Xtreme 125R', 'Splendor Plus', 'Passion Pro', 'Xpulse 200'],
      'Honda': ['Shine', 'Activa 6G', 'CB350', 'Unicorn'],
      'Bajaj': ['Pulsar', 'Platina', 'Avenger', 'Dominar'],
      'TVS': ['Jupiter', 'Apache', 'Radeon', 'NTorq'],
      'Yamaha': ['R15', 'FZ', 'MT-15', 'Fascino'],
      'Royal Enfield': ['Classic 350', 'Hunter 350', 'Bullet', 'Meteor'],
      'Suzuki': ['Access 125', 'Gixxer', 'Burgman', 'V-Strom'],
      'KTM': ['RC 200', 'Duke 200', 'RC 390', 'Duke 390']
    },
    budgets: ['Under ₹50K', '₹50K - ₹1 Lakh', '₹1-2 Lakh', '₹2-3 Lakh', 'Above ₹3 Lakh']
  },
  Car: {
    brands: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG'],
    models: {
      'Maruti': ['Swift', 'Baleno', 'Dzire', 'Ertiga', 'Brezza'],
      'Hyundai': ['Creta', 'Venue', 'i20', 'Verna', 'Alcazar'],
      'Tata': ['Nexon', 'Harrier', 'Safari', 'Punch', 'Altroz'],
      'Mahindra': ['Scorpio', 'XUV700', 'Thar', 'Bolero', 'XUV300'],
      'Toyota': ['Innova', 'Fortuner', 'Glanza', 'Urban Cruiser'],
      'Honda': ['City', 'Amaze', 'WR-V', 'Elevate'],
      'Kia': ['Seltos', 'Sonet', 'Carens', 'EV6'],
      'MG': ['Hector', 'Astor', 'Gloster', 'Comet']
    },
    budgets: ['Under ₹5 Lakh', '₹5-10 Lakh', '₹10-15 Lakh', '₹15-25 Lakh', 'Above ₹25 Lakh']
  },
  Tractor: {
    brands: ['Mahindra', 'John Deere', 'Sonalika', 'Escorts', 'New Holland', 'Farmtrac'],
    models: {
      'Mahindra': ['575 DI', '475 DI', '265 DI', 'Arjun Novo'],
      'John Deere': ['5105', '5310', '5405', '5055'],
      'Sonalika': ['DI 60', 'DI 55', 'DI 35', 'DI 42'],
      'Escorts': ['Farmtrac 60', 'Farmtrac 45', 'Powertrac 445'],
      'New Holland': ['3630 TX', '3630', '3037 TX'],
      'Farmtrac': ['60', '45', '25']
    },
    budgets: ['Under ₹5 Lakh', '₹5-8 Lakh', '₹8-12 Lakh', '₹12-18 Lakh', 'Above ₹18 Lakh']
  },
  EV: {
    brands: ['Hero Electric', 'Ather', 'Ola Electric', 'TVS iQube', 'Bajaj Chetak', 'Tata Nexon EV'],
    models: {
      'Hero Electric': ['Optima', 'Photon', 'NYX', 'Flash'],
      'Ather': ['450X', '450S', '450 Apex'],
      'Ola Electric': ['S1 Pro', 'S1', 'S1 Air'],
      'TVS iQube': ['ST', 'S'],
      'Bajaj Chetak': ['Premium', 'Urbane'],
      'Tata Nexon EV': ['Max', 'Prime', 'XZ+']
    },
    budgets: ['Under ₹1 Lakh', '₹1-2 Lakh', '₹2-4 Lakh', '₹4-8 Lakh', 'Above ₹8 Lakh']
  }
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

  // Auto slide
  useEffect(() => {
    if (paused) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [paused])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.vehicle-search-form')) {
        setShowBrandDropdown(false)
        setShowBudgetDropdown(false)
        setShowModelDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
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
        budget: selectedBudget
      })

      if (selectedModel) {
        params.append('model', selectedModel)
      }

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
    'flex h-11 w-full items-center justify-between rounded-lg border bg-white px-3 text-left transition'

  // Search card
  const formPanel = (
    <div className="w-full rounded-2xl bg-white p-4 text-slate-950 shadow-xl shadow-black/20 sm:p-6">

      <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">
        Find your right vehicle
      </h3>

      <form className="vehicle-search-form mt-4" onSubmit={handleSubmit}>

        {/* Vehicle tabs */}
        <div
          className="mb-4 flex border-b border-gray-200"
          role="radiogroup"
          aria-label="Vehicle type"
        >
          {['Bike', 'Car', 'Tractor', 'EV'].map((type) => (
            <label
              key={type}
              className={`min-w-0 flex-1 cursor-pointer border-b-2 pb-2.5 text-center text-xs font-bold transition-all sm:text-sm md:text-[16px] ${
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

        {/* Filter type */}
        <div className="mb-4 flex gap-4 text-xs font-semibold text-[#5f6368]">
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

        <div className="space-y-3">

          {/* Brand */}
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
              <span className="flex items-center gap-2 truncate text-sm text-[#24272c]">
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
                    className={`w-full px-4 py-2 text-left text-sm transition hover:bg-gray-50 ${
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

          {/* Model */}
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
              <span className="flex items-center gap-2 truncate text-sm text-[#24272c]">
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
                    className={`w-full px-4 py-2 text-left text-sm transition hover:bg-gray-50 ${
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

          {/* Budget */}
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
              <span className="flex items-center gap-2 truncate text-sm text-[#24272c]">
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
                    className={`w-full px-4 py-2 text-left text-sm transition hover:bg-gray-50 ${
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

          {/* Search button */}
          <button
            type="submit"
            className="mt-1 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#003399] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#002a80] active:scale-[0.99]"
          >
            <FaSearch className="text-sm" aria-hidden="true" />
            <span>Search</span>
          </button>

        </div>
      </form>

      <div className="mt-3 text-right">
        <span className="cursor-pointer text-xs font-medium text-[#5f6368] transition hover:text-primary-blue">
          Advanced Search →
        </span>
      </div>
    </div>
  )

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
            // className={`absolute inset-0 h-full w-full object-contain object-right transition-opacity duration-700 ${
            //   currentSlide === index ? 'opacity-100' : 'opacity-0'
            // }`}
            className={`absolute inset-0 h-full w-full object-contain object-right transition-opacity duration-700 ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}

        {/* Fade only on the left side behind the search card */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#060f1e_0%,rgba(6,15,30,0.85)_18%,rgba(6,15,30,0.35)_38%,transparent_60%)]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-3 py-8 sm:px-4 sm:py-10 lg:min-h-[35rem] lg:py-12">

        <div className="w-full max-w-xl lg:max-w-[29rem]">

          {/* SLIDE TEXT */}
          <div className="grid w-full">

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
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-100 sm:mb-4">
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-6 shrink-0 bg-primary-red"
                  />

                  {slide.subtitle}
                </p>

                <h2 className="text-[clamp(1.75rem,7vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[clamp(2rem,3.2vw,2.75rem)]">
                  {slide.title}
                </h2>
              </div>
            ))}

          </div>

          {/* MOBILE IMAGE */}
          <div
            aria-hidden="true"
            className="relative mx-auto mt-5 aspect-[16/9] w-full overflow-hidden lg:hidden"
          >
            {slides.map((slide, index) => (
              <SafeImage
                key={slide.id}
                src={slide.image}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-700 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>

          {/* SEARCH CARD */}
          <div className="relative mt-5 w-full lg:mt-6">
            {formPanel}
          </div>

        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-3 pb-4 pt-3 sm:px-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-4 lg:pt-0">
        <div className="mx-auto flex max-w-xl items-center justify-end lg:max-w-none">

          <div
            className="flex items-center"
            role="group"
            aria-label="Banner slides"
          >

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
                className="grid h-11 w-6 place-items-center rounded-md sm:w-8"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'w-5 bg-white'
                      : 'w-2 bg-white/55'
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
