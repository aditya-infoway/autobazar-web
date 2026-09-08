/** Reliable placeholder when remote vehicle photos fail to load */
export const VEHICLE_IMAGE_FALLBACK =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop&q=80'

/** Local logo when PNG fails */
export const LOGO_IMAGE_FALLBACK = '/logo.svg'

/** Public SVG by vehicle category (Car, Bike, Tractor, EV) */
export function categorySvgFallback(category) {
  const key = String(category || 'Car').toLowerCase()
  const map = {
    car: 'car',
    bike: 'bike',
    tractor: 'tractor',
    ev: 'ev',
  }
  const slug = map[key] || 'car'
  return `/img/vehicles/${slug}.svg`
}
