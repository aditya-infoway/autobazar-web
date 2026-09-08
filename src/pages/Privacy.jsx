import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaShieldAlt, FaLock, FaUserShield, FaEye, FaDatabase } from 'react-icons/fa'

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-primary-red text-white py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <FaShieldAlt className="text-5xl mx-auto mb-4" />
          <h1 className="text-h1-lg md:text-4xl lg:text-5xl font-display font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
          <p className="text-sm mt-4 opacity-75">Last Updated: January 2025</p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
          {/* Introduction */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Introduction</h2>
            <p className="text-body-lg text-gray-700 leading-relaxed mb-4">
              At Auto Bazar, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
            <p className="text-body-lg text-gray-700 leading-relaxed">
              By using Auto Bazar, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaDatabase className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Information We Collect</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Information</h3>
                <p className="text-gray-700 mb-2">We may collect personal information that you provide directly to us, including:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Name and contact information (email address, phone number)</li>
                  <li>Location data (city, state, postal code)</li>
                  <li>Vehicle preferences and search history</li>
                  <li>Inquiry and communication records</li>
                  <li>Account credentials (if you create an account)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Automatically Collected Information</h3>
                <p className="text-gray-700 mb-2">When you visit our website, we automatically collect certain information:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on pages</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaEye className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">How We Use Your Information</h2>
            </div>
            <p className="text-gray-700 mb-4">We use the information we collect for various purposes:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>To provide, maintain, and improve our services</li>
              <li>To personalize your experience and show relevant vehicle listings</li>
              <li>To process your inquiries and connect you with dealerships</li>
              <li>To send you updates, offers, and promotional materials (with your consent)</li>
              <li>To analyze usage patterns and improve website functionality</li>
              <li>To detect, prevent, and address technical issues</li>
              <li>To comply with legal obligations and protect our rights</li>
            </ul>
          </section>

          {/* Data Sharing */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaUserShield className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Data Sharing and Disclosure</h2>
            </div>
            <p className="text-gray-700 mb-4">We do not sell your personal information. We may share your information in the following circumstances:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li><strong>With Dealerships:</strong> When you submit an inquiry, we share your contact information with relevant dealerships to help you find vehicles</li>
              <li><strong>Service Providers:</strong> We may share data with trusted third-party service providers who assist in operating our website</li>
              <li><strong>Legal Requirements:</strong> We may disclose information if required by law or to protect our rights and safety</li>
              <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets, your information may be transferred</li>
            </ul>
          </section>

          {/* Cookies */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center space-x-3 mb-4">
              <FaLock className="text-primary-blue text-2xl" />
              <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue font-bold">Cookies and Tracking</h2>
            </div>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device that help us:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Remember your preferences and settings</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Provide personalized content and recommendations</li>
              <li>Improve website performance and functionality</li>
            </ul>
            <p className="text-gray-700 mt-4">
              You can control cookies through your browser settings. However, disabling cookies may limit some website features.
            </p>
          </section>

          {/* Data Security */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
            <p className="text-gray-700">
              While we strive to protect your personal information, we cannot guarantee absolute security. You use our services at your own risk.
            </p>
          </section>

          {/* Your Rights */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Your Rights</h2>
            <p className="text-gray-700 mb-4">You have the right to:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Access and receive a copy of your personal data</li>
              <li>Request correction of inaccurate or incomplete information</li>
              <li>Request deletion of your personal data</li>
              <li>Object to processing of your personal data</li>
              <li>Request restriction of processing</li>
              <li>Withdraw consent at any time (where applicable)</li>
              <li>Opt-out of marketing communications</li>
            </ul>
            <p className="text-gray-700 mt-4">
              To exercise these rights, please contact us at <a href="mailto:privacy@autobazar.com" className="text-primary-blue hover:underline">privacy@autobazar.com</a>
            </p>
          </section>

          {/* Children's Privacy */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Children's Privacy</h2>
            <p className="text-gray-700">
              Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>
          </section>

          {/* Changes to Policy */}
          <section className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-h2-lg md:text-3xl font-display text-primary-blue mb-4 font-bold">Changes to This Privacy Policy</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-primary-blue to-primary-red rounded-2xl p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">Contact Us</h2>
            <p className="mb-4 opacity-90">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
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

export default Privacy
