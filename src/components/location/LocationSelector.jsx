import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react'
import { FaMapMarkerAlt, FaChevronDown, FaLocationArrow, FaCheck } from 'react-icons/fa'
import { useCity } from '../../context/CityContext'

export default function LocationSelector({ compact = false }) {
  const { cityId, city, cities, setCity, detectCity } = useCity()
  const [busy, setBusy] = useState(false)

  const onDetect = async () => {
    setBusy(true)
    const id = await detectCity()
    setBusy(false)
    if (id) setCity(id)
  }

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Listbox value={cityId} onChange={setCity}>
          <div className="relative">
            <ListboxButton className="flex min-h-[44px] items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm hover:border-primary-blue/40 focus:outline-none focus:ring-2 focus:ring-primary-blue/30">
              <FaMapMarkerAlt className="text-primary-red shrink-0" />
              <span className="max-w-[120px] truncate">{city.label}</span>
              <FaChevronDown className="text-xs opacity-60" />
            </ListboxButton>
            <ListboxOptions
              transition
              anchor="bottom end"
              className="z-50 mt-2 max-h-60 w-56 overflow-auto rounded-xl border border-gray-100 bg-white py-1 shadow-xl [--anchor-gap:6px] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
            >
              {cities.map((c) => (
                <ListboxOption
                  key={c.id}
                  value={c.id}
                  className="group flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm data-[focus]:bg-primary-light"
                >
                  <FaCheck className="invisible h-3 w-3 text-primary-blue group-data-[selected]:visible" />
                  {c.label}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </div>
        </Listbox>
        <button
          type="button"
          onClick={onDetect}
          disabled={busy}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-primary-blue hover:bg-primary-light/50 disabled:opacity-50"
        >
          <FaLocationArrow /> {busy ? '…' : 'GPS'}
        </button>
      </div>
    )
  }

  return (
    <motion.div
      layout
      className="flex flex-wrap items-center gap-3 rounded-2xl border border-gray-100 bg-white/90 px-4 py-3 shadow-lg shadow-slate-200/40 backdrop-blur"
    >
      <FaMapMarkerAlt className="shrink-0 text-xl text-primary-red" />
      <div className="min-w-0 flex-1">
        {/* <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Your city
        </p> */}
        <Listbox value={cityId} onChange={setCity}>
          <div className="relative mt-1">
            <ListboxButton className="flex w-full max-w-xs items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-left text-sm font-bold text-ink focus:outline-none focus:ring-2 focus:ring-primary-blue/30">
              <span className="truncate">{city.label}</span>
              <FaChevronDown className="shrink-0 text-xs opacity-60" />
            </ListboxButton>
            <ListboxOptions
              transition
              anchor="bottom start"
              className="z-50 mt-2 max-h-60 w-[min(100vw-2rem,20rem)] overflow-auto rounded-xl border border-gray-100 bg-white py-1 shadow-xl [--anchor-gap:6px] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
            >
              {cities.map((c) => (
                <ListboxOption
                  key={c.id}
                  value={c.id}
                  className="group flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm data-[focus]:bg-primary-light"
                >
                  <FaCheck className="invisible h-3 w-3 text-primary-blue group-data-[selected]:visible" />
                  {c.label}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </div>
        </Listbox>
        {/* <p className="mt-1 text-xs text-gray-500">
          Prices and availability update for this location
        </p> */}
      </div>
      <button
        type="button"
        onClick={onDetect}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end px-4 py-2.5 text-sm font-semibold text-white shadow-md disabled:opacity-50"
      >
        <FaLocationArrow />
        {busy ? 'Locating…' : 'Detect'}
      </button>
    </motion.div>
  )
}
