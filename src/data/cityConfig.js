/** City-based on-road / logistics multipliers (mock, for UX demo). */
export const CITIES = [
  { id: 'Ahmedabad', label: 'Ahmedabad, GJ', multiplier: 1.0 },
  { id: 'Mumbai', label: 'Mumbai, MH', multiplier: 1.045 },
  { id: 'Delhi', label: 'Delhi NCR', multiplier: 1.02 },
  { id: 'Bangalore', label: 'Bengaluru, KA', multiplier: 1.035 },
  { id: 'Hyderabad', label: 'Hyderabad, TS', multiplier: 1.025 },
  { id: 'Chennai', label: 'Chennai, TN', multiplier: 1.018 },
  { id: 'Pune', label: 'Pune, MH', multiplier: 1.03 },
  { id: 'Kolkata', label: 'Kolkata, WB', multiplier: 1.012 },
]

export const DEFAULT_CITY_ID = 'Ahmedabad'

export function getCityById(id) {
  return CITIES.find((c) => c.id === id) || CITIES[0]
}

/** Adjust "₹a - b Lakh" style strings; falls back to original if no match. */
export function adjustPriceDisplayForCity(priceStr, multiplier) {
  if (!priceStr || multiplier === 1) return priceStr
  const lakh = priceStr.match(
    /₹\s*([\d,.]+)\s*-\s*([\d,.]+)\s*Lakh/i
  )
  if (lakh) {
    const a = parseFloat(lakh[1].replace(/,/g, '')) * multiplier
    const b = parseFloat(lakh[2].replace(/,/g, '')) * multiplier
    return `₹${a.toFixed(2)} - ${b.toFixed(2)} Lakh`
  }
  const single = priceStr.match(/₹\s*([\d,.]+)\s*Lakh/i)
  if (single) {
    const v = parseFloat(single[1].replace(/,/g, '')) * multiplier
    return `₹${v.toFixed(2)} Lakh`
  }
  return priceStr
}

/** Mock: some models not immediately available in a city */
const UNAVAILABLE = {
  'Nissan Magnite': ['Mumbai'],
  'Mahindra Bolero': ['Bangalore'],
}

export function isVehicleAvailableInCity(vehicleName, cityId) {
  const blocked = UNAVAILABLE[vehicleName]
  if (!blocked) return true
  return !blocked.includes(cityId)
}
