import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaTrash, FaChevronLeft } from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useWishlist } from '../hooks/useWishlist'
import SafeImage from '../components/ui/SafeImage'
import { LOGO_IMAGE_FALLBACK } from '../utils/images'

const VEHICLE_CATEGORIES = ['car', 'bike', 'tractor', 'ev']

function getVehicleDetailPath(product) {
    const savedCategory = String(product.category || '').toLowerCase()
    const legacyMatch = String(product.id || '').match(/^(.*)-(car|bike|tractor|ev)$/i)
    const category = VEHICLE_CATEGORIES.includes(savedCategory)
        ? savedCategory
        : legacyMatch?.[2].toLowerCase() || 'car'
    const vehicleId = product.slug || legacyMatch?.[1] || product.name || product.id

    return `/vehicle/${category}/${encodeURIComponent(vehicleId)}`
}

const Wishlist = () => {
    const { items, remove, clear } = useWishlist()
    const [showClearConfirm, setShowClearConfirm] = useState(false)

    const handleRemove = (productId) => {
        remove(productId)
    }

    const handleClear = () => {
        clear()
        setShowClearConfirm(false)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        {/* <Link 
              to="/"
              className="p-2 hover:bg-gray-200 rounded-lg transition"
            >
              <FaChevronLeft className="text-xl text-gray-700" />
            </Link> */}
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Wishlist</h1>
                            <p className="text-sm text-gray-600 mt-1">{items.length} items saved</p>
                        </div>
                    </div>

                    {items.length > 0 && (
                        <button
                            onClick={() => setShowClearConfirm(true)}
                            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium text-sm sm:text-base"
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {showClearConfirm && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
                            <h2 className="text-xl font-bold text-gray-900 mb-2">Clear Wishlist?</h2>
                            <p className="text-gray-600 mb-6">This will remove all {items.length} items from your wishlist.</p>
                            <div className="flex gap-3 justify-end">
                                <button
                                    onClick={() => setShowClearConfirm(false)}
                                    className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleClear}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                >
                                    Clear Wishlist
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {items.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                        <div className="flex justify-center mb-4">
                            <FaHeart className="text-4xl text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
                        <p className="text-gray-600 mb-6">Start adding vehicles to your wishlist by clicking the heart icon</p>
                        <Link
                            to="/vehicles"
                            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                        >
                            Browse Vehicles
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {items.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden group flex flex-col justify-between"
                            >
                                <div>
                                    <div className="relative h-32 sm:h-48 bg-gray-100 overflow-hidden">
                                        <SafeImage
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            fallback={LOGO_IMAGE_FALLBACK}
                                        />

                                        <button
                                            onClick={() => handleRemove(product.id)}
                                            className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition shadow-lg z-10"
                                            title="Remove from wishlist"
                                        >
                                            <FaTrash className="text-xs sm:text-sm" />
                                        </button>

                                        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 p-1.5 sm:p-2 bg-red-600 text-white rounded-full shadow-lg">
                                            <FaHeart className="text-xs sm:text-sm" />
                                        </div>
                                    </div>

                                    <div className="p-3 sm:p-4">
                                        <p className="text-[10px] sm:text-xs text-gray-500 uppercase font-semibold mb-0.5 sm:mb-1">
                                            {product.brand}
                                        </p>
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1 sm:mb-2 line-clamp-2 h-10 sm:h-12">
                                            {product.name}
                                        </h3>

                                        <div className="space-y-0.5 sm:space-y-1 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-600">
                                            {product.price && (
                                                <p className="font-semibold text-blue-600 text-sm sm:text-base">{product.price}</p>
                                            )}
                                            {product.mileage && (
                                                <p className="truncate">Mileage: {product.mileage}</p>
                                            )}
                                            {product.fuelType && (
                                                <p className="truncate">Fuel: {product.fuelType}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-3 sm:p-4 pt-0 sm:pt-0">
                                    <Link
                                        to={getVehicleDetailPath(product)}
                                        className="block w-full text-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-xs sm:text-sm"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
            </div>

            <Footer />
        </div>
    )
}

export default Wishlist
