import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from '@headlessui/react'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import {
  FaCar,
  FaCalculator,
  FaFileAlt,
  FaCheckCircle,
  FaChevronDown,
} from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FinanceSubNav from '../components/finance/FinanceSubNav'
import { postLead } from '../utils/api'

const rates = [
  { bank: 'HDFC Bank', min: 8.7, max: 10.5, tenure: 'Up to 7 years' },
  { bank: 'ICICI Bank', min: 8.85, max: 10.75, tenure: 'Up to 7 years' },
  { bank: 'SBI', min: 8.65, max: 10.2, tenure: 'Up to 7 years' },
  { bank: 'Axis Bank', min: 8.95, max: 11.0, tenure: 'Up to 7 years' },
]

const compareRows = [
  { feature: 'Interest', us: 'Low, partner-negotiated', them: 'Often higher' },
  { feature: 'Process', us: 'Fast, digital-first', them: 'Slower paperwork' },
  { feature: 'Transparency', us: 'EMI breakdown upfront', them: 'Hidden fees risk' },
  { feature: 'Support', us: 'Dedicated AutoBazar desk', them: 'Generic call center' },
]

const faqs = [
  {
    q: 'What documents do I need for a car loan?',
    a: 'Typically PAN, Aadhaar, income proof (salary slips or ITR), bank statements, and vehicle proforma. Our team confirms based on lender.',
  },
  {
    q: 'Can I get 100% funding?',
    a: 'Most lenders finance up to 85-90% of on-road price. Exact LTV depends on profile and vehicle.',
  },
  {
    q: 'How long does approval take?',
    a: 'Many profiles get in-principle approval within 24-48 hours after complete documents.',
  },
]

