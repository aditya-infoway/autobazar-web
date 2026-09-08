import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getStoredUser } from '../components/AuthModal'
import { FaUserCircle, FaSignOutAlt, FaShieldAlt } from 'react-icons/fa'

export default function Account() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const sync = () => setUser(getStoredUser())
    sync()
    window.addEventListener('storage', sync)
    window.addEventListener('autobazar:auth-changed', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('autobazar:auth-changed', sync)
    }
  }, [])

  const maskedPhone = useMemo(() => {
    const digits = String(user?.phone || '').replace(/\D/g, '').slice(0, 10)
    if (digits.length !== 10) return ''
    return `${digits.slice(0, 2)}******${digits.slice(-2)}`
  }, [user?.phone])

  const openAuth = () => window.dispatchEvent(new Event('autobazar:open-auth'))

  const logout = () => {
    localStorage.removeItem('autobazar_user')
    window.dispatchEvent(new Event('autobazar:auth-changed'))
  }

  const isAuthed = Boolean(user?.verified)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />

      <main className="container mx-auto px-4 py-8 md:py-10">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-3xl bg-white shadow-xl ring-1 ring-slate-900/5 overflow-hidden">
            <div className="px-6 py-6 sm:px-8 sm:py-7 bg-gradient-to-r from-blue-50 to-white border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 flex items-center justify-center">
                  <FaUserCircle className="text-3xl text-primary-blue" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 tracking-tight">
                    Account
                  </h1>
                  <p className="text-sm text-slate-600">
                    Manage your profile and sign-in session.
                  </p>
                </div>
              </div>
            </div>

            {!isAuthed ? (
              <div className="px-6 py-10 sm:px-8">
                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-base font-semibold text-slate-900">
                      Create account / Sign in
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Use your mobile number to verify and access your profile.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openAuth}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-red to-primary-red-end px-5 py-3 font-bold text-white shadow-lg shadow-primary-red/15 hover:brightness-95 transition"
                  >
                    <FaShieldAlt />
                    Continue
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-6 py-8 sm:px-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Mobile number
                    </p>
                    <p className="mt-2 text-lg font-extrabold text-slate-900">
                      +91 {maskedPhone || user?.phone}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Verified login (demo OTP supported)
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Session
                    </p>
                    <p className="mt-2 text-sm text-slate-700">
                      Signed in to AutoBazar on this device.
                    </p>
                    <button
                      type="button"
                      onClick={logout}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 font-bold text-primary-red hover:bg-red-100 transition"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

