import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'

const YourChoice = () => {
  const [selectedType, setSelectedType] = useState('Car')
  const [showBrandDropdown, setShowBrandDropdown] = useState(false)
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false)

  const vehicleTypes = ['Bike', 'Car', 'Tractor', 'EV']
  const brands = ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda']
  const budgets = ['Under ₹5 Lakh', '₹5-10 Lakh', '₹10-15 Lakh', '₹15-25 Lakh', 'Above ₹25 Lakh']

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
      <h2 className="text-h2-lg text-primary-blue mb-6">Your choice</h2>
      
      {/* Vehicle Type Selection */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-3">
          {vehicleTypes.map((type) => (
            <label
              key={type}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="radio"
                name="vehicleType"
                value={type}
                checked={selectedType === type}
                onChange={(e) => setSelectedType(e.target.value)}
                className="sr-only"
              />
              <span
                className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                  selectedType === type
                    ? 'bg-primary-blue text-white border-primary-blue'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-primary-blue'
                }`}
              >
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Select Brand Dropdown */}
      <div className="mb-4 relative">
        <button
          onClick={() => {
            setShowBrandDropdown(!showBrandDropdown)
            setShowBudgetDropdown(false)
          }}
          className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-300 rounded-lg flex items-center justify-between hover:border-primary-blue transition-colors"
        >
          <span className="text-body-lg">Select Brand</span>
          <FaChevronDown className={`transition-transform duration-300 ${showBrandDropdown ? 'rotate-180' : ''}`} />
        </button>
        {showBrandDropdown && (
          <div className="absolute top-5 left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
            {brands.map((brand) => (
              <button
                key={brand}
                className="w-full px-4 py-2 text-left hover:bg-primary-blue hover:text-white transition-colors"
                onClick={() => {
                  setShowBrandDropdown(false)
                }}
              >
                {brand}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Select Budget Dropdown */}
      <div className="relative">
        <button
          onClick={() => {
            setShowBudgetDropdown(!showBudgetDropdown)
            setShowBrandDropdown(false)
          }}
          className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-300 rounded-lg flex items-center justify-between hover:border-primary-blue transition-colors"
        >
          <span className="text-body-lg">Select Budget</span>
          <FaChevronDown className={`transition-transform duration-300 ${showBudgetDropdown ? 'rotate-180' : ''}`} />
        </button>
        {showBudgetDropdown && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
            {budgets.map((budget) => (
              <button
                key={budget}
                className="w-full px-4 py-2 text-left hover:bg-primary-blue hover:text-white transition-colors"
                onClick={() => {
                  setShowBudgetDropdown(false)
                }}
              >
                {budget}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default YourChoice

