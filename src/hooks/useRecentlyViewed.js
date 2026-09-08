import { useCallback, useEffect, useState } from 'react'

const KEY = 'autobazar_recent_views'
const MAX = 5

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)))
  } catch {
    /* ignore */
  }
}

/**
 * @param {{ slug: string, category: string, name: string, image: string, price: string }} entry
 */
export function useRecentlyViewed() {
  const [items, setItems] = useState(read)

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setItems(read())
    }
    const onLocal = () => setItems(read())
    window.addEventListener('storage', onStorage)
    window.addEventListener('autobazar:recent-updated', onLocal)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('autobazar:recent-updated', onLocal)
    }
  }, [])

  const addView = useCallback((entry) => {
    if (!entry?.slug || !entry?.category) return
    setItems((prev) => {
      const top = prev[0]
      if (
        top &&
        top.slug === entry.slug &&
        top.category.toLowerCase() === entry.category.toLowerCase() &&
        top.price === entry.price &&
        top.name === entry.name
      ) {
        return prev
      }
      const next = [
        {
          ...entry,
          at: Date.now(),
        },
        ...prev.filter(
          (x) =>
            !(
              x.slug === entry.slug &&
              x.category.toLowerCase() === entry.category.toLowerCase()
            )
        ),
      ].slice(0, MAX)
      write(next)
      window.dispatchEvent(new Event('autobazar:recent-updated'))
      return next
    })
  }, [])

  return { items, addView }
}
