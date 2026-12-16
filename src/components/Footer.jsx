import { useState } from 'react'
import { Link } from 'react-router-dom'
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

const SECTION_IMAGES = ['/img/footer.png', '/img/vehicles/footer.png', '/footer.png']

function SectionImage() {
  const [index, setIndex] = useState(0)
  if (index >= SECTION_IMAGES.length) return null

  return (
    <div className="h-44 sm:h-72 lg:h-[30rem]">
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
  return (
    <>
      {/* Find Your Perfect Vehicle Section */}
      <section className="bg-[#EFF6FF] py-7 sm:py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <Link to="/" className="mb-3 flex items-center space-x-2 sm:mb-4">
                <SafeImage
                  src="/logo.png"
                  alt="Auto Bazar"
                  fallbackSrc={LOGO_IMAGE_FALLBACK}
                  loading="eager"
                  className="h-9 w-auto sm:h-12 md:h-14"
                />
              </Link>

              <h2 className="font-poppins text-lg font-extrabold leading-tight text-[#003399] sm:text-4xl md:text-7xl">
                Find Your
                <br />
                Perfect Vehicle
              </h2>

              <p className="mt-2.5 text-xs font-semibold text-primary-red sm:mt-6 sm:text-xl">
                Cars • Bikes • EVs • Tractors
              </p>

              <p className="mt-2.5 max-w-2xl text-[11px] leading-relaxed text-slate-600 sm:mt-6 sm:text-lg sm:leading-7">
                Trusted by thousands across India. Compare brands,
                discover the best deals, and connect with verified
                dealers—all in one place.
              </p>

              <button
                type="button"
                className="mt-5 flex items-center gap-1.5 rounded-lg bg-primary-red px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 sm:mt-10 sm:gap-2 sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                Explore Vehicles <FaChevronRight className="text-[10px] sm:text-sm" />
              </button>
            </div>

            <SectionImage />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 pb-0 text-gray-300 lg:pb-0">
        <div className="container mx-auto px-4 py-6 sm:px-6 sm:py-8 md:py-12">
          {/* 2 columns per row on phone, 4 columns on desktop */}
          <div className="mb-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 md:mb-8 md:gap-8 lg:grid-cols-4">
            {/* Company Info */}
            <div>
              <Link to="/" className="mb-2.5 flex items-center space-x-2 sm:mb-4">
                <SafeImage
                  src="/logo.png"
                  alt="Auto Bazar"
                  fallbackSrc={LOGO_IMAGE_FALLBACK}
                  loading="eager"
                  className="h-8 w-auto sm:h-12 md:h-14"
                />
              </Link>

              <p className="mb-3 text-[10px] leading-relaxed text-gray-400 sm:mb-4 sm:text-sm">
                Your trusted partner for finding the perfect vehicle. Explore the best deals on two-wheelers, cars, tractors, and electric vehicles.
              </p>

              <div className="flex space-x-2 sm:space-x-4">
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-800 text-xs transition-colors hover:bg-primary-blue sm:h-10 sm:w-10 sm:text-base"
                >
                  <FaFacebook />
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-800 text-xs transition-colors hover:bg-primary-blue sm:h-10 sm:w-10 sm:text-base"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-800 text-xs transition-colors hover:bg-primary-blue sm:h-10 sm:w-10 sm:text-base"
                >
                  <FaInstagram />
                </a>
                <a
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-800 text-xs transition-colors hover:bg-primary-blue sm:h-10 sm:w-10 sm:text-base"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display mb-2.5 text-xs font-bold text-white sm:mb-4 sm:text-base">
                Quick Links
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li>
                  <Link to="/" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/brands" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Brands
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/service-centers" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Service Centers
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-display mb-2.5 text-xs font-bold text-white sm:mb-4 sm:text-base">
                Categories
              </h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li>
                  <Link to="/vehicles?type=Bike" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Bike
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles?type=Car" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Car
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles?type=Tractor" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Tractor
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles?type=EV" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    EV
                  </Link>
                </li>
                <li>
                  <Link to="/categories" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Used Vehicles
                  </Link>
                </li>
                <li>
                  <Link to="/vehicles" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                    Compare Vehicles
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display mb-2.5 text-xs font-bold text-white sm:mb-4 sm:text-base">
                Contact Us
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <FaPhone className="mt-0.5 shrink-0 rotate-90 text-[10px] text-primary-blue sm:mt-1 sm:text-sm" />
                  <div className="flex flex-col">
                    <span className="text-[10px] sm:text-sm">+91 90815 40775</span>
                    <span className="text-[10px] sm:text-sm">+91 70691 37473</span>
                  </div>
                </li>

                <li className="flex items-start space-x-2 sm:space-x-3">
                  <FaEnvelope className="mt-0.5 shrink-0 text-[10px] text-primary-blue sm:mt-1 sm:text-sm" />
                  <div className="flex min-w-0 flex-col break-all">
                    <span className="text-[10px] sm:text-sm">autobazar1@gmail.com</span>
                    <span className="text-[10px] sm:text-sm">Support@autobazar.com</span>
                  </div>
                </li>

                <li className="flex items-start space-x-2 sm:space-x-3">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[10px] text-primary-blue sm:mt-1 sm:text-sm" />
                  <span className="text-[10px] sm:text-sm">Gujarat, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-5 border-t border-gray-800 pt-4 sm:mt-8 sm:pt-8">
            <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
              <p className="text-[10px] text-gray-400 sm:text-sm">
                © 2026 Auto Bazar. All rights reserved.
              </p>

              <div className="flex space-x-4 sm:space-x-6">
                <Link to="/privacy" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                  Privacy
                </Link>
                <Link to="/terms" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                  Terms
                </Link>
                <Link to="/sitemap" className="text-[10px] transition-colors hover:text-primary-blue sm:text-sm">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer