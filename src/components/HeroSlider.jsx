import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaChevronDown,
  FaSearch,
  FaTag,
  FaCarSide,
  FaWallet,
} from 'react-icons/fa'
import SafeImage from './ui/SafeImage'
import { useCategory } from '../context/CategoryContext'

const HeroSlider = () => {
  const navigate = useNavigate()
  const { selectedCategory, setSelectedCategory } = useCategory()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedType, setSelectedType] = useState(selectedCategory)
  const [showBrandDropdown, setShowBrandDropdown] = useState(false)
  const [showModelDropdown, setShowModelDropdown] = useState(false)
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [selectedBudget, setSelectedBudget] = useState('')

  const slides = [
    {
      id: 1,
      title: 'MAKE WAY FOR THE UNMISTAKABLE',
      subtitle: 'ALL-NEW NISSAN TEKTON • WORLD PREMIERE',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80',
    },
    {
      id: 2,
      title: 'PREMIUM SELECTION EXCLUSIVE',
      subtitle: 'Explore Top Brands & Unmatched Offers',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 3,
      title: 'THE ULTIMATE DRIVING EXPERIENCE',
      subtitle: 'Exclusive Deals & Festive Discounts Live',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 4,
      title: 'THE ELECTRIC REVOLUTION IS HERE',
      subtitle: 'Shaping the Future of Indian Mobility',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=85',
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

  useEffect(() => {
    setSelectedType(selectedCategory)
  }, [selectedCategory])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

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
  const availableModels = selectedBrand && currentData.models[selectedBrand]
    ? currentData.models[selectedBrand]
    : []

  // Shared form markup used by both mobile and desktop panels
  const FormPanel = () => (
    <>
      <div className="bg-primary-red  rounded-t-xl p-6 text-center">
        <h3 className="text-xl font-bold text-white mb-0">Find your right vehicle</h3>
      </div>
      <div className="p-6">

        <form className="vehicle-search-form" onSubmit={handleSubmit}>
          <div className="flex border-b border-gray-200 mb-4" role="radiogroup" aria-label="Vehicle type">
            {['Bike', 'Car', 'Tractor', 'EV'].map((type) => (
              <label
                key={type}
                className={`flex-1 min-w-0 text-center pb-2.5 text-xs sm:text-sm md:text-[16px] font-bold cursor-pointer transition-all border-b-2 ${selectedType === type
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

          <div className="flex gap-4 mb-4 text-xs font-semibold text-[#5f6368]">
            <label className="flex items-center gap-1.5 cursor-pointer text-primary-blue">
              <input type="radio" defaultChecked className="accent-primary-blue" name="filterStyle" /> By Budget
            </label>
            <label className="flex items-center gap-1.5 opacity-60 cursor-not-allowed">
              <input type="radio" disabled className="accent-primary-blue" name="filterStyle" /> By Brand
            </label>
          </div>

          <div className="space-y-3.5">

            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowBrandDropdown(!showBrandDropdown)
                  setShowModelDropdown(false)
                  setShowBudgetDropdown(false)
                }}
                className="w-full h-11 px-3 bg-white border border-gray-300 rounded text-left flex items-center justify-between hover:border-gray-400 transition"
              >
                <span className="flex items-center gap-2 text-sm text-[#24272c] truncate">
                  <FaTag className="text-gray-400 text-xs shrink-0" />
                  <span className={selectedBrand ? 'font-medium text-gray-900' : 'text-gray-400'}>
                    {selectedBrand || 'Select Brand'}
                  </span>
                </span>
                <FaChevronDown className="text-gray-400 text-xs shrink-0" />
              </button>

              {showBrandDropdown && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-xl z-50 max-h-48 overflow-y-auto">
                  {currentData.brands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={(e) => {    
                        e.stopPropagation()
                        handleBrandSelect(brand)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition ${selectedBrand === brand ? 'bg-gray-50 font-bold text-primary-blue' : 'text-gray-700'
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
                className={`w-full h-11 px-3 bg-white border rounded text-left flex items-center justify-between transition ${selectedBrand ? 'border-gray-300 hover:border-gray-400' : 'border-gray-100 bg-gray-50 cursor-not-allowed opacity-60'
                  }`}
              >
                <span className="flex items-center gap-2 text-sm text-[#24272c] truncate">
                  <FaCarSide className="text-gray-400 text-xs shrink-0" />
                  <span className={selectedModel ? 'font-medium text-gray-900' : 'text-gray-400'}>
                    {selectedModel || 'Select Model (Optional)'}
                  </span>
                </span>
                <FaChevronDown className="text-gray-400 text-xs shrink-0" />
              </button>

              {showModelDropdown && availableModels.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-xl z-50 max-h-48 overflow-y-auto">
                  {availableModels.map((model) => (
                    <button
                      key={model}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleModelSelect(model)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition ${selectedModel === model ? 'bg-gray-50 font-bold text-primary-blue' : 'text-gray-700'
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
                className="w-full h-11 px-3 bg-white border border-gray-300 rounded text-left flex items-center justify-between hover:border-gray-400 transition"
              >
                <span className="flex items-center gap-2 text-sm text-[#24272c] truncate">
                  <FaWallet className="text-gray-400 text-xs shrink-0" />
                  <span className={selectedBudget ? 'font-medium text-gray-900' : 'text-gray-400'}>
                    {selectedBudget || 'Select Budget'}
                  </span>
                </span>
                <FaChevronDown className="text-gray-400 text-xs shrink-0" />
              </button>

              {showBudgetDropdown && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded shadow-xl z-50 max-h-48 overflow-y-auto">
                  {currentData.budgets.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleBudgetSelect(budget)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition ${selectedBudget === budget ? 'bg-gray-50 font-bold text-primary-blue' : 'text-gray-700'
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
              className="w-full h-12 mt-2 bg-[#003399] hover:brightness-95 text-white rounded font-bold text-base transition flex items-center justify-center gap-2 shadow"
            >
              <FaSearch className="text-sm" />
              <span>Search</span>
            </button>
          </div>
        </form>

        <div className="mt-4 text-right">
          <span className="text-xs text-[#5f6368] hover:text-primary-blue cursor-pointer transition font-medium">
            Advanced Search →
          </span>
        </div>
      </div>
    </>
  )

  return (
    <div className="w-full py-0 md:py-1">

      {/* ============ MOBILE ONLY (below md) — separate banner + form blocks ============ */}
      <div className="md:hidden w-full max-w-7xl mx-auto px-3 flex flex-col gap-4">

        {/* Banner */}
        <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-md bg-[#0b0c10]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/60" />

              <div className="absolute inset-x-4 bottom-8 z-10 text-center max-w-full pointer-events-none">
                <h2 className="font-sans text-lg sm:text-xl font-extrabold tracking-wide text-white drop-shadow-md leading-snug">
                  {slide.title}
                </h2>
                <p className="mt-1.5 text-[11px] sm:text-xs font-semibold tracking-widest text-white/85 uppercase">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          ))}

          <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center gap-2 px-4">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="w-full bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
          <FormPanel />
        </div>
      </div>

      {/* ============ DESKTOP ONLY (md and up) — your original overlay layout, unchanged ============ */}
      <div className="hidden md:block w-full max-w-7xl mx-auto px-0 relative">
        <div className="relative w-full h-auto min-h-[480px] sm:min-h-[520px] md:h-[460px] bg-[#0b0c10] flex flex-col md:flex-row rounded-xl overflow-hidden">

          <div className="absolute inset-0 w-full h-full z-0 rounded-xl overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.title}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="absolute inset-0 h-full w-full object-cover object-right md:object-center opacity-30 md:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/40 to-black/95 block md:hidden" />

                <div className="absolute top-10 right-4 left-4 md:left-auto md:right-24 md:top-1/3 z-10 text-center md:text-right max-w-full md:max-w-xl pointer-events-none">
                  <h2 className="font-sans text-xl md:text-3xl font-extrabold tracking-wide text-white drop-shadow-md">
                    {slide.title}
                  </h2>
                  <p className="mt-2 text-xs md:text-sm font-semibold tracking-widest text-white/80 uppercase">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            ))}

            <div className="absolute bottom-4 right-4 left-4 md:left-auto md:right-24 z-20 hidden md:flex items-center gap-6 text-white/60 text-xs font-semibold">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`pb-1 border-b-2 transition-all duration-300 ${idx === currentSlide ? 'border-white text-white font-bold' : 'border-transparent hover:text-white/90'
                    }`}
                >
                  {slide.id === 1 ? 'Nissan Tekton' : slide.id === 2 ? 'Mahindra' : slide.id === 3 ? 'Offers' : 'EV Collection'}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-20 w-full max-w-[420px] mx-auto md:mx-0 md:ml-32 mt-24 sm:mt-28 md:mt-0 flex items-center p-3 sm:p-6 md:p-0">
            <div className="w-full bg-white rounded-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              <FormPanel />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HeroSlider
