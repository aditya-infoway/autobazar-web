import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import SafeImage from '../components/ui/SafeImage'
import Footer from '../components/Footer'
import BrandSection from '../components/BrandSection'
import {
  FaArrowRight,
  FaMotorcycle,
  FaCarSide,
  FaTractor,
  FaBolt,
  FaTruck,
} from 'react-icons/fa'

const Categories = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const categories = [
    {
      name: 'Bike',
      icon: FaMotorcycle,
      description: 'Bikes, scooters, and motorcycles',
      count: 250,
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80',
      type: 'Bike'
    },
    {
      name: 'Car',
      icon: FaCarSide,
      description: 'Sedans, SUVs, hatchbacks, and more',
      count: 180,
      image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
      type: 'Car'
    },
    {
      name: 'Tractor',
      icon: FaTractor,
      description: 'Agricultural and farm tractors',
      count: 45,
      image: 'https://images.unsplash.com/photo-1592312902221-7d6b1f96f94c?auto=format&fit=crop&w=900&q=80',
      type: 'Tractor'
    },
    {
      name: 'EV',
      icon: FaBolt,
      description: 'E-bikes, E-cars, and EV solutions',
      count: 75,
      image: 'https://images.unsplash.com/photo-1617815844023-9c0e1f01c16d?auto=format&fit=crop&w=900&q=80',
      type: 'EV'
    },
    {
      name: 'Commercial Vehicles',
      icon: FaTruck,
      description: 'Trucks, Vans, and Commercial Vehicles',
      count: 60,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop',
      type: 'Car'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 md:px-4 py-6 md:py-8">
        {/* Page Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-h1-lg md:text-4xl lg:text-5xl text-primary-blue mb-4 font-display font-bold">Browse Categories</h1>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of vehicle categories and find exactly what you're looking for
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 md:mb-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/vehicles?type=${category.type}`}
              className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer group hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="h-12 w-12 rounded-2xl bg-white/15 ring-1 ring-white/20 flex items-center justify-center backdrop-blur">
                    {category.icon ? (
                      <category.icon className="text-2xl text-white" />
                    ) : null}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-h2-lg text-white mb-1 font-display">{category.name}</h3>
                  <p className="text-body text-white/90">{category.description}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-body text-gray-600 mb-1">Available Vehicles</p>
                    <p className="text-h3-lg text-primary-red font-bold">{category.count}+</p>
                  </div>
                  <div className="flex items-center space-x-2 text-primary-blue font-semibold group-hover:space-x-4 transition-all">
                    <span>Explore</span>
                    <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Brand Section */}
        <BrandSection />
      </main>

      <Footer />
    </div>
  )
}

export default Categories

