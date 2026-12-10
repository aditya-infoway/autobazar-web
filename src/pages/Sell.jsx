import { useState, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { postLead } from '../utils/api'

// Sea blue used on this page (change this one value to re-color the page)
const SEA = '#1E7FB0'
const SEA_LIGHT = '#38A3D1'
const SEA_TINT = '#E6F3FA'

const STORAGE_USER = 'autobazar_user'
const DEMO_OTP = '123456'
const STORAGE_VENDOR = 'autobazar_vendor_registration'

const VEHICLE_SEGMENTS = ['Bike', 'Car', 'Tractor', 'EV']

const BRANDS_BY_SEGMENT = {
  Car: ['Maruti', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'MG', 'Nissan', 'Skoda'],
  Bike: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'Royal Enfield'],
  Tractor: ['Mahindra', 'John Deere', 'Sonalika'],
  EV: ['Tata', 'MG', 'Mahindra', 'Ola Electric', 'Ather'],
}

// Shared look of the form fields
const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 placeholder:text-slate-400 transition focus:border-[#1E7FB0] focus:outline-none focus:ring-4 focus:ring-[#1E7FB0]/10 disabled:bg-slate-50 disabled:opacity-60'
const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500'

function readUser() {
  try {
    const raw = localStorage.getItem(STORAGE_USER)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function OtpBoxes({ value, onChange, length = 6 }) {
  const refs = useRef([])

  const digits = value.padEnd(length, ' ').split('').slice(0, length)

  const handleChange = (index, char) => {
    const d = char.replace(/\D/g, '').slice(-1)
    const arr = value.split('')
    arr[index] = d
    const next = arr.join('').slice(0, length)
    onChange(next)
    if (d && index < length - 1) {
      refs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index]?.trim() && index > 0) {
      refs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange(pasted)
    const focusIdx = Math.min(pasted.length, length - 1)
    refs.current[focusIdx]?.focus()
  }

  return (
    <div className="flex justify-between gap-2">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[i]?.trim() || ''}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          className="h-12 w-12 flex-1 rounded-xl border border-slate-200 bg-white text-center font-mono text-lg font-bold text-slate-800 transition focus:border-[#1E7FB0] focus:outline-none focus:ring-4 focus:ring-[#1E7FB0]/10"
        />
      ))}
    </div>
  )
}

