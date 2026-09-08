import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const SignIn = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-8 flex justify-center">
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 w-full max-w-lg">
          <h1 className="text-h1-lg md:text-3xl font-display text-primary-blue mb-4 md:mb-6 font-bold">Sign In</h1>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-blue" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input type="password" className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-blue" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-primary-red text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all">Sign In</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default SignIn

