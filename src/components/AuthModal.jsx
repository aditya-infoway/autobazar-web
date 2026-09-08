import { useState, useEffect, useCallback, useRef } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { FaTimes, FaMobileAlt, FaLock } from 'react-icons/fa'

const STORAGE_USER = 'autobazar_user'
const DISMISS_COUNT_KEY = 'autobazar_login_dismiss_count'
const SESSION_PROMPTED_KEY = 'autobazar_login_prompted_session'
const DEMO_OTP = '123456'

function readUser() {
  try {
    const raw = localStorage.getItem(STORAGE_USER)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function isLoggedIn() {
  const u = readUser()
  return Boolean(u?.phone && u?.verified)
}

function getDismissCount() {
  return Number(localStorage.getItem(DISMISS_COUNT_KEY) || '0')
}

export function getStoredUser() {
  return readUser()
}

const AUTH_INTENTS = [
  { value: 'signin', label: 'Sign in' },
  { value: 'vendor', label: 'Vendor Registration' },
]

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

export default function AuthModal() {
  const [open, setOpen] = useState(false)
  const [intent, setIntent] = useState('signin')
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  const dismiss = useCallback((trackDismiss = true) => {    
    if (trackDismiss && !isLoggedIn()) {
      const n = getDismissCount() + 1
      localStorage.setItem(DISMISS_COUNT_KEY, String(n))
    }
    setOpen(false)
    setStep('phone')
    setIntent('signin')
    setOtp('')
    setError('')
  }, [])

  useEffect(() => {
    if (isLoggedIn()) return
    if (getDismissCount() >= 2) return

    // Auto prompt once per tab session (avoid reopening every 15s).
    if (sessionStorage.getItem(SESSION_PROMPTED_KEY) === '1') return
    const id = window.setTimeout(() => {
      if (isLoggedIn()) return
      if (getDismissCount() >= 2) return
      sessionStorage.setItem(SESSION_PROMPTED_KEY, '1')
      setOpen(true)
    }, 15000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const onOpen = (e) => {
      const requestedIntent = e?.detail?.intent
      if (isLoggedIn()) {
        if (requestedIntent === 'vendor') {
          window.dispatchEvent(new Event('autobazar:open-vendor-registration'))
        }
        return
      }
      if (requestedIntent === 'vendor') setIntent('vendor')
      setOpen(true)
    }
    window.addEventListener('autobazar:open-auth', onOpen)
    return () => window.removeEventListener('autobazar:open-auth', onOpen)
  }, [])

  const sendOtp = (e) => {
    e.preventDefault()
    setError('')
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit mobile number')
      return
    }
    setStep('otp')
  }

  const verifyOtp = (e) => {
    e.preventDefault()
    setError('')
    if (otp.replace(/\D/g, '').length !== 6) {
      setError('Enter the 6-digit OTP')
      return
    }
    if (otp.replace(/\D/g, '') !== DEMO_OTP) {
      setError('Invalid OTP. Demo: ' + DEMO_OTP)
      return
    }
    const digits = phone.replace(/\D/g, '')
    localStorage.setItem(
      STORAGE_USER,
      JSON.stringify({
        phone: digits,
        verified: true,
        loggedInAt: new Date().toISOString(),
      })
    )
    localStorage.removeItem(DISMISS_COUNT_KEY)
    window.dispatchEvent(new Event('autobazar:auth-changed'))
    const openVendorAfterLogin = intent === 'vendor'
    dismiss(false)
    if (openVendorAfterLogin) {
      window.setTimeout(() => {
        window.dispatchEvent(new Event('autobazar:open-vendor-registration'))
      }, 300)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => dismiss(true)}
      transition
      className="relative z-[100]"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm duration-300 ease-out data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="relative w-full max-w-md rounded-2xl border border-gray-100 bg-white shadow-2xl duration-300 ease-out data-[closed]:opacity-0 data-[closed]:scale-95"
        >
          <div className="h-1 bg-gradient-to-r from-primary-blue via-primary-muted to-primary-red" />
          <button
            type="button"
            onClick={() => dismiss(true)}
            className="absolute top-4 right-4 z-10 rounded-full p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close login"
          >
            <FaTimes className="text-lg" />
          </button>

          <div className="p-8 pt-10">
            <DialogTitle className="mb-1 font-heading text-2xl font-bold text-ink">
              Welcome to AutoBazar
            </DialogTitle>
            <p className="mb-4 text-sm text-gray-600">
              {step === 'phone'
                ? intent === 'vendor'
                  ? 'Sign in first, then complete vendor registration.'
                  : 'Sign in with your mobile number. OTP will be sent.'
                : 'OTP sent to +91 ' + phone.replace(/\D/g, '').slice(0, 10)}
            </p>

            {step === 'phone' && (
              <div className="mb-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Continue as
                </label>
                <div className="flex gap-6">
                  {AUTH_INTENTS.map((item) => (
                    <label
                      key={item.value}
                      className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-800"
                    >
                      <input
                        type="radio"
                        name="authIntent"
                        value={item.value}
                        checked={intent === item.value}
                        onChange={() => setIntent(item.value)}
                        className="h-4 w-4 border-gray-300 text-primary-blue focus:ring-primary-blue/30"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 'phone' && (
              <form onSubmit={sendOtp} className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Mobile number
                  </label>
                  <div className="relative">
                    <FaMobileAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      maxLength={14}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-base font-medium transition focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                    />
                  </div>
                </div>
                {error && (
                  <p className="text-sm font-medium text-primary-red">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3.5 font-semibold text-white shadow-lg transition hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send OTP
                </button>
                <p className="text-center text-xs text-gray-500">
                  Demo OTP: <span className="font-mono font-semibold">{DEMO_OTP}</span>
                </p>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={verifyOtp} className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Enter OTP
                  </label>
                  <OtpBoxes value={otp} onChange={setOtp} length={6} />
                </div>
                {error && (
                  <p className="text-sm font-medium text-primary-red">{error}</p>
                )}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('phone')
                      setOtp('')
                      setError('')
                    }}
                    className="flex-1 rounded-xl border-2 border-gray-200 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-gradient-to-r from-primary-red to-primary-red-end py-3.5 font-semibold text-white shadow-lg"
                  >
                    Verify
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