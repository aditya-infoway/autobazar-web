import { calculateEMI } from '../utils/emi'

/**
 * CarDekho CDN (reliable hotlink) — avoids Wikimedia blocks / referrer issues.
 */
const CAR_PHOTOS = [
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Venue/12694/1763035052031/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Tiago/10655/1755865829664/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/11387/1758802554630/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-400',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-400',
]

/** Canonical list for compare, recommendations, eligibility suggestions */
export const COMPARE_CATALOG = [
  {
    key: 'car-venue',
    type: 'Car',
    slug: 'hyundai-venue',
    name: 'Hyundai Venue',
    brand: 'Hyundai',
    image: CAR_PHOTOS[0],
    priceMinLakh: 7.94,
    priceMaxLakh: 13.48,
    mileageKmpl: 18.2,
    engine: '1.2L Petrol',
    fuelType: 'Petrol',
    safetyRating: 4.5,
    seating: 5,
    features: ['6 airbags', 'ESC', 'Wireless charger', 'Sunroof (top)'],
  },
  {
    key: 'car-punch',
    type: 'Car',
    slug: 'tata-punch',
    name: 'Tata Punch',
    brand: 'Tata',
    image: CAR_PHOTOS[1],
    priceMinLakh: 6.13,
    priceMaxLakh: 10.2,
    mileageKmpl: 18.97,
    engine: '1.2L Petrol',
    fuelType: 'Petrol',
    safetyRating: 5.0,
    seating: 5,
    features: ['5-star GNCAP', 'Brake assist', 'IRA connected'],
  },
  {
    key: 'car-thar',
    type: 'Car',
    slug: 'mahindra-thar',
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    image: CAR_PHOTOS[2],
    priceMinLakh: 11.25,
    priceMaxLakh: 17.6,
    mileageKmpl: 15.2,
    engine: '2.0L Diesel',
    fuelType: 'Diesel',
    safetyRating: 4.0,
    seating: 4,
    features: ['4WD', 'ESP', 'Cruise control'],
  },
  {
    key: 'car-fronx',
    type: 'Car',
    slug: 'maruti-suzuki-fronx',
    name: 'Maruti Suzuki Fronx',
    brand: 'Maruti',
    image: CAR_PHOTOS[3],
    priceMinLakh: 7.51,
    priceMaxLakh: 13.04,
    mileageKmpl: 21.5,
    engine: '1.0L Turbo',
    fuelType: 'Petrol',
    safetyRating: 4.2,
    seating: 5,
    features: ['Head-up display', '360 cam', 'Mild hybrid'],
  },
  {
    key: 'car-nexon',
    type: 'Car',
    slug: 'tata-nexon',
    name: 'Tata Nexon',
    brand: 'Tata',
    image: CAR_PHOTOS[4],
    priceMinLakh: 8.15,
    priceMaxLakh: 15.8,
    mileageKmpl: 17.44,
    engine: '1.2L Petrol',
    fuelType: 'Petrol',
    safetyRating: 5.0,
    seating: 5,
    features: ['5-star GNCAP', 'EV option', 'ADAS (top)'],
  },
  {
    key: 'car-bolero',
    type: 'Car',
    slug: 'mahindra-bolero',
    name: 'Mahindra Bolero',
    brand: 'Mahindra',
    image: CAR_PHOTOS[5],
    priceMinLakh: 9.98,
    priceMaxLakh: 10.91,
    mileageKmpl: 16.5,
    engine: '1.5L Diesel',
    fuelType: 'Diesel',
    safetyRating: 3.8,
    seating: 7,
    features: ['7 seats', 'RWD', 'Tough build'],
  },
  {
    key: 'car-brezza',
    type: 'Car',
    slug: 'maruti-suzuki-brezza',
    name: 'Maruti Suzuki Brezza',
    brand: 'Maruti',
    image: CAR_PHOTOS[6],
    priceMinLakh: 8.34,
    priceMaxLakh: 14.14,
    mileageKmpl: 20.15,
    engine: '1.5L Petrol',
    fuelType: 'Petrol',
    safetyRating: 4.4,
    seating: 5,
    features: ['Hybrid tech', 'Sunroof', '6 airbags'],
  },
  {
    key: 'car-sonet',
    type: 'Car',
    slug: 'kia-sonet',
    name: 'Kia Sonet',
    brand: 'Kia',
    image: CAR_PHOTOS[7],
    priceMinLakh: 7.99,
    priceMaxLakh: 15.69,
    mileageKmpl: 18.4,
    engine: '1.2L Petrol',
    fuelType: 'Petrol',
    safetyRating: 4.3,
    seating: 5,
    features: ['BOSE audio', 'Ventilated seats', 'DCT'],
  },
  {
    key: 'car-exter',
    type: 'Car',
    slug: 'hyundai-exter',
    name: 'Hyundai Exter',
    brand: 'Hyundai',
    image: CAR_PHOTOS[8],
    priceMinLakh: 6.13,
    priceMaxLakh: 10.28,
    mileageKmpl: 19.2,
    engine: '1.2L Petrol',
    fuelType: 'Petrol',
    safetyRating: 4.1,
    seating: 5,
    features: ['Dashcam', '6 airbags', 'Compact SUV'],
  },
  {
    key: 'car-magnite',
    type: 'Car',
    slug: 'nissan-magnite',
    name: 'Nissan Magnite',
    brand: 'Nissan',
    image: CAR_PHOTOS[9],
    priceMinLakh: 6.0,
    priceMaxLakh: 11.27,
    mileageKmpl: 20.35,
    engine: '1.0L Petrol',
    fuelType: 'Petrol',
    safetyRating: 4.0,
    seating: 5,
    features: ['Turbo option', 'Wireless AA/ACP', 'Value'],
  },
]

