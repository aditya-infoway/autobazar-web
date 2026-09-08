import { useCallback, useEffect, useState } from 'react'

const KEY = 'autobazar_wishlist'
const BC = 'autobazar:wishlist-updated'

function readWishlist() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

function writeWishlist(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    /* ignore */
  }
}

export function useWishlist() {
  const [items, setItems] = useState(readWishlist)

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setItems(readWishlist())
    }
    const onLocal = () => setItems(readWishlist())
    window.addEventListener('storage', onStorage)
    window.addEventListener(BC, onLocal)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(BC, onLocal)
    }
  }, [])

  const add = useCallback((product) => {
    if (!product || !product.id) return false
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) return prev
      const next = [...prev, product]
      writeWishlist(next)
      window.dispatchEvent(new Event(BC))
      return next
    })
    return true
  }, [])

  const remove = useCallback((productId) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== productId)
      writeWishlist(next)
      window.dispatchEvent(new Event(BC))
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setItems([])
    writeWishlist([])
    window.dispatchEvent(new Event(BC))
  }, [])

  const isInWishlist = useCallback(
    (productId) => items.some((item) => item.id === productId),
    [items]
  )

  const toggle = useCallback((product) => {
    if (!product || !product.id) return
    if (isInWishlist(product.id)) {
      remove(product.id)
    } else {
      add(product)
    }
  }, [isInWishlist, add, remove])

  return {
    items,
    add,
    remove,
    clear,
    isInWishlist,
    toggle,
    count: items.length,
  }
}
