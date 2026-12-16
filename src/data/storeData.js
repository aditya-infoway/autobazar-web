import { CITIES } from './cityConfig'

/** Extended city list for showroom coverage (includes Gujarat + metro cities). */
export const STORE_CITIES = [
  ...CITIES.map((c) => c.id),
  'Surat',
  'Vadodara',
  'Rajkot',
  'Jamnagar',
  'Bhavnagar',
  'Mehsana',
  'Gandhinagar',
]

const AREAS = {
  Ahmedabad: ['SG Highway', 'Navrangpura', 'Satellite', 'Maninagar', 'Vastrapur', 'Bopal'],
  Mumbai: ['Andheri West', 'Bandra', 'Thane', 'Navi Mumbai', 'Malad', 'Powai'],
  Delhi: ['Connaught Place', 'Dwarka', 'Rohini', 'Noida', 'Gurgaon', 'Karol Bagh'],
  Bangalore: ['Whitefield', 'Indiranagar', 'Koramangala', 'Electronic City', 'Marathahalli', 'HSR Layout'],
  Hyderabad: ['Gachibowli', 'Madhapur', 'Secunderabad', 'Kukatpally', 'Hitech City', 'Banjara Hills'],
  Chennai: ['T Nagar', 'Anna Nagar', 'OMR', 'Velachery', 'Adyar', 'Porur'],
  Pune: ['Hinjewadi', 'Kothrud', 'Baner', 'Wakad', 'Viman Nagar', 'Hadapsar'],
  Kolkata: ['Salt Lake', 'Park Street', 'New Town', 'Howrah', 'Ballygunge', 'Rajarhat'],
  Surat: ['Adajan', 'Vesu', 'Varachha', 'Katargam', 'Pal', 'Udhna'],
  Vadodara: ['Alkapuri', 'Gotri', 'Manjalpur', 'Akota', 'Fatehgunj', 'Karelibaug'],
  Rajkot: ['Kalawad Road', '150 Feet Ring Road', 'University Road', 'Gondal Road', 'Yagnik Road', 'Mavdi'],
  Jamnagar: ['Patel Colony', 'Bed Rampar', 'Aerodrome Road', 'Indira Marg', 'Summair Club Rd', 'Khambhalia Gate'],
  Bhavnagar: ['Waghawadi Road', 'Kaliyabid', 'GIDC', 'Ghogha Circle', 'Victoria Park Rd', 'Nirmal Nagar'],
  Mehsana: ['Highway Road', 'Modhera Road', 'Visnagar Road', 'Radhanpur Road', 'Unjha Road', 'Patan Road'],
  Gandhinagar: ['Sector 21', 'Infocity', 'Kudasan', 'Sargasan', 'Sector 7', 'GIFT City'],
}

const BRANDS_BY_CATEGORY = {
  Bike: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield'],
  Car: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Skoda'],
  Tractor: ['Mahindra', 'John Deere', 'Sonalika', 'Escorts'],
  EV: ['Ather', 'Ola Electric', 'MG', 'Tata'],
}

export const BRAND_LOGOS = {
  Hero: 'https://logos-world.net/wp-content/uploads/2020/11/Hero-Logo.png',
  Honda: 'https://logos-world.net/wp-content/uploads/2020/05/Honda-Logo.png',
  Bajaj: 'https://logos-world.net/wp-content/uploads/2020/11/Bajaj-Logo.png',
  TVS: 'https://logos-world.net/wp-content/uploads/2020/11/TVS-Logo.png',
  Yamaha: 'https://logos-world.net/wp-content/uploads/2020/05/Yamaha-Logo.png',
  'Royal Enfield': 'https://logos-world.net/wp-content/uploads/2020/11/Royal-Enfield-Logo.png',
  Maruti: 'https://logos-world.net/wp-content/uploads/2020/11/Maruti-Suzuki-Logo.png',
  Hyundai: 'https://logos-world.net/wp-content/uploads/2020/05/Hyundai-Logo.png',
  Tata: 'https://logos-world.net/wp-content/uploads/2020/11/Tata-Logo.png',
  Mahindra: 'https://logos-world.net/wp-content/uploads/2020/11/Mahindra-Logo.png',
  Toyota: 'https://logos-world.net/wp-content/uploads/2020/05/Toyota-Logo.png',
  Skoda: 'https://logos-world.net/wp-content/uploads/2020/05/Skoda-Logo.png',
  'John Deere': 'https://logos-world.net/wp-content/uploads/2020/11/John-Deere-Logo.png',
  Sonalika: 'https://logos-world.net/wp-content/uploads/2020/11/Sonalika-Logo.png',
  Escorts: 'https://logos-world.net/wp-content/uploads/2020/11/Escorts-Logo.png',
  Ather: 'https://logos-world.net/wp-content/uploads/2020/11/Ather-Logo.png',
  'Ola Electric': 'https://logos-world.net/wp-content/uploads/2020/11/Ola-Logo.png',
  MG: 'https://logos-world.net/wp-content/uploads/2020/11/MG-Logo.png',
}

const SHOWROOM_IMAGES = {
  Car: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=800&q=80',
  Bike: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
  Tractor: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
  EV: 'https://images.unsplash.com/photo-1593941707882-a5bba14938b7?auto=format&fit=crop&w=800&q=80',
}

const STORE_TYPE_LABEL = {
  Car: 'Showroom',
  Bike: 'Showroom',
  Tractor: 'Dealer',
  EV: 'Experience Center',
}

const PRIMARY_CITIES = ['Ahmedabad', 'Surat', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Vadodara', 'Rajkot']

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function hashSeed(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i)
  return Math.abs(h)
}

