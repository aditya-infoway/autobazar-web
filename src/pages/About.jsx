import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import InquirySection from '../components/InquirySection'
import SafeImage from '../components/ui/SafeImage'
import { FaCheckCircle, FaUsers, FaCar, FaShieldAlt, FaAward, FaHandshake } from 'react-icons/fa'

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-primary-red text-white py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-h1-lg md:text-4xl lg:text-5xl font-display font-bold mb-4">About Auto Bazar</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Your trusted partner for finding the perfect vehicle. We connect you with the best deals on two-wheelers, cars, tractors, and electric vehicles.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Mission Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-h1-lg md:text-4xl font-display text-primary-blue mb-6 font-bold">Our Mission</h2>
            <p className="text-body-lg text-gray-700 leading-relaxed mb-4">
              Auto Bazar was founded with a simple mission: to make vehicle buying easier, transparent, and more accessible for everyone. We believe that finding your perfect vehicle shouldn't be complicated.
            </p>
            <p className="text-body-lg text-gray-700 leading-relaxed">
              Whether you're looking for a fuel-efficient bike, a family car, a reliable tractor, or an eco-friendly electric vehicle, we bring together verified listings, expert guidance, and trusted dealership connections in one place.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <SafeImage
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop&q=80"
              alt="Our Mission"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* What We Offer Section */}
        <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-h1-lg md:text-4xl font-display text-primary-blue mb-8 text-center font-bold">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaCar className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">Verified Listings</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Curated listings from trusted dealers and verified sellers across major brands</p>
            </div>
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaShieldAlt className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">Transparent Pricing</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Clear, upfront pricing with no hidden fees. Compare deals side-by-side</p>
            </div>
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaAward className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">Expert Guidance</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Get personalized recommendations based on your needs and budget</p>
            </div>
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaHandshake className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">Trusted Partners</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Connect with authorized dealerships and showrooms near you</p>
            </div>
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaCar className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">EV-First Approach</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Comprehensive electric vehicle listings with up-to-date specifications</p>
            </div>
            <div className="group flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-blue transition-all duration-300 cursor-pointer">
              <FaUsers className="text-4xl mb-4 text-primary-blue group-hover:text-white transition-colors duration-300" />
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">Customer Support</h3>
              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">Dedicated support team to help you throughout your vehicle buying journey</p>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
            <SafeImage
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop&q=80"
              alt="Why Choose Us"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-h1-lg md:text-4xl font-display text-primary-blue mb-6 font-bold">Why Choose Auto Bazar?</h2>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaCheckCircle className="text-primary-blue text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Wide Selection</h3>
                  <p className="text-gray-600">Browse thousands of vehicles from bikes to EVs, all in one place</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <FaCheckCircle className="text-primary-blue text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Easy Comparison</h3>
                  <p className="text-gray-600">Compare multiple vehicles side-by-side to make informed decisions</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <FaCheckCircle className="text-primary-blue text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Best Deals</h3>
                  <p className="text-gray-600">Access exclusive offers and deals from our partner dealerships</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <FaCheckCircle className="text-primary-blue text-2xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Trusted Network</h3>
                  <p className="text-gray-600">Connect with verified sellers and authorized dealerships</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Our Promise Section */}
        <section className="bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
          <h2 className="text-h1-lg md:text-4xl font-display font-bold mb-8 text-center">Our Promise to You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3">Accurate Information</h3>
              <p className="opacity-90">We ensure all vehicle details, specifications, and pricing are accurate and up-to-date</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3">Transparent Process</h3>
              <p className="opacity-90">No hidden fees, no surprises. What you see is what you get</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3">Customer First</h3>
              <p className="opacity-90">Your satisfaction is our priority. We're here to help you find the perfect vehicle</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3">Continuous Support</h3>
              <p className="opacity-90">From browsing to purchase, we support you every step of the way</p>
            </div>
          </div>
        </section>

        {/* Inquiry Section */}
        <InquirySection />
      </main>

      <Footer />
    </div>
  )
}

export default About
