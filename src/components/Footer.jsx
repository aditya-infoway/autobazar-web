import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import SafeImage from './ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronRight,
} from 'react-icons/fa'

// Your picture for the empty space next to "Find Your Perfect Vehicle".
// It looks for footer.png in these places, in order, and uses the first one that exists.
const SECTION_IMAGES = ['/img/footer.png', '/img/vehicles/footer.png', '/footer.png']

function SectionImage() {
  const [index, setIndex] = useState(0)
  if (index >= SECTION_IMAGES.length) return null

  return (
    <div className="h-56 sm:h-72 lg:h-[30rem]">
      <img
        src={SECTION_IMAGES[index]}
        alt="Cars, bikes, EVs and tractors on Auto Bazar"
        loading="lazy"
        className="h-full w-full object-contain object-center"
        onError={() => setIndex((i) => i + 1)}
      />
    </div>
  )
}

const Footer = () => {
  if (Capacitor.isNativePlatform()) return null

  return (
    <>
      {/* Find Your Perfect Vehicle Section */}
      <section className="bg-[#EFF6FF] py-12 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <SafeImage
                  src="/logo.png"
                  alt="Auto Bazar"
                  fallbackSrc={LOGO_IMAGE_FALLBACK}
                  loading="eager"
                  className="h-12 md:h-14 w-auto"
                />
              </Link>

              <h2 className="font-poppins font-extrabold leading-tight text-4xl md:text-7xl text-[#003399]">
                Find Your
                <br />
                Perfect Vehicle
              </h2>

              <p className="mt-6 text-xl font-semibold text-primary-red">
                Cars • Bikes • EVs • Tractors
              </p>

              <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-7">
                Trusted by thousands across India. Compare brands,
                discover the best deals, and connect with verified
                dealers—all in one place.
              </p>

              <button
                type="button"
                className="mt-10 bg-primary-red flex gap-2 items-center hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Explore Vehicles <FaChevronRight size={14} />
              </button>
            </div>

            {/* Picture on the right (below the text on phones and tablets; collapses cleanly if missing) */}
            <SectionImage />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 pb-20 lg:pb-0">
        <div className="container mx-auto px-6 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">

            {/* Company Info */}
            <div className="md:col-span-2 lg:col-span-1">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <SafeImage
                  src="/logo.png"
                  alt="Auto Bazar"
                  fallbackSrc={LOGO_IMAGE_FALLBACK}
                  loading="eager"
                  className="h-12 md:h-14 w-auto"
                />
              </Link>

              <p className="text-body mb-4">
                Your trusted partner for finding the perfect vehicle. Explore the best deals on two-wheelers, cars, tractors, and electric vehicles.
              </p>

              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-colors">
                  <FaFacebook />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-colors">
                  <FaTwitter />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-colors">
                  <FaInstagram />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-blue transition-colors">
                  <FaLinkedin />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-h3-lg text-white mb-4 font-display">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-body hover:text-primary-blue transition-colors">Home</Link></li>
                <li><Link to="/brands" className="text-body hover:text-primary-blue transition-colors">Brands</Link></li>
                <li><Link to="/categories" className="text-body hover:text-primary-blue transition-colors">Categories</Link></li>
                <li><Link to="/service-centers" className="text-body hover:text-primary-blue transition-colors">Service Centers</Link></li>
                <li><Link to="/contact" className="text-body hover:text-primary-blue transition-colors">Contact Us</Link></li>
                <li><Link to="/about" className="text-body hover:text-primary-blue transition-colors">About Us</Link></li>
                <li><Link to="/privacy" className="text-body hover:text-primary-blue transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-body hover:text-primary-blue transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-h3-lg text-white mb-4 font-display">Categories</h3>
              <ul className="space-y-2">
                <li><Link to="/vehicles?type=Bike" className="text-body hover:text-primary-blue transition-colors">Bike</Link></li>
                <li><Link to="/vehicles?type=Car" className="text-body hover:text-primary-blue transition-colors">Car</Link></li>
                <li><Link to="/vehicles?type=Tractor" className="text-body hover:text-primary-blue transition-colors">Tractor</Link></li>
                <li><Link to="/vehicles?type=EV" className="text-body hover:text-primary-blue transition-colors">EV</Link></li>
                <li><Link to="/categories" className="text-body hover:text-primary-blue transition-colors">Used Vehicles</Link></li>
                <li><Link to="/vehicles" className="text-body hover:text-primary-blue transition-colors">Compare Vehicles</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-h3-lg text-white mb-4 font-display">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <FaPhone className="text-primary-blue mt-1 transform rotate-90" />
                  <div className="flex flex-col">
                    <span className="text-body">+91 90815 40775</span>
                    <span className="text-body">+91 70691 37473</span>
                  </div>
                </li>

                <li className="flex items-start space-x-3">
                  <FaEnvelope className="text-primary-blue mt-1" />
                  <div className="flex flex-col">
                    <span className="text-body">autobazar1@gmail.com</span>
                    <span className="text-body">Support@autobazar.com</span>
                  </div>
                </li>

                <li className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-primary-blue mt-1" />
                  <span className="text-body">Gujarat, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-body mb-4 md:mb-0">
                © 2026 Auto Bazar. All rights reserved.
              </p>

              <div className="flex space-x-6">
                <Link to="/privacy" className="text-body hover:text-primary-blue transition-colors">Privacy</Link>
                <Link to="/terms" className="text-body hover:text-primary-blue transition-colors">Terms</Link>
                <Link to="/sitemap" className="text-body hover:text-primary-blue transition-colors">Sitemap</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer