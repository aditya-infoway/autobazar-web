import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaFileContract, FaGavel, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa'

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-primary-red text-white py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <FaFileContract className="text-5xl mx-auto mb-4" />
          <h1 className="text-h1-lg md:text-4xl lg:text-5xl font-display font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Please read these terms carefully before using Auto Bazar. By using our services, you agree to be bound by these terms.
          </p>
          <p className="text-sm mt-4 opacity-75">Last Updated: January 2025</p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
          {/* Acceptance of Terms */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaCheckCircle className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Acceptance of Terms</h2>
            </div>
            <p className="text-body-lg text-gray-700 leading-relaxed mb-4">
              By accessing and using Auto Bazar ("the Website"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
            <p className="text-body-lg text-gray-700 leading-relaxed">
              These Terms and Conditions ("Terms") govern your use of our website and services. We reserve the right to modify these terms at any time, and such modifications shall be effective immediately upon posting.
            </p>
          </section>

          {/* Use of Service */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Use of Service</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Eligibility</h3>
                <p className="text-gray-700">You must be at least 18 years old to use our services. By using Auto Bazar, you represent and warrant that you are of legal age to form a binding contract.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Permitted Use</h3>
                <p className="text-gray-700 mb-2">You may use our website for lawful purposes only. You agree not to:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Use the website in any way that violates any applicable law or regulation</li>
                  <li>Transmit any malicious code, viruses, or harmful data</li>
                  <li>Attempt to gain unauthorized access to any part of the website</li>
                  <li>Interfere with or disrupt the website or servers</li>
                  <li>Copy, modify, or distribute website content without permission</li>
                  <li>Use automated systems to access the website without authorization</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Vehicle Listings */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaExclamationTriangle className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Vehicle Listings and Information</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Accuracy of Information</h3>
                <p className="text-gray-700">
                  While we strive to provide accurate and up-to-date information, vehicle listings, specifications, prices, and availability are provided by third-party dealers and sellers. Auto Bazar does not guarantee the accuracy, completeness, or reliability of any vehicle information displayed on the website.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Price and Availability</h3>
                <p className="text-gray-700">
                  Prices and availability are subject to change without notice. All prices are indicative and may vary based on location, dealer, and other factors. We recommend contacting the dealer directly to confirm current pricing and availability.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Third-Party Listings</h3>
                <p className="text-gray-700">
                  Auto Bazar acts as a platform connecting buyers with sellers and dealerships. We are not a party to any transaction between you and a dealer or seller. All vehicle sales are subject to the terms and conditions of the respective dealer or seller.
                </p>
              </div>
            </div>
          </section>

          {/* User Responsibilities */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">User Responsibilities</h2>
            <p className="text-gray-700 mb-4">As a user of Auto Bazar, you are responsible for:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Verifying all vehicle information, specifications, and pricing before making any purchase decisions</li>
              <li>Conducting your own due diligence on vehicles, dealers, and sellers</li>
              <li>Ensuring that you have the legal right and financial capacity to purchase vehicles</li>
              <li>Maintaining the confidentiality of your account credentials (if applicable)</li>
              <li>Providing accurate and truthful information in inquiries and communications</li>
              <li>Complying with all applicable laws and regulations</li>
            </ul>
          </section>

          {/* Inquiries and Communications */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Inquiries and Communications</h2>
            <div className="space-y-4">
              <p className="text-gray-700">
                When you submit an inquiry through our website, you consent to sharing your contact information with relevant dealers and sellers. These parties may contact you regarding vehicle inquiries, offers, and related services.
              </p>
              <p className="text-gray-700">
                Auto Bazar is not responsible for the content, accuracy, or quality of communications from dealers or sellers. We recommend exercising caution and verifying information independently.
              </p>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              All content on Auto Bazar, including text, graphics, logos, images, software, and design, is the property of Auto Bazar or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.
            </p>
            <p className="text-gray-700">
              You may not reproduce, distribute, modify, create derivative works, publicly display, or otherwise use any content from the website without our prior written permission.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaGavel className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Limitation of Liability</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700">
                <strong>Disclaimer:</strong> Auto Bazar provides the website and services "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, secure, or error-free.
              </p>
              <p className="text-gray-700">
                <strong>Limitation:</strong> To the fullest extent permitted by law, Auto Bazar shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of the website.
              </p>
              <p className="text-gray-700">
                <strong>Vehicle Transactions:</strong> Auto Bazar is not responsible for any transactions between users and dealers or sellers. We do not guarantee the quality, safety, or legality of vehicles listed on our platform.
              </p>
            </div>
          </section>

          {/* Indemnification */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Indemnification</h2>
            <p className="text-gray-700">
              You agree to indemnify, defend, and hold harmless Auto Bazar, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with your use of the website, violation of these Terms, or infringement of any rights of another party.
            </p>
          </section>

          {/* Termination */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Termination</h2>
            <p className="text-gray-700">
              We reserve the right to terminate or suspend your access to the website immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms. Upon termination, your right to use the website will cease immediately.
            </p>
          </section>

          {/* Governing Law */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl md:text-3xl font-display text-primary-blue mb-4">Governing Law</h2>
            <p className="text-gray-700">
              These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the website shall be subject to the exclusive jurisdiction of the courts in India.
            </p>
          </section>

          {/* Changes to Terms */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl md:text-3xl font-display text-primary-blue mb-4">Changes to Terms</h2>
            <p className="text-gray-700">
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>
            <p className="text-gray-700 mt-4">
              By continuing to access or use our website after any revisions become effective, you agree to be bound by the revised terms.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-primary-blue to-primary-red rounded-2xl p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">Contact Us</h2>
            <p className="mb-4 opacity-90">
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <div className="space-y-2">
              <p><strong>Gmail:</strong> autobazar1@gmail.com</p>
              <p><strong>Email:</strong> Support@autobazar.com</p>
              <p><strong>Phone Number:</strong> +91 90815 40775, +91 70691 37473</p>
              <p><strong>Address:</strong> Gujarat, India</p>
              <p><strong>Business Hours:</strong> 24 × 7 Service Available</p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Terms
