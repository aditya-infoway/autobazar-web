import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
} from 'react-router-dom'
import { CategoryProvider } from './context/CategoryContext'
import { CityProvider } from './context/CityContext'
import ScrollToTop from './components/ScrollToTop'
import AuthModal from './components/AuthModal'
import VendorRegistrationModal from './components/VendorRegistrationModal'
import WhatsAppFloat from './components/layout/WhatsAppFloat'
import MobileActionDock from './components/layout/MobileActionDock'
import Home from './pages/Home'
import Brands from './pages/Brands'
import Categories from './pages/Categories'
import Contact from './pages/Contact'
import VehicleList from './pages/VehicleList'
import VehicleDetail from './pages/VehicleDetail'
import PopularVehicles from './pages/PopularVehicles'
import NewLaunches from './pages/NewLaunches'
import About from './pages/About'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Sitemap from './pages/Sitemap'
import SignIn from './pages/SignIn'
import ServiceCenters from './pages/ServiceCenters'
import BrandStores from './pages/BrandStores'
import Account from './pages/Account'
import Finance from './pages/Finance'
import FinanceEmiCalculator from './pages/FinanceEmiCalculator'
import FinanceLoanEligibility from './pages/FinanceLoanEligibility'
import RecommendationPage from './pages/RecommendationPage'
import ToolsBudgetPlannerPage from './pages/ToolsBudgetPlannerPage'
import ToolsRunningCostPage from './pages/ToolsRunningCostPage'
import Sell from './pages/Sell'
import Compare from './pages/Compare'
import Wishlist from './pages/Wishlist'
import Admin from './pages/Admin'
import './App.css'

/** Reserves mobile space for the fixed action dock and pins the footer to the bottom with zero gap below it. */
function RouteShell({ children }) {
  const { pathname } = useLocation()
  const hideDock = pathname.startsWith('/admin')
  return (
    <div
      className={
        hideDock
          ? ''
          : 'flex min-h-[100dvh] flex-col pb-[var(--mobile-dock-space)] lg:pb-0 [&>*]:flex [&>*]:flex-1 [&>*]:flex-col [&>*]:!pb-0 [&_footer]:mt-auto'
      }
    >
      {children}
    </div>
  )
}

/** Supports wishlist links saved before vehicle category was included in the URL. */
function LegacyVehicleDetailRedirect() {
  const { id } = useParams()
  const match = String(id || '').match(/^(.*)-(car|bike|tractor|ev)$/i)
  const category = match?.[2].toLowerCase() || 'car'
  const vehicleId = match?.[1] || id

  return <Navigate replace to={`/vehicle/${category}/${encodeURIComponent(vehicleId)}`} />
}

function App() {
  return (
    <CategoryProvider>
      <CityProvider>
        <Router>
          <ScrollToTop />
          <AuthModal />
          <VendorRegistrationModal />
          <WhatsAppFloat />
          <MobileActionDock />
          <RouteShell>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/vehicles/popular" element={<PopularVehicles />} />
              <Route path="/vehicles/new-launches" element={<NewLaunches />} />
              <Route path="/stores" element={<BrandStores />} />
              <Route path="/vehicles" element={<VehicleList />} />
              <Route path="/vehicle/:category/:id" element={<VehicleDetail />} />
              <Route path="/vehicle/:id" element={<LegacyVehicleDetailRedirect />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/account" element={<Account />} />
              <Route path="/service-centers" element={<ServiceCenters />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/finance/emi-calculator" element={<FinanceEmiCalculator />} />
              <Route path="/finance/loan-eligibility" element={<FinanceLoanEligibility />} />
              <Route path="/recommendation" element={<RecommendationPage />} />
              <Route path="/tools/budget-planner" element={<ToolsBudgetPlannerPage />} />
              <Route path="/tools/running-cost" element={<ToolsRunningCostPage />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </RouteShell>
        </Router>
      </CityProvider>
    </CategoryProvider>
  )
}

export default App