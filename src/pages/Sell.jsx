import { useState, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { postLead } from '../utils/api'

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
          className="h-12 w-12 flex-1 rounded-xl border border-gray-200 text-center font-mono text-lg font-bold transition focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-bg-yellow/30">
      <Header />
      <main className="container mx-auto px-4 py-10 md:py-14 max-w-4xl ">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-blue mb-2 text-center">
          Sell your vehicle
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          List with AutoBazar — inspection-backed quotes and serious buyers.
        </p>

        <div className="max-w-2xl mx-auto space-y-6">
          {!showVendor && (
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
              <h2 className="font-heading text-lg font-bold text-ink mb-2">Sign in</h2>
              <p className="text-sm text-gray-600 mb-4">Sign in with your mobile number to save progress.</p>

              {authStep === 'phone' && (
                <form onSubmit={sendOtp} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">Mobile number</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={14}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-4 text-base font-medium transition focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                      placeholder="98765 43210"
                    />
                  </div>
                  {authErr && <p className="text-sm text-primary-red">{authErr}</p>}
                  <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3.5 font-semibold text-white shadow-lg">Send OTP</button>
                  <p className="text-center text-xs text-gray-500">Demo OTP: <span className="font-mono font-semibold">{DEMO_OTP}</span></p>
                </form>
              )}

              {authStep === 'otp' && (
                <form onSubmit={verifyOtp} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">Enter OTP</label>
                    <OtpBoxes value={otp} onChange={setOtp} length={6} />
                  </div>
                  {authErr && <p className="text-sm text-primary-red">{authErr}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={() => { setAuthStep('phone'); setOtp(''); setAuthErr('') }} className="flex-1 rounded-xl border-2 border-gray-200 py-3.5 font-semibold text-gray-700">Back</button>
                    <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-primary-red to-primary-red-end py-3.5 font-semibold text-white">Verify</button>
                  </div>
                </form>
              )}
            </div>
          )}

          {showVendor ? (
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
              <h2 className="font-heading text-lg font-bold text-ink mb-2">Vendor Registration</h2>
              <p className="text-sm text-gray-600 mb-4">Complete vendor details below.</p>

              {vDone ? (
                <div className="py-4 text-center">
                  <p className="font-semibold text-ink mb-1">Registration submitted!</p>
                  <p className="text-sm text-gray-600">We'll review and reach out soon.</p>
                </div>
              ) : (
                <form onSubmit={submitVendor} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">Type</label>
                      <div className="flex gap-6">
                        {['New', 'Used'].map((t) => (
                          <label key={t} className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                            <input type="radio" name="vehicleType" value={t} checked={vehicleType === t} onChange={() => setVehicleType(t)} className="h-4 w-4 border-gray-300 text-primary-blue" />
                            {t}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">Vehicle Segment</label>
                      <select value={vehicleSegment} onChange={(e) => { setVehicleSegment(e.target.value); setBrand('') }} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm">
                        <option value="">Select segment</option>
                        {VEHICLE_SEGMENTS.map((seg) => <option key={seg} value={seg}>{seg}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">Name</label>
                      <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">Gmail ID</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" placeholder="email@gmail.com" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">PIN code</label>
                      <input inputMode="numeric" value={pinCode} onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" placeholder="PIN code" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">Country</label>
                      <input value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">State</label>
                      <input value={vState} onChange={(e) => setVState(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">District</label>
                      <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">Brand</label>
                      <select value={brand} onChange={(e) => setBrand(e.target.value)} disabled={!vehicleSegment} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm disabled:opacity-60">
                        <option value="">{vehicleSegment ? 'Select brand' : 'Select segment first'}</option>
                        {brandOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">Address</label>
                      <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm" placeholder="Full address" />
                    </div>
                  </div>

                  {vError && <p className="text-sm text-primary-red">{vError}</p>}
                  <div className="flex gap-3">
                    <button type="button" onClick={() => {
                      setVehicleType('New'); setVehicleSegment(''); setName(''); setPinCode(''); setVState(''); setBrand(''); setEmail(''); setCountry('India'); setDistrict(''); setAddress('')
                    }} className="flex-1 rounded-xl border-2 border-gray-200 py-3.5 font-semibold text-gray-700">Clear</button>
                    <button type="submit" disabled={vSubmitting} className="flex-1 rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3.5 font-semibold text-white">{vSubmitting ? 'Submitting…' : 'Submit Registration'}</button>
                  </div>
                </form>
              )}
            </div>
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  )
}
