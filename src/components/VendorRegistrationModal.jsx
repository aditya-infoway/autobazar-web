// src/components/VendorRegistrationModal.jsx
import { useState, useEffect, useCallback } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { FaTimes, FaCheckCircle, FaChevronDown } from 'react-icons/fa'
import { getStoredUser } from './AuthModal'
import { postLead } from '../utils/api'

const STORAGE_VENDOR = 'autobazar_vendor_registration'

const VEHICLE_SEGMENTS = ['Bike', 'Car', 'Tractor', 'EV']

const BRANDS_BY_SEGMENT = {
  Car: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG', 'Nissan', 'Skoda'],
  Bike: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield'],
  Tractor: ['Mahindra', 'John Deere', 'Sonalika'],
  EV: ['Tata', 'MG', 'Mahindra', 'Ola Electric', 'Ather'],
}

export function getStoredVendorRegistration() {
  try {
    const raw = localStorage.getItem(STORAGE_VENDOR)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export default function VendorRegistrationModal() {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const [vehicleType, setVehicleType] = useState('New')
  const [vehicleSegment, setVehicleSegment] = useState('')

  const [name, setName] = useState('')
  const [pinCode, setPinCode] = useState('')
  const [state, setState] = useState('')
  const [brand, setBrand] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('India')
  const [district, setDistrict] = useState('')
  const [address, setAddress] = useState('')

  const brandOptions = vehicleSegment ? BRANDS_BY_SEGMENT[vehicleSegment] || [] : []

  const resetForm = useCallback(() => {
    setError('')
    setSubmitting(false)
    setDone(false)
    setVehicleType('New')
    setVehicleSegment('')
    setName('')
    setPinCode('')
    setState('')
    setBrand('')
    setEmail('')
    setCountry('India')
    setDistrict('')
    setAddress('')
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    if (done) resetForm()
  }, [done, resetForm])

  useEffect(() => {
    const onOpen = () => {
      const user = getStoredUser()
      if (!user?.verified) {
        window.dispatchEvent(
          new CustomEvent('autobazar:open-auth', { detail: { intent: 'vendor' } })
        )
        return
      }
      resetForm()
      setOpen(true)
    }
    window.addEventListener('autobazar:open-vendor-registration', onOpen)
    return () => window.removeEventListener('autobazar:open-vendor-registration', onOpen)
  }, [resetForm])

  const handleSegmentChange = (seg) => {
    setVehicleSegment(seg)
    setBrand('') // reset brand whenever segment changes, since options depend on it
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')

    if (!vehicleSegment) {
      setError('Select a vehicle segment')
      return
    }
    if (!name.trim() || !pinCode.trim() || !state.trim() || !brand.trim()) {
      setError('Fill Name, PIN code, State, and Brand')
      return
    }
    if (!email.trim() || !district.trim() || !address.trim()) {
      setError('Fill Gmail ID, District, and Address')
      return
    }

    setSubmitting(true)
    const payload = {
      type: 'vendor_registration',
      vehicleType,
      vehicleSegment,
      name: name.trim(),
      pinCode: pinCode.trim(),
      state: state.trim(),
      brand: brand.trim(),
      email: email.trim(),
      country: country.trim(),
      district: district.trim(),
      address: address.trim(),
    }

    try {
      await postLead(payload)
    } catch {
      // Store locally even if API unavailable
    }

    localStorage.setItem(
      STORAGE_VENDOR,
      JSON.stringify({ ...payload, registeredAt: new Date().toISOString() })
    )
    setDone(true)
    setSubmitting(false)
  }

  const inputClass =
    'w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium transition focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20'

  return (
    <Dialog open={open} onClose={close} transition className="relative z-[110]">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm duration-300 ease-out data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-end justify-center p-0 sm:items-center sm:p-4">
        <DialogPanel
          transition
          className="relative max-h-[95vh] w-full overflow-y-auto rounded-t-3xl border border-gray-100 bg-white shadow-2xl duration-300 ease-out data-[closed]:translate-y-4 data-[closed]:opacity-0 sm:max-w-3xl sm:rounded-2xl sm:data-[closed]:translate-y-0 sm:data-[closed]:scale-95"
        >
          <div className="h-1 bg-gradient-to-r from-primary-blue via-primary-muted to-primary-red" />
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 z-10 rounded-full p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <FaTimes className="text-lg" />
          </button>

          <div className="p-6 sm:p-8">
            <DialogTitle className="mb-1 font-heading text-xl sm:text-2xl font-bold text-ink">
              AutoBazaar – Vendor Registration
            </DialogTitle>
            <p className="mb-5 text-sm text-gray-600">
              Complete your vendor details below
            </p>

            {done ? (
              <div className="py-8 text-center">
                <FaCheckCircle className="mx-auto text-5xl text-green-500 mb-4" />
                <h3 className="font-heading text-xl font-bold text-ink mb-2">
                  Registration submitted!
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  Your vendor profile for {vehicleSegment} ({vehicleType}) is under review.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end px-8 py-3 font-semibold text-white shadow-lg"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                {/* Type + Segment */}
                <div className="mb-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Type
                    </label>
                    <div className="flex gap-6">
                      {['New', 'Used'].map((t) => (
                        <label
                          key={t}
                          className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-800"
                        >
                          <input
                            type="radio"
                            name="vehicleType"
                            value={t}
                            checked={vehicleType === t}
                            onChange={() => setVehicleType(t)}
                            className="h-4 w-4 border-gray-300 text-primary-blue focus:ring-primary-blue/30"
                          />
                          {t}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Vehicle Segment
                    </label>
                    <div className="relative">
                      <select
                        value={vehicleSegment}
                        onChange={(e) => handleSegmentChange(e.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        <option value="">Select segment</option>
                        {VEHICLE_SEGMENTS.map((seg) => (
                          <option key={seg} value={seg}>
                            {seg}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* ===== MOBILE ONLY — compact reordered fields (Name, Email full rows; Country+State, District+PIN paired) ===== */}
                <div className="mb-6 sm:hidden space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      Gmail ID
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                      placeholder="email@gmail.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={inputClass}
                        placeholder="Country"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        State
                      </label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className={inputClass}
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        District
                      </label>
                      <input
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className={inputClass}
                        placeholder="District"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        PIN code
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={pinCode}
                        onChange={(e) =>
                          setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        className={inputClass}
                        placeholder="PIN code"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      Brand
                    </label>
                    <div className="relative">
                      <select
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        disabled={!vehicleSegment}
                        className={`${inputClass} appearance-none pr-10 disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        <option value="">
                          {vehicleSegment ? 'Select brand' : 'Select segment first'}
                        </option>
                        {brandOptions.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={inputClass}
                      placeholder="Full address"
                    />
                  </div>
                </div>

                {/* ===== DESKTOP ONLY — original two-column layout, unchanged ===== */}
                <div className="mb-6 hidden gap-4 sm:grid sm:grid-cols-2">
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        PIN code
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={pinCode}
                        onChange={(e) =>
                          setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        className={inputClass}
                        placeholder="PIN code"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        State
                      </label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className={inputClass}
                        placeholder="State"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Brand
                      </label>
                      <div className="relative">
                        <select
                          value={brand}
                          onChange={(e) => setBrand(e.target.value)}
                          disabled={!vehicleSegment}
                          className={`${inputClass} appearance-none pr-10 disabled:cursor-not-allowed disabled:opacity-60`}
                        >
                          <option value="">
                            {vehicleSegment ? 'Select brand' : 'Select segment first'}
                          </option>
                          {brandOptions.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                        <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Gmail ID
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                        placeholder="email@gmail.com"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={inputClass}
                        placeholder="Country"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        District
                      </label>
                      <input
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className={inputClass}
                        placeholder="District"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Address
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={inputClass}
                        placeholder="Full address"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p className="mb-4 text-sm font-medium text-primary-red">{error}</p>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={close}
                    className="flex-1 rounded-xl border-2 border-gray-200 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3.5 font-semibold text-white shadow-lg transition hover:scale-[1.01] disabled:opacity-60"
                  >
                    {submitting ? 'Submitting…' : 'Submit Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}   