const CITY_STATE = {
  Ahmedabad: 'Gujarat',
  Surat: 'Gujarat',
  Vadodara: 'Gujarat',
  Rajkot: 'Gujarat',
  Jamnagar: 'Gujarat',
  Bhavnagar: 'Gujarat',
  Mehsana: 'Gujarat',
  Gandhinagar: 'Gujarat',
  Mumbai: 'Maharashtra',
  Pune: 'Maharashtra',
  Delhi: 'Delhi NCR',
  Bangalore: 'Karnataka',
  Hyderabad: 'Telangana',
  Chennai: 'Tamil Nadu',
  Kolkata: 'West Bengal',
}

function buildSummary(brand, category, city, area, typeLabel) {
  const categoryCopy = {
    Bike: `${brand} is a leading two-wheeler brand in India. At our authorized ${typeLabel.toLowerCase()} in ${area}, ${city}, we offer the full range of ${brand} motorcycles and scooters with genuine spare parts, finance assistance, and test rides. Our expert team helps you choose the right model with transparent on-road pricing and hassle-free documentation.`,
    Car: `${brand} is among India's most trusted automotive brands. Our ${typeLabel.toLowerCase()} at ${area}, ${city} stocks the latest ${brand} cars and SUVs with authorized sales, exchange, finance, and insurance support. Visit us for test drives, best on-road offers, and a premium buying experience backed by ${brand}'s nationwide service network.`,
    Tractor: `${brand} is a trusted name in farm mechanization across India. Our authorized ${typeLabel.toLowerCase()} in ${area}, ${city} offers ${brand} tractors, implements, spare parts, and after-sales service. We support farmers with flexible finance, expert guidance, and reliable maintenance to keep your equipment running at peak performance.`,
    EV: `${brand} is driving India's electric mobility revolution. At our ${typeLabel.toLowerCase()} in ${area}, ${city}, explore the latest ${brand} electric vehicles with test rides, charging demos, and EV-ready finance options. Our team provides end-to-end support — from choosing the right model to home charging setup and warranty-backed service.`,
  }
  return categoryCopy[category] || categoryCopy.Car
}

function buildStore(brand, category, city, area, index) {
  const seed = hashSeed(`${brand}-${category}-${city}-${area}-${index}`)
  const typeLabel = STORE_TYPE_LABEL[category] || 'Showroom'
  const storeName = `${brand} ${typeLabel} - ${area}`
  const id = slugify(`${brand}-${city}-${area}-${index}`)
  const vehicleCount = 8 + (seed % 35)
  const rating = (3.8 + (seed % 12) / 10).toFixed(1)
  const phone = `+91 ${90000 + (seed % 9999)} ${10000 + (seed % 89999)}`
  const state = CITY_STATE[city] || 'India'
  const website = `https://www.${slugify(brand)}.co.in`

  return {
    id,
    name: storeName,
    brand,
    category,
    city,
    state,
    area,
    address: `${100 + (seed % 900)}, ${area}, ${city}, ${state}`,
    phone,
    website,
    rating: parseFloat(rating),
    vehicleCount,
    hours: '9:00 AM – 7:00 PM',
    days: 'Mon – Sat',
    image: SHOWROOM_IMAGES[category] || SHOWROOM_IMAGES.Car,
    isAuthorized: true,
    featured: index === 0,
    services: category === 'Tractor'
      ? ['Sales', 'Spare Parts', 'Service']
      : category === 'EV'
        ? ['Test Ride', 'Charging Demo', 'Finance']
        : ['Test Drive', 'Exchange', 'Finance', 'Insurance'],
    summary: buildSummary(brand, category, city, area, typeLabel),
  }
}

function buildStoresForBrandAndCategory(brand, category) {
  const stores = []
  PRIMARY_CITIES.forEach((city) => {
    const areas = AREAS[city] || AREAS.Ahmedabad
    const count = city === 'Ahmedabad' ? 3 : 2
    for (let i = 0; i < count; i++) {
      stores.push(buildStore(brand, category, city, areas[i % areas.length], i))
    }
  })
  return stores
}

/** Generate mock stores for every brand × city combination. */
function generateAllStores() {
  const stores = []

  Object.entries(BRANDS_BY_CATEGORY).forEach(([category, brands]) => {
    brands.forEach((brand) => {
      stores.push(...buildStoresForBrandAndCategory(brand, category))
    })
  })

  return stores
}

const ALL_STORES = generateAllStores()

export function getStoresForBrand(brand, category) {
  if (!brand) return []
  const matched = ALL_STORES.filter(
    (s) => s.brand.toLowerCase() === brand.toLowerCase() && (!category || s.category === category)
  )
  if (matched.length > 0) return matched
  return buildStoresForBrandAndCategory(brand, category || 'Car')
}

export function getCitiesWithStores(stores) {
  const cityCounts = {}
  stores.forEach((s) => {
    cityCounts[s.city] = (cityCounts[s.city] || 0) + 1
  })
  return STORE_CITIES.filter((c) => cityCounts[c]).map((city) => ({
    city,
    count: cityCounts[city],
  }))
}

export function getStoreById(id) {
  if (!id) return null
  return ALL_STORES.find((s) => s.id === id) || null
}

export function getBrandLogo(brand) {
  return BRAND_LOGOS[brand] || `https://ui-avatars.com/api/?name=${encodeURIComponent(brand)}&background=1D4ED8&color=fff&size=128`
}

export const VALID_CATEGORIES = ['Bike', 'Car', 'Tractor', 'EV']