export default function Sell() {
  // Auth (inline)
  const [authStep, setAuthStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [authErr, setAuthErr] = useState('')
  const [showVendor, setShowVendor] = useState(Boolean(readUser()?.verified))

  // Vendor registration (inline)
  const [vSubmitting, setVSubmitting] = useState(false)
  const [vDone, setVDone] = useState(false)
  const [vError, setVError] = useState('')
  const [vehicleType, setVehicleType] = useState('New')
  const [vehicleSegment, setVehicleSegment] = useState('')
  const [name, setName] = useState('')
  const [pinCode, setPinCode] = useState('')
  const [vState, setVState] = useState('')
  const [brand, setBrand] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('India')
  const [district, setDistrict] = useState('')
  const [address, setAddress] = useState('')

  const sendOtp = (e) => {
    e.preventDefault()
    setAuthErr('')
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      setAuthErr('Enter a valid 10-digit mobile number')
      return
    }
    setAuthStep('otp')
  }

  const verifyOtp = (e) => {
    e.preventDefault()
    setAuthErr('')
    if (otp.replace(/\D/g, '').length !== 6) {
      setAuthErr('Enter the 6-digit OTP')
      return
    }
    if (otp.replace(/\D/g, '') !== DEMO_OTP) {
      setAuthErr('Invalid OTP. Demo: ' + DEMO_OTP)
      return
    }
    const digits = phone.replace(/\D/g, '')
    localStorage.setItem(
      STORAGE_USER,
      JSON.stringify({ phone: digits, verified: true, loggedInAt: new Date().toISOString() })
    )
    window.dispatchEvent(new Event('autobazar:auth-changed'))
    setAuthStep('phone')
    setOtp('')
    setAuthErr('')
    setShowVendor(true)
  }

  // Empty every field of the vendor form
  const resetVendorForm = () => {
    setVehicleType('New')
    setVehicleSegment('')
    setName('')
    setPinCode('')
    setVState('')
    setBrand('')
    setEmail('')
    setCountry('India')
    setDistrict('')
    setAddress('')
    setVError('')
  }

  // Go back to step 1 (signs the user out of this browser)
  const signOut = () => {
    localStorage.removeItem(STORAGE_USER)
    window.dispatchEvent(new Event('autobazar:auth-changed'))
    resetVendorForm()
    setVDone(false)
    setShowVendor(false)
    setAuthStep('phone')
    setPhone('')
    setOtp('')
    setAuthErr('')
  }

  const submitVendor = async (e) => {
    e.preventDefault()
    setVError('')
    if (!vehicleSegment) {
      setVError('Select a vehicle segment')
      return
    }
    if (!name.trim() || !pinCode.trim() || !vState.trim() || !brand.trim()) {
      setVError('Fill Name, PIN code, State, and Brand')
      return
    }
    if (!email.trim() || !district.trim() || !address.trim()) {
      setVError('Fill Gmail ID, District, and Address')
      return
    }
    setVSubmitting(true)
    const payload = {
      type: 'vendor_registration',
      vehicleType,
      vehicleSegment,
      name: name.trim(),
      pinCode: pinCode.trim(),
      state: vState.trim(),
      brand: brand.trim(),
      email: email.trim(),
      country: country.trim(),
      district: district.trim(),
      address: address.trim(),
    }
    try {
      await postLead(payload)
    } catch {
      // ignore
    }
    localStorage.setItem(STORAGE_VENDOR, JSON.stringify({ ...payload, registeredAt: new Date().toISOString() }))
    setVDone(true)
    setVSubmitting(false)
  }

  const brandOptions = vehicleSegment ? BRANDS_BY_SEGMENT[vehicleSegment] || [] : []

  // Progress steps: 1 = sign in, 2 = vendor details, 3 = submitted
  // Not signed in -> step 1. Signed in -> step 2. After pressing Submit Registration -> step 3.
  const currentStep = vDone ? 3 : showVendor ? 2 : 1
  const steps = ['Sign in', 'Vendor details', 'Submitted']

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
        {/* Two columns: banner on the left, form on the right */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

          {/* Banner (left) */}
          <section
            className="relative h-full min-h-[420px] overflow-hidden rounded-3xl px-6 py-10 text-center shadow-md sm:px-10 sm:py-14"
            style={{ background: `linear-gradient(135deg, ${SEA} 0%, ${SEA_LIGHT} 100%)` }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-white/15" />

            <div className="relative flex h-full flex-col justify-center">
              <span className="inline-flex items-center self-center rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-white ring-1 ring-white/40 sm:text-xs">
                SELL ON AUTOBAZAR
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                Sell your vehicle
              </h1>

              <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 md:text-base">
                List with AutoBazar — inspection-backed quotes and serious buyers.
              </p>

              {/* Progress steps: tick = finished, big white circle = you are here, faded = coming next */}
              <ol className="mx-auto mt-8 flex w-full max-w-md items-center justify-between">
                {steps.map((label, i) => {
                  const number = i + 1
                  const done = currentStep > number
                  const active = currentStep === number
                  return (
                    <li key={label} className="flex flex-1 items-center last:flex-none">
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          aria-current={active ? 'step' : undefined}
                          className={`grid place-items-center rounded-full text-sm font-extrabold transition-all ${
                            active
                              ? 'h-11 w-11 bg-white ring-4 ring-white/40'
                              : done
                                ? 'h-9 w-9 bg-white'
                                : 'h-9 w-9 border-2 border-white/50 text-white'
                          }`}
                          style={active || done ? { color: SEA } : undefined}
                        >
                          {done ? (
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            number
                          )}
                        </span>
                        <span className={`text-[11px] font-semibold ${active ? 'text-white' : done ? 'text-white/90' : 'text-white/60'}`}>
                          {label}
                        </span>
                      </div>
                      {i < steps.length - 1 && (
                        <span className={`mx-2 mb-5 h-0.5 flex-1 rounded ${done ? 'bg-white' : 'bg-white/30'}`} />
                      )}
                    </li>
                  )
                })}
              </ol>

              <p className="mt-6 text-xs font-semibold text-white/85">
                Step {currentStep} of {steps.length}: {steps[currentStep - 1]}
              </p>
            </div>
          </section>

          {/* Form (right) */}
          <div className="w-full space-y-6 pb-10">
            {/* Step 1: sign in */}
            {!showVendor && (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="px-6 py-4 text-white" style={{ backgroundColor: SEA }}>
                  <h2 className="font-heading text-lg font-bold">Sign in</h2>
                  <p className="mt-0.5 text-sm text-white/90">Sign in with your mobile number to save progress.</p>
                </div>

                <div className="p-6">
                  {authStep === 'phone' && (
                    <form onSubmit={sendOtp} className="space-y-4">
                      <div>
                        <label className={labelCls}>Mobile number</label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={14}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`${inputCls} py-3.5 text-base`}
                          placeholder="98765 43210"
                        />
                      </div>
                      {authErr && <p className="text-sm font-semibold text-primary-red">{authErr}</p>}
                      <button
                        type="submit"
                        className="w-full rounded-xl py-3.5 font-bold text-white shadow-md transition hover:brightness-95"
                        style={{ backgroundColor: SEA }}
                      >
                        Send OTP
                      </button>
                      <p className="text-center text-xs text-slate-500">
                        Demo OTP: <span className="font-mono font-semibold">{DEMO_OTP}</span>
                      </p>
                    </form>
                  )}

                  {authStep === 'otp' && (
                    <form onSubmit={verifyOtp} className="space-y-4">
                      <div>
                        <label className={labelCls}>Enter OTP</label>
                        <OtpBoxes value={otp} onChange={setOtp} length={6} />
                      </div>
                      {authErr && <p className="text-sm font-semibold text-primary-red">{authErr}</p>}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthStep('phone')
                            setOtp('')
                            setAuthErr('')
                          }}
                          className="flex-1 rounded-xl border border-slate-200 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 rounded-xl py-3.5 font-bold text-white shadow-md transition hover:brightness-95"
                          style={{ backgroundColor: SEA }}
                        >
                          Verify
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* Step 2 and 3: vendor registration */}
            {showVendor ? (
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-start justify-between gap-3 px-6 py-4 text-white" style={{ backgroundColor: SEA }}>
                  <div>
                    <h2 className="font-heading text-lg font-bold">Vendor Registration</h2>
                    <p className="mt-0.5 text-sm text-white/90">Complete vendor details below.</p>
                  </div>
                  <button
                    type="button"
                    onClick={signOut}
                    className="shrink-0 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/30"
                  >
                    Sign out
                  </button>
                </div>

                <div className="p-6">
                  {vDone ? (
                    <div className="py-6 text-center">
                      <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <p className="text-lg font-extrabold text-slate-900">Registration submitted!</p>
                      <p className="mt-1 text-sm text-slate-600">We'll review and reach out soon.</p>
                      <button
                        type="button"
                        onClick={() => {
                          resetVendorForm()
                          setVDone(false)
                        }}
                        className="mt-5 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold transition hover:bg-[#E6F3FA]"
                        style={{ color: SEA }}
                      >
                        Register another vehicle
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submitVendor} className="space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>Type</label>
                          <div className="flex gap-3">
                            {['New', 'Used'].map((t) => (
                              <label
                                key={t}
                                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
                                  vehicleType === t
                                    ? 'text-white border-transparent shadow'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-[#E6F3FA]'
                                }`}
                                style={vehicleType === t ? { backgroundColor: SEA } : undefined}
                              >
                                <input
                                  type="radio"
                                  name="vehicleType"
                                  value={t}
                                  checked={vehicleType === t}
                                  onChange={() => setVehicleType(t)}
                                  className="sr-only"
                                />
                                {t}
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className={labelCls}>Vehicle Segment</label>
                          <select
                            value={vehicleSegment}
                            onChange={(e) => {
                              setVehicleSegment(e.target.value)
                              setBrand('')
                            }}
                            className={inputCls}
                          >
                            <option value="">Select segment</option>
                            {VEHICLE_SEGMENTS.map((seg) => (
                              <option key={seg} value={seg}>{seg}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>Name</label>
                          <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Your name" />
                        </div>
                        <div>
                          <label className={labelCls}>Gmail ID</label>
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="email@gmail.com" />
                        </div>
                        <div>
                          <label className={labelCls}>PIN code</label>
                          <input
                            inputMode="numeric"
                            value={pinCode}
                            onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            className={inputCls}
                            placeholder="PIN code"
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Country</label>
                          <input value={country} onChange={(e) => setCountry(e.target.value)} className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>State</label>
                          <input value={vState} onChange={(e) => setVState(e.target.value)} className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>District</label>
                          <input value={district} onChange={(e) => setDistrict(e.target.value)} className={inputCls} />
                        </div>
                        <div>
                          <label className={labelCls}>Brand</label>
                          <select value={brand} onChange={(e) => setBrand(e.target.value)} disabled={!vehicleSegment} className={inputCls}>
                            <option value="">{vehicleSegment ? 'Select brand' : 'Select segment first'}</option>
                            {brandOptions.map((b) => (
                              <option key={b} value={b}>{b}</option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className={labelCls}>Address</label>
                          <input value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} placeholder="Full address" />
                        </div>
                      </div>

                      {vError && <p className="text-sm font-semibold text-primary-red">{vError}</p>}

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={resetVendorForm}
                          className="flex-1 rounded-xl border border-slate-200 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                          Clear
                        </button>
                        <button
                          type="submit"
                          disabled={vSubmitting}
                          className="flex-1 rounded-xl py-3.5 font-bold text-white shadow-md transition hover:brightness-95 disabled:opacity-70"
                          style={{ backgroundColor: SEA }}
                        >
                          {vSubmitting ? 'Submitting…' : 'Submit Registration'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}