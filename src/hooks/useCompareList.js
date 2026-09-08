import { useCallback, useEffect, useState } from 'react'
import { COMPARE_CATALOG, getCatalogItemByKey } from '../data/compareCatalog'

const KEY = 'autobazar_compare_keys'
const BC = 'autobazar:compare-updated'
const MAX = 3

function readKeys() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr.filter((k) => typeof k === 'string') : []
  } catch {
    return []
  }
}

function writeKeys(keys) {
  try {
    localStorage.setItem(KEY, JSON.stringify(keys.slice(0, MAX)))
  } catch {
    /* ignore */
  }
}

export function useCompareList() {
  const [keys, setKeys] = useState(readKeys)

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setKeys(readKeys())
    }
    const onLocal = () => setKeys(readKeys())
    window.addEventListener('storage', onStorage)
    window.addEventListener(BC, onLocal)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(BC, onLocal)
    }
  }, [])

  const items = keys
    .map((k) => getCatalogItemByKey(k))
    .filter(Boolean)

  const add = useCallback((catalogKey) => {
    if (!catalogKey) return false
    setKeys((prev) => {
      if (prev.includes(catalogKey)) return prev
      if (prev.length >= MAX) return prev
      const next = [...prev, catalogKey]
      writeKeys(next)
      window.dispatchEvent(new Event(BC))
      return next
    })
    return true
  }, [])

  const remove = useCallback((catalogKey) => {
    setKeys((prev) => {
      const next = prev.filter((k) => k !== catalogKey)
      writeKeys(next)
      window.dispatchEvent(new Event(BC))
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setKeys([])
    writeKeys([])
    window.dispatchEvent(new Event(BC))
  }, [])

  const canAdd = keys.length < MAX
  const isInCompare = useCallback(
    (catalogKey) => keys.includes(catalogKey),
    [keys]
  )

  /** Map vehicle name from list to catalog key (cars only). */
  const resolveKeyByName = useCallback((name) => {
    const found = COMPARE_CATALOG.find(
      (v) => v.name.toLowerCase() === String(name).toLowerCase()
    )
    return found?.key || null
  }, [])

  return {
    keys,
    items,
    add,
    remove,
    clear,
    canAdd,
    isInCompare,
    resolveKeyByName,
    max: MAX,
  }
}
