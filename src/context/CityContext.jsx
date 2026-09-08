import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import {
  CITIES,
  DEFAULT_CITY_ID,
  getCityById,
} from '../data/cityConfig'

const CityContext = createContext(null)

export function CityProvider({ children }) {
  const [cityId, setCityId] = useState(() => {
    try {
      return localStorage.getItem('autobazar_city') || DEFAULT_CITY_ID
    } catch {
      return DEFAULT_CITY_ID
    }
  })

  const setCity = useCallback((id) => {
    setCityId(id)
    try {
      localStorage.setItem('autobazar_city', id)
    } catch {
      /* ignore */
    }
  }, [])

  const detectCity = useCallback(async () => {
    if (!navigator.geolocation) return null
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const { latitude, longitude } = pos.coords
            const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            const res = await fetch(url, {
              headers: { 'Accept-Language': 'en' },
            })
            const data = await res.json() 
            const name =
              data?.address?.city ||
              data?.address?.town ||
              data?.address?.state_district ||
              data?.address?.state
            if (!name) {
              resolve(null)
              return
            }
            const match = CITIES.find(
              (c) =>
                name.toLowerCase().includes(c.id.toLowerCase()) ||
                c.label.toLowerCase().includes(name.toLowerCase().split(',')[0])
            )
            resolve(match?.id || null)
          } catch {
            resolve(null)
          }
        },
        () => resolve(null),
        { timeout: 12000, maximumAge: 600000 }
      )
    })
  }, [])

  const value = useMemo(() => {
    const city = getCityById(cityId)
    return {
      cityId,
      city,
      cities: CITIES,
      setCity,
      detectCity,
      priceMultiplier: city.multiplier,
    }
  }, [cityId, setCity, detectCity])

  return (
    <CityContext.Provider value={value}>{children}</CityContext.Provider>
  )
}

export function useCity() {
  const ctx = useContext(CityContext)
  if (!ctx) throw new Error('useCity must be used within CityProvider')
  return ctx
}
