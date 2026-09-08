import { useState, useCallback } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const base = import.meta.env.VITE_API_URL ?? ''

export default function Admin() {
  const [key, setKey] = useState(
    () => sessionStorage.getItem('autobazar_admin_key') || ''
  )
  const [leads, setLeads] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchLeads = useCallback(async () => {
    setError('')
    setLoading(true)
    sessionStorage.setItem('autobazar_admin_key', key)
    try {
      const res = await fetch(`${base}/api/admin/leads`, {
        headers: { 'x-admin-key': key },
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Unauthorized')
      setLeads(data.leads || [])
    } catch (e) {
      setError(e.message)
      setLeads([])
    } finally {
      setLoading(false)
    }
  }, [key])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin — Leads</h1>
        <p className="text-sm text-gray-600 mb-6">
          Enter the server <code className="bg-gray-200 px-1 rounded">ADMIN_KEY</code>{' '}
          (default dev: <code className="bg-gray-200 px-1 rounded">dev-admin-key</code>).
        </p>
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Admin key"
            className="rounded-xl border border-gray-200 px-4 py-2 text-sm min-w-[200px]"
          />
          <button
            type="button"
            onClick={fetchLeads}
            disabled={loading}
            className="rounded-xl px-5 py-2 text-sm font-semibold text-white bg-primary-blue disabled:opacity-60"
          >
            {loading ? 'Loading…' : 'Load leads'}
          </button>
        </div>
        {error && <p className="text-sm text-primary-red mb-4">{error}</p>}
        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">When</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                      No leads loaded.
                    </td>
                  </tr>
                ) : (
                  leads.map((row, i) => (
                    <tr key={row._id != null ? String(row._id) : i} className="border-t border-gray-100">
                      <td className="px-4 py-3 font-medium">{row.type}</td>
                      <td className="px-4 py-3">{row.name}</td>
                      <td className="px-4 py-3">{row.phone}</td>
                      <td className="px-4 py-3">{row.city}</td>
                      <td className="px-4 py-3">{row.vehicle || '—'}</td>
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                        {row.createdAt
                          ? new Date(row.createdAt).toLocaleString()
                          : '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
