import { useState, useEffect, useRef } from 'react'
import { FaChevronDown, FaQuestionCircle, FaHeadset, FaFileAlt, FaComments, FaPhone, FaChevronRight } from 'react-icons/fa'
import PageHeading from './ui/PageHeading'
import SectionHeading from './ui/SectionHeading'

const HelpSection = () => {
  const [openFaq, setOpenFaq] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const sliderRef = useRef(null)

  const faqs = [
    {
      question: 'How do I search for a vehicle?',
      answer: 'You can search for vehicles by brand, category, price range, or use our advanced filters. Simply navigate to the Vehicles page and use the search and filter options.'
    },
    {
      question: 'Can I compare different vehicles?',
      answer: 'Yes! You can compare up to 4 vehicles side by side. Click on the "Compare" button on any vehicle detail page to add it to your comparison list.'
    },
    {
      question: 'How do I get the best price?',
      answer: 'Click on "Get Best Price" button on any vehicle detail page. Fill in your details and our dealers will contact you with the best offers and discounts available.'
    },
    {
      question: 'What information do I need to book a test drive?',
      answer: 'You need to provide your name, phone number, email, preferred date and time, and location. Our dealer will confirm the test drive appointment with you.'
    },
    {
      question: 'Are the prices shown on-road prices?',
      answer: 'The prices shown are ex-showroom prices. For on-road prices including taxes, insurance, and registration, click on "Get On Road Price" on any vehicle detail page.'
    },
    {
      question: 'How can I contact a dealer?',
      answer: 'You can contact dealers directly through the contact information provided on each vehicle detail page, or request a callback by clicking "Request Callback" button.'
    }
  ]

  const helpOptions = [
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Get instant help from our support team',
      action: 'Chat Now'
    },
    {
      icon: FaFileAlt,
      title: 'Buying Guide',
      description: 'Learn how to buy your perfect vehicle',
      action: 'Read Guide'
    },
    {
      icon: FaComments,
      title: 'Community Forum',
      description: 'Connect with other vehicle enthusiasts',
      action: 'Join Forum'
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      description: 'Speak directly with our experts',
      action: '+91 90815 40775',
      rotate: true
    }
  ]

  useEffect(() => {
    if (sliderRef.current) {
      const container = sliderRef.current
      const items = container.children
      if (items[currentIndex]) {
        const itemWidth = items[currentIndex].offsetWidth
        const gap = parseInt(window.getComputedStyle(container).gap) || 12
        container.scrollTo({
          left: currentIndex * (itemWidth + gap),
          behavior: 'smooth'
        })
      }
    }
  }, [currentIndex])

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto select-none overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <SectionHeading className="mb-4 text-3xl md:text-4xl">Need Help?</SectionHeading>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions or get in touch with our support team
          </p>
        </div>

        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-16">
          <div
            ref={sliderRef}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 overflow-x-auto sm:overflow-x-hidden scrollbar-hide w-full pb-2 touch-pan-x"
          >
            {helpOptions.map((option, index) => {
              const Icon = option.icon
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 text-center group cursor-pointer border-2 border-transparent hover:border-primary-blue w-[calc(50vw-22px)] sm:w-auto shrink-0"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-blue rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-red transition-colors">
                    <Icon className={`text-xl sm:text-2xl text-white ${option.rotate ? 'transform scale-x-[-1] rotate-[10deg]' : ''}`} />
                  </div>
                  <h3 className="text-sm sm:text-xl text-gray-800 mb-2 font-semibold line-clamp-1">{option.title}</h3>
                  <p className="text-[11px] sm:text-sm text-gray-600 mb-4 line-clamp-2 h-8 sm:h-auto">{option.description}</p>
                  <button className="text-xs sm:text-sm text-primary-blue font-semibold hover:text-primary-red transition-colors flex gap-2 justify-center items-center mx-auto w-full">
                    {option.action} <FaChevronRight/>
                  </button>
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-2 mt-4 sm:hidden">
            {Array.from({ length: helpOptions.length - 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-6 bg-primary-blue' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="w-full h-[320px] md:h-[450px] lg:h-[540px]">
            <img
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80"
              alt="Customer support services"
              className="w-full h-full object-cover rounded-2xl shadow-lg border border-gray-100"
            />
          </div>

          <div className="w-full">
            <div className="flex items-center mb-6 justify-start">
              <FaQuestionCircle className="text-3xl text-primary-blue mr-3" />
              <h3 className="text-2xl text-primary-blue font-display font-bold">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border-2 border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                    <FaChevronDown
                      className={`text-primary-blue transition-transform duration-300 flex-shrink-0 ${
                        openFaq === index ? 'transform rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HelpSection
