import { useState } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { FaTimes, FaCheckCircle } from 'react-icons/fa'
import { postLead } from '../utils/api'

export default function GetBestPriceModal({
  open,
  onClose,
  vehicleName,
  vehicleSlug,
  category,
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleClose = () => {
    onClose()
    if (done) {
      setName('')
      setPhone('')
      setCity('')
      setDone(false)
    }
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || phone.replace(/\D/g, '').length !== 10 || !city.trim()) {
      setError('Please fill name, 10-digit phone, and city.')
      return
    }
    setSubmitting(true)
    try {
      await postLead({
        type: 'best_price',
        name: name.trim(),
        phone: phone.replace(/\D/g, ''),
        city: city.trim(),
        vehicle: vehicleName,
        vehicleSlug: vehicleSlug || '',
        category: category || '',
      })
      setDone(true)
    } catch (err) {
      setError(err.message || 'Could not submit. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      transition
      className="relative z-[90]"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm duration-200 ease-out data-[closed]:opacity-0"
      />
      <div className="fixed inset-0 flex items-end justify-center p-0 sm:items-center sm:p-4">
        <DialogPanel
          transition
          className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-gray-100 bg-white shadow-2xl duration-200 ease-out data-[closed]:translate-y-4 data-[closed]:opacity-0 sm:max-w-md sm:rounded-2xl sm:data-[closed]:translate-y-0 sm:data-[closed]:scale-95"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/95 px-6 py-4 backdrop-blur">
            <DialogTitle className="font-heading text-lg font-bold text-ink">
              Get best price
            </DialogTitle>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Close"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-6">
            {done ? (
              <div className="py-4 text-center">
                <FaCheckCircle className="mx-auto mb-4 text-5xl text-emerald-500" />
                <p className="mb-2 text-lg font-semibold text-gray-900">Thank you!</p>
                <p className="mb-6 text-sm text-gray-600">
                  Our advisor will call you shortly for{' '}
                  <span className="font-semibold text-primary-blue">{vehicleName}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3 font-semibold text-white shadow-md"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="mb-4 text-sm text-gray-600">
                  Vehicle:{' '}
                  <span className="font-semibold text-gray-900">{vehicleName}</span>
                </p>
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                      Full name
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                      Phone
                    </label>
                    <input
                      required
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      maxLength={14}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                      placeholder="10-digit mobile"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                      City
                    </label>
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                      placeholder="Your city"
                    />
                  </div>
                  {error && (
                    <p className="text-sm font-medium text-primary-red">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-gradient-to-r from-primary-red to-primary-red-end py-3.5 font-semibold text-white shadow-lg disabled:opacity-60"
                  >
                    {submitting ? 'Submitting…' : 'Get best price'}
                  </button>
                </form>
              </>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