export default function Finance() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    income: '',
    employment: 'salaried',
  })
  const [status, setStatus] = useState({ ok: false, err: '' })
  const [loading, setLoading] = useState(false)

  const submitEligibility = async (e) => {
    e.preventDefault()
    setStatus({ ok: false, err: '' })
    if (form.phone.replace(/\D/g, '').length !== 10) {
      setStatus({ ok: false, err: 'Enter a valid 10-digit phone number.' })
      return
    }
    setLoading(true)
    try {
      await postLead({
        type: 'finance_eligibility',
        name: form.name.trim(),
        phone: form.phone.replace(/\D/g, ''),
        city: form.city.trim(),
        meta: { monthlyIncome: form.income, employment: form.employment },
      })
      setStatus({ ok: true, err: '' })
      setForm({
        name: '',
        phone: '',
        city: '',
        income: '',
        employment: 'salaried',
      })
    } catch (err) {
      setStatus({ ok: false, err: err.message || 'Submit failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-primary-light/30 to-slate-50 pb-24 lg:pb-10">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <FinanceSubNav />

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink to-zinc-800 px-6 py-12 text-white shadow-2xl md:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-blue/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Finance
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-5xl">
              Get car loan easily
            </h1>
            <p className="mt-4 text-base text-white/80 md:text-lg">
              Check EMI, eligibility, and partner rates in minutes. Built for speed
              and clarity - better than typical aggregators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/finance/emi-calculator"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
              >
                Check EMI
              </Link>
              <Link
                to="/finance/loan-eligibility"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Loan eligibility
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <TabGroup>
            <TabList className="flex flex-wrap gap-2 rounded-2xl bg-slate-100/80 p-1.5">
              {['Why AutoBazar', 'Partner rates', 'Quick apply'].map((label) => (
                <Tab
                  key={label}
                  className="rounded-xl px-4 py-2.5 text-sm font-bold text-gray-600 focus:outline-none data-[selected]:bg-white data-[selected]:text-primary-blue data-[selected]:shadow-md"
                >
                  {label}
                </Tab>
              ))}
            </TabList>
            <TabPanels className="mt-8">
              <TabPanel className="space-y-10 focus:outline-none">
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    { t: 'Low interest', d: 'Partner banks compete for your profile.' },
                    { t: 'Quick approval', d: 'Digital journey with human support.' },
                    { t: '100% digital', d: 'Upload docs, track status, e-sign where allowed.' },
                  ].map((x) => (
                    <div
                      key={x.t}
                      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                    >
                      <FaCheckCircle className="text-2xl text-primary-blue" />
                      <h3 className="mt-3 font-heading font-bold text-ink">{x.t}</h3>
                      <p className="mt-2 text-sm text-gray-600">{x.d}</p>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
                  <div className="border-b border-gray-100 bg-primary-light/50 px-6 py-4">
                    <h2 className="font-heading text-xl font-bold text-ink">
                      AutoBazar vs others
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[480px] text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-left text-gray-600">
                          <th className="px-6 py-3 font-semibold">Feature</th>
                          <th className="px-6 py-3 font-semibold text-primary-blue">AutoBazar</th>
                          <th className="px-6 py-3 font-semibold">Others</th>
                        </tr>
                      </thead>
                      <tbody>
                        {compareRows.map((row) => (
                          <tr key={row.feature} className="border-t border-gray-100">
                            <td className="px-6 py-4 font-medium text-ink">{row.feature}</td>
                            <td className="px-6 py-4 font-semibold text-primary-blue">{row.us}</td>
                            <td className="px-6 py-4 text-gray-600">{row.them}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="mb-6 font-heading text-2xl font-bold text-ink">
                    How it works
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { icon: FaCar, t: 'Select car', d: 'Pick model from listings' },
                      { icon: FaCalculator, t: 'Check EMI', d: 'Use our calculator' },
                      { icon: FaFileAlt, t: 'Apply loan', d: 'Share documents' },
                      { icon: FaCheckCircle, t: 'Get approval', d: 'Drive away happy' },
                    ].map((s, i) => (
                      <div
                        key={s.t}
                        className="relative rounded-2xl border border-gray-100 bg-white p-5 shadow-md"
                      >
                        <span className="absolute -top-2 -left-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary-blue text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <s.icon className="mt-2 text-2xl text-primary-blue" />
                        <h3 className="mt-3 font-bold text-ink">{s.t}</h3>
                        <p className="mt-1 text-xs text-gray-600">{s.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabPanel>

              <TabPanel className="focus:outline-none">
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-left text-gray-600">
                          <th className="px-6 py-3 font-semibold">Lender</th>
                          <th className="px-6 py-3 font-semibold">From (% p.a.)</th>
                          <th className="px-6 py-3 font-semibold">Typical range</th>
                          <th className="px-6 py-3 font-semibold">Tenure</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rates.map((r) => (
                          <tr key={r.bank} className="border-t border-gray-100 hover:bg-primary-light/20">
                            <td className="px-6 py-4 font-semibold text-ink">{r.bank}</td>
                            <td className="px-6 py-4 font-bold text-primary-blue">{r.min}%</td>
                            <td className="px-6 py-4 text-gray-700">
                              {r.min}% - {r.max}%
                            </td>
                            <td className="px-6 py-4 text-gray-600">{r.tenure}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </TabPanel>

              <TabPanel className="focus:outline-none">
                <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-lg">
                  <p className="text-gray-600">
                    One short form - our finance desk calls with tailored options.
                  </p>
                  <a
                    href="#lead"
                    className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end px-6 py-3 text-sm font-semibold text-white shadow-lg"
                  >
                    Scroll to form
                  </a>
                </div>
              </TabPanel>
            </TabPanels>
          </TabGroup>
        </section>

        <section className="mt-16">
          <h2 className="mb-6 font-heading text-2xl font-bold text-ink">FAQ</h2>
          <div className="space-y-2">
            {faqs.map((item) => (
              <Disclosure key={item.q} as="div" className="group rounded-2xl border border-gray-100 bg-white shadow-sm">
                <DisclosureButton className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue">
                  {item.q}
                  <FaChevronDown className="text-sm text-gray-500 transition group-data-[open]:rotate-180" />
                </DisclosureButton>
                <DisclosurePanel
                  transition
                  className="border-t border-gray-100 px-5 pb-4 pt-2 text-sm text-gray-600 data-[closed]:opacity-0"
                >
                  {item.a}
                </DisclosurePanel>
              </Disclosure>
            ))}
          </div>
        </section>

        <section id="lead" className="mt-16 scroll-mt-24">
          <div className="mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-6 shadow-xl md:p-8">
            <h2 className="font-heading text-2xl font-bold text-ink">Get a callback</h2>
            <p className="mt-2 text-sm text-gray-600">
              Share details - we will contact you with loan options.
            </p>
            <form onSubmit={submitEligibility} className="mt-6 space-y-4">
              <input
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
              />
              <input
                required
                type="tel"
                placeholder="Mobile number"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
              />
              <input
                required
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
              />
              <input
                required
                placeholder="Monthly income (Rs)"
                value={form.income}
                onChange={(e) => setForm((f) => ({ ...f, income: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
              />
              <select
                value={form.employment}
                onChange={(e) => setForm((f) => ({ ...f, employment: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
              >
                <option value="salaried">Salaried</option>
                <option value="self_employed">Self employed</option>
                <option value="business">Business</option>
              </select>
              {status.err && (
                <p className="text-sm font-medium text-primary-red">{status.err}</p>
              )}
              {status.ok && (
                <p className="text-sm font-semibold text-emerald-600">Thanks! We will contact you shortly.</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-primary-blue to-primary-blue-end py-3.5 font-semibold text-white shadow-lg disabled:opacity-60"
              >
                {loading ? 'Submitting…' : 'Get a callback'}
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
