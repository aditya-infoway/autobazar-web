import { useState } from 'react'
import { FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa'
import SectionHeading from './ui/SectionHeading'

const InquirySection = () => {
  const [inquiryData, setInquiryData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleInterest: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you ${inquiryData.name}! Your inquiry has been submitted. We will contact you soon.`)
    setInquiryData({
      name: '',
      phone: '',
      email: '',
      vehicleInterest: '',
      message: ''
    })
  }

  const handleChange = (e) => {
    setInquiryData({
      ...inquiryData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section className="py-8 md:py-12 my-6 md:my-8 px-3 sm:px-4">
      <div className="mx-auto max-w-7xl bg-primary-red rounded-2xl">
        <div className="px-4 py-8 md:px-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Information */}
            <div className="text-white">
              <SectionHeading className="!text-white mb-3">Generate Your Inquiry</SectionHeading>
              <p className="text-body-lg mb-6 opacity-90">
                Looking for a specific vehicle? Fill out our quick inquiry form and our team will get back to you with the best options and deals.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaPhone className="text-xl transform scale-x-[-1] rotate-[0deg]" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone Number</p>
                    <p className="text-sm opacity-90">+91 90815 40775</p>
                    <p className="text-sm opacity-90">+91 70691 37473</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaWhatsapp className="text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-sm opacity-90">+91 90815 40775</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Gmail</p>
                    <p className="text-sm opacity-90">autobazar1@gmail.com</p>
                    <p className="text-sm opacity-90">Support@autobazar.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Inquiry Form */}
            <div className="rounded-xl shadow-2xl ">
              <div className='bg-[#003399] p-6 md:p-8 md:pb-1 rounded-t-xl'>
                <h3 className="md:text-xl text-lg text-white md:mb-5 mb-0 font-display">Quick Inquiry</h3>
              </div>
              <div className='bg-white p-6 md:p-8 rounded-b-xl'>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={inquiryData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-blue focus:outline-none"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={inquiryData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-blue focus:outline-none"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      value={inquiryData.email}
                      onChange={handleChange}
                      required
                      placeholder="Email Address"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-blue focus:outline-none"
                    />
                  </div>

                  <div>
                    <select
                      name="vehicleInterest"
                      value={inquiryData.vehicleInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-blue focus:outline-none"
                    >
                      <option value="">Select Vehicle Interest</option>
                      <option value="Bike">Bike</option>
                      <option value="Car">Car</option>
                      <option value="Tractor">Tractor</option>
                      <option value="EV">EV</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={inquiryData.message}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Your Message (Optional)"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-blue focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-secondary text-lg py-3 font-bold"
                  >
                    Submit Inquiry
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default InquirySection