export function getCatalogItemByKey(key) {
  return COMPARE_CATALOG.find((v) => v.key === key)
}

export function vehicleEmiAtMidPrice(vehicle, annualRate = 9.5, months = 60) {
  const midLakh = (vehicle.priceMinLakh + vehicle.priceMaxLakh) / 2
  const principal = midLakh * 100000 * 0.85
  return calculateEMI(principal, annualRate, months).emi
}

export function formatLakhRange(v, mult = 1) {
  const a = (v.priceMinLakh * mult).toFixed(2)
  const b = (v.priceMaxLakh * mult).toFixed(2)
  return `₹${a} - ${b} Lakh`
}

/** Score vehicles for "Best choice" in current compare set */
export function pickBestChoiceKey(vehicles, cityMultiplier = 1) {
  if (!vehicles?.length) return null
  let bestKey = null
  let best = -Infinity
  for (const v of vehicles) {
    const emi = vehicleEmiAtMidPrice(v, 9.5, 60)
    const priceMid = ((v.priceMinLakh + v.priceMaxLakh) / 2) * cityMultiplier
    const score =
      v.safetyRating * 18 +
      v.mileageKmpl * 1.2 -
      priceMid * 0.35 -
      emi / 12000
    if (score > best) {
      best = score
      bestKey = v.key
    }
  }
  return bestKey
}

/** AI-style match: budget in lakh, fuel, usage, family size */
export function matchRecommendations({
  budgetLakh,
  fuelType,
  usage,
  familySize,
}) {
  const fam = Number(familySize) || 5
  const budget = Number(budgetLakh) || 10
  const fuel = (fuelType || 'any').toLowerCase()
  const use = (usage || 'mixed').toLowerCase()

  const scored = COMPARE_CATALOG.map((v) => {
    let s = 0
    const mid = (v.priceMinLakh + v.priceMaxLakh) / 2
    if (mid <= budget * 1.05) s += 25
    else if (mid <= budget * 1.2) s += 12
    else s -= 15

    if (fuel === 'any' || v.fuelType.toLowerCase() === fuel) s += 15
    else if (fuel === 'electric' && v.fuelType === 'Electric') s += 20
    else s -= 5

    if (use === 'highway') {
      s += v.mileageKmpl * 0.4
      if (v.fuelType === 'Diesel') s += 4
    } else if (use === 'city') {
      s += v.mileageKmpl * 0.55
      if (mid < 9) s += 6
    } else {
      s += v.mileageKmpl * 0.35
    }

    if (fam >= 6 && v.seating >= 7) s += 18
    else if (fam <= 4 && v.seating <= 5) s += 6
    else if (fam >= 5 && v.seating >= 5) s += 10

    s += v.safetyRating * 3
    return { vehicle: v, score: s }
  })

  return scored.sort((a, b) => b.score - a.score).slice(0, 3)
}
