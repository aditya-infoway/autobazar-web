import {
  FaArrowRight,
  FaStar,
  FaCarSide,
  FaRupeeSign,
  FaUserTie,
  FaCreditCard,
} from 'react-icons/fa'

const BrandSection = () => {
  const features = [
    {
      title: 'Wide Selection',
      description: 'Browse through hundreds of vehicles from top brands',
      icon: FaCarSide,
      color: 'primary-blue'
    },
    {
      title: 'Best Prices',
      description: 'Competitive pricing with exclusive deals and offers',
      icon: FaRupeeSign,
      color: 'primary-red'
    },
    {
      title: 'Expert Guidance',
      description: 'Get expert advice from our experienced team',
      icon: FaUserTie,
      color: 'primary-blue'
    },
    {
      title: 'Easy Financing',
      description: 'Hassle-free financing options available',
      icon: FaCreditCard,
      color: 'primary-red'
    }
  ]

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-blue-50 via-blue-50 to-gray-100 rounded-2xl my-6 md:my-8">
  
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-h1-lg md:text-4xl text-primary-blue mb-3 md:mb-4 font-display font-bold">Why Choose Auto Bazar?</h2>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for finding the perfect vehicle with unmatched service and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 md:mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md card-hover text-center group"
            >
              <div className="mb-4 flex justify-center">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary-blue/10 to-primary-red/10 ring-1 ring-slate-900/5 flex items-center justify-center">
                  {feature.icon ? (
                    <feature.icon className="text-2xl text-primary-blue" />
                  ) : null}
                </div>
              </div>
              <h3 className="text-card-title text-gray-800 mb-2 font-display group-hover:text-primary-blue transition-colors">
                {feature.title}
              </h3>
              <p className="text-body text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-h1-lg md:text-4xl font-bold text-primary-blue mb-2 font-display">10K+</div>
            <div className="text-body text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-h1-lg md:text-4xl font-bold text-primary-red mb-2 font-display">500+</div>
            <div className="text-body text-gray-600">Vehicles Sold</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-h1-lg md:text-4xl font-bold text-primary-blue mb-2 font-display">50+</div>
            <div className="text-body text-gray-600">Brands Available</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-h1-lg md:text-4xl font-bold text-primary-red mb-2 font-display">
              <FaStar className="inline text-yellow-400" /> 4.8
            </div>
            <div className="text-body text-gray-600">Customer Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandSection

