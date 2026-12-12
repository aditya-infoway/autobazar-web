import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleType: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! We will contact you soon.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      vehicleType: '',
      message: '',
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Header />

      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">
        {/* Matched Navy Hero Banner */}
        <section
          className="relative min-h-[240px] sm:min-h-[260px] overflow-hidden rounded-2xl sm:rounded-3xl border border-[#091B33] px-6 py-9 sm:px-10 sm:py-11 shadow-md mb-8 flex flex-col justify-center text-white"
          style={{
            background:
              'linear-gradient(135deg, #091B33 0%, #0F294A 60%, #1E7FB0 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10"
          />

          <div className="relative max-w-3xl">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] sm:text-xs font-bold tracking-wider text-white"
              style={{ backgroundColor: 'rgba(255,255,255,0.14)' }}
            >
              CONTACT US
            </span>

            <h1 className="mt-3.5 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Get in touch with{' '}
              <span className="text-slate-200">Auto Bazar</span>
            </h1>

            <p className="mt-3 max-w-2xl text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
              Have a question or inquiry about Cars, Bikes, Tractors, or EVs?
              We&apos;re here 24 × 7 to help you find the right vehicle.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl text-[#0F294A] mb-6 font-display font-bold">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:border-[#1E7FB0] focus:ring-2 focus:ring-[#1E7FB0]/20 focus:outline-none transition"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:border-[#1E7FB0] focus:ring-2 focus:ring-[#1E7FB0]/20 focus:outline-none transition"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:border-[#1E7FB0] focus:ring-2 focus:ring-[#1E7FB0]/20 focus:outline-none transition"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">
                  Vehicle Type
                </label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:border-[#1E7FB0] focus:ring-2 focus:ring-[#1E7FB0]/20 focus:outline-none transition bg-white"
                >
                  <option value="">Select vehicle type</option>
                  <option value="Bike">Bike</option>
                  <option value="Car">Car</option>
                  <option value="Tractor">Tractor</option>
                  <option value="EV">EV</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:border-[#1E7FB0] focus:ring-2 focus:ring-[#1E7FB0]/20 focus:outline-none transition"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0F294A] hover:bg-[#1E7FB0] text-white text-base py-3.5 font-bold shadow-sm transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-2xl text-[#0F294A] mb-6 font-display font-bold">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#0F294A] rounded-full flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F294A] mb-1">
                      Phone Number
                    </h3>
                    <p className="text-sm text-slate-600">+91 90815 40775</p>
                    <p className="text-sm text-slate-600">+91 70691 37473</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#1E7FB0] rounded-full flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F294A] mb-1">Email</h3>
                    <p className="text-sm text-slate-600">autobazar1@gmail.com</p>
                    <p className="text-sm text-slate-600">Support@autobazar.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#0F294A] rounded-full flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F294A] mb-1">Address</h3>
                    <p className="text-sm text-slate-600">Gujarat, India</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#1E7FB0] rounded-full flex items-center justify-center flex-shrink-0">
                    <FaClock className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F294A] mb-1">
                      Business Hours
                    </h3>
                    <p className="text-sm text-slate-600">
                      24 × 7 Service Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h3 className="text-xl text-[#0F294A] mb-4 font-display font-bold">
                Find Us
              </h3>
              <div className="w-full h-64 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center">
                <p className="text-sm text-slate-500">Map Integration</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Contact