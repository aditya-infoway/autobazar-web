import { useState, useEffect } from "react";
import {
  FaChevronRight,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaBolt,
  FaPlus,
} from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import SafeImage from "../components/ui/SafeImage";
import { LOGO_IMAGE_FALLBACK, categorySvgFallback } from "../utils/images";

const NEW_LAUNCHES_DATA = {
  Car: [
    { id: 1, name: "Volkswagen Tayron R-Line", brand: "Volkswagen", segment: "SUV", price: "₹46.99 Lakh", image: "/img/tata.avif", launchDate: "Feb 19, 2026", hasOffers: true, isNewVariant: false, variants: 1 },
    { id: 2, name: "Maruti e Vitara", brand: "Maruti", segment: "SUV", price: "₹15.99 - 20.01 Lakh", image: "/img/maruti.avif", launchDate: "Feb 18, 2026", hasOffers: true, isNewVariant: false, variants: 4 },
    { id: 3, name: "Nissan Gravite", brand: "Nissan", segment: "SUV", price: "₹5.65 - 8.94 Lakh", image: "/img/mg.png", launchDate: "Feb 17, 2026", hasOffers: true, isNewVariant: false, variants: 8 },
    { id: 4, name: "BMW X3", brand: "BMW", segment: "SUV", price: "₹71.20 - 74.50 Lakh", image: "/img/tata.avif", launchDate: "Feb 16, 2026", hasOffers: true, isNewVariant: true, variants: 1 },
    { id: 5, name: "Jeep Meridian", brand: "Jeep", segment: "SUV", price: "₹23.33 - 37.82 Lakh", image: "/img/hyundai.avif", launchDate: "Feb 16, 2026", hasOffers: true, isNewVariant: true, variants: 4 },
    { id: 6, name: "Hyundai i20", brand: "Hyundai", segment: "Hatchback", price: "₹5.99 - 10.44 Lakh", image: "/img/hyundai.avif", launchDate: "Feb 05, 2026", hasOffers: true, isNewVariant: true, variants: 5 },
    { id: 7, name: "Mahindra Thar ROXX", brand: "Mahindra", segment: "SUV", price: "₹12.39 - 22.25 Lakh", image: "/img/tata.avif", launchDate: "Jan 23, 2026", hasOffers: true, isNewVariant: false, variants: 3 },
    { id: 8, name: "Tata Xpres", brand: "Tata", segment: "Sedan", price: "₹5.59 - 6.49 Lakh", image: "/img/tata.avif", launchDate: "Jan 23, 2026", hasOffers: true, isNewVariant: false, variants: 2 },
    { id: 9, name: "Skoda Kodiaq", brand: "Skoda", segment: "SUV", price: "₹39.99 - 43.99 Lakh", image: "/img/kia.png", launchDate: "Jan 18, 2026", hasOffers: true, isNewVariant: false, variants: 1 },
    { id: 10, name: "Kia Syros", brand: "Kia", segment: "SUV", price: "₹12.99 - 18.99 Lakh", image: "/img/kia.png", launchDate: "Jan 16, 2026", hasOffers: true, isNewVariant: false, variants: 3 },
  ],
  Bike: [
    { id: 1, name: "Hero Xtreme 200R 2026", brand: "Hero", segment: "Sports", price: "₹1.35 - 1.45 Lakh", image: "/img/hero.avif", launchDate: "Jan 15, 2026", hasOffers: true, isNewVariant: false, variants: 2 },
    { id: 2, name: "Bajaj Pulsar NS200", brand: "Bajaj", segment: "Sports", price: "₹1.40 - 1.50 Lakh", image: "/img/yamaha.avif", launchDate: "Jan 10, 2026", hasOffers: true, isNewVariant: true, variants: 1 },
    { id: 3, name: "Honda Shine 100", brand: "Honda", segment: "Commuter", price: "₹64,000 - 68,000", image: "/img/honda.avif", launchDate: "Jan 08, 2026", hasOffers: true, isNewVariant: false, variants: 2 },
  ],
  Tractor: [
    { id: 1, name: "Mahindra 575 DI Pro", brand: "Mahindra", segment: "Utility", price: "₹9.50 - 10.50 Lakh", image: "/img/Mahindra-Logo.png", launchDate: "Jan 20, 2026", hasOffers: false, isNewVariant: false, variants: 1 },
    { id: 2, name: "John Deere 5310", brand: "John Deere", segment: "Utility", price: "₹11.50 - 12.50 Lakh", image: "/img/Mahindra-Logo.png", launchDate: "Jan 15, 2026", hasOffers: true, isNewVariant: false, variants: 1 },
  ],
  EV: [
    { id: 1, name: "Mercedes-Benz EQS SUV", brand: "Mercedes-Benz", segment: "EV SUV", price: "₹1.33 - 1.48 Cr", image: "/img/tata.avif", launchDate: "Jan 14, 2026", hasOffers: true, isNewVariant: true, variants: 2 },
    { id: 2, name: "Tata Xpres T EV", brand: "Tata", segment: "EV Sedan", price: "₹5.59 - 6.49 Lakh", image: "/img/tata.avif", launchDate: "Jan 23, 2026", hasOffers: true, isNewVariant: false, variants: 2 },
    { id: 3, name: "Maruti e Vitara", brand: "Maruti", segment: "EV SUV", price: "₹15.99 - 20.01 Lakh", image: "/img/maruti.avif", launchDate: "Feb 18, 2026", hasOffers: true, isNewVariant: false, variants: 4 },
  ],
};

// Derive launch month string from launchDate (e.g. "Feb 19, 2026" -> "February 2026")
const getLaunchMonthFromDate = (launchDate) => {
  if (!launchDate) return "";
  const monthMap = { Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
  const parts = launchDate.split(" ");
  if (parts.length >= 3) {
    const month = monthMap[parts[0]] || parts[0];
    const year = parts[2];
    return `${month} ${year}`;
  }
  return launchDate;
};

const CATEGORY_FILTERS = {
  Car: {
    brands: ["Maruti", "Tata", "Hyundai", "Kia", "Mahindra", "Toyota", "Honda", "Volkswagen", "BMW", "Jeep", "Nissan", "Skoda", "Mercedes-Benz"],
    styles: ["SUV", "Sedan", "Hatchback", "MUV", "Luxury", "Pickup Truck"],
    launchMonths: ["February 2026", "January 2026", "December 2025", "November 2025"],
  },
  Bike: {
    brands: ["Hero", "Bajaj", "Honda", "TVS", "Royal Enfield", "Yamaha", "KTM", "Suzuki"],
    styles: ["Commuter", "Sports", "Scooter", "Cruiser", "Adventure", "Electric"],
    launchMonths: ["January 2026", "December 2025", "November 2025"],
  },
  Tractor: {
    brands: ["Mahindra", "John Deere", "Sonalika", "Swaraj", "Eicher", "Massey Ferguson"],
    styles: ["Utility", "Compact", "Heavy Duty", "Garden"],
    launchMonths: ["January 2026", "December 2025", "November 2025"],
  },
  EV: {
    brands: ["Tata", "Maruti", "Mercedes-Benz", "Hyundai", "Kia", "MG", "BMW", "Ather", "Ola Electric"],
    styles: ["EV SUV", "EV Sedan", "EV Hatchback", "E-Scooter", "E-Bike"],
    launchMonths: ["February 2026", "January 2026", "December 2025"],
  },
};

const POPULAR_BRANDS_BY_CATEGORY = {
  Car: [
    { name: "Maruti", logo: "/img/maruti.avif" },
    { name: "Tata", logo: "/img/tata.avif" },
    { name: "Kia", logo: "/img/kia.png" },
    { name: "Hyundai", logo: "/img/hyundai.avif" },
    { name: "Mahindra", logo: "/img/Mahindra-Logo.png" },
    { name: "Honda", logo: "/img/honda.avif" },
    { name: "MG", logo: "/img/mg.png" },
    { name: "Skoda", logo: "/img/kia.png" },
    { name: "Jeep", logo: "/img/hyundai.avif" },
  ],
  Bike: [
    { name: "Hero", logo: "/img/hero.avif" },
    { name: "Bajaj", logo: "/img/yamaha.avif" },
    { name: "Honda", logo: "/img/honda.avif" },
    { name: "TVS", logo: "/img/hero.avif" },
    { name: "Royal Enfield", logo: "/img/royal-enfield.avif" },
    { name: "Yamaha", logo: "/img/yamaha.avif" },
  ],
  Tractor: [
    { name: "Mahindra", logo: "/img/Mahindra-Logo.png" },
    { name: "John Deere", logo: "/img/Mahindra-Logo.png" },
    { name: "Sonalika", logo: "/img/Mahindra-Logo.png" },
    { name: "Swaraj", logo: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Tata", logo: "/img/tata.avif" },
    { name: "Maruti", logo: "/img/maruti.avif" },
    { name: "Hyundai", logo: "/img/hyundai.avif" },
    { name: "Kia", logo: "/img/kia.png" },
    { name: "MG", logo: "/img/mg.png" },
  ],
};

const POPULAR_VEHICLES_BY_CATEGORY = {
  Car: [
    { name: "Punch", brand: "Tata", price: "₹5.60 - 10.55 Lakh", image: "/img/tata.avif" },
    { name: "Sierra", brand: "Tata", price: "₹11.49 - 21.29 Lakh", image: "/img/tata.avif" },
    { name: "Thar", brand: "Mahindra", price: "₹9.99 - 16.99 Lakh", image: "/img/tata.avif" },
    { name: "Scorpio N", brand: "Mahindra", price: "₹13.49 - 24.34 Lakh", image: "/img/tata.avif" },
  ],
  Bike: [
    { name: "Splendor Plus", brand: "Hero", price: "₹75,000 - 90,000", image: "/img/hero.avif" },
    { name: "Shine", brand: "Honda", price: "₹79,000 - 95,000", image: "/img/honda.avif" },
    { name: "Pulsar 150", brand: "Bajaj", price: "₹1.10 - 1.25 Lakh", image: "/img/yamaha.avif" },
  ],
  Tractor: [
    { name: "575 DI", brand: "Mahindra", price: "₹8.50 - 9.50 Lakh", image: "/img/Mahindra-Logo.png" },
    { name: "5310", brand: "John Deere", price: "₹11.50 - 12.50 Lakh", image: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Nexon EV", brand: "Tata", price: "₹14.49 - 19.99 Lakh", image: "/img/tata.avif" },
    { name: "e Vitara", brand: "Maruti", price: "₹15.99 - 20.01 Lakh", image: "/img/maruti.avif" },
  ],
};

const UPCOMING_BY_CATEGORY = {
  Car: [
    { name: "Tata Punch EV Facelift", price: "Price To Be Announced", launchDate: "Feb 20, 2026", image: "/img/tata.avif" },
    { name: "Toyota Urban Cruiser EBELLA", price: "₹18 - 21 Lakh", launchDate: "Feb 28, 2026", image: "/img/tata.avif" },
    { name: "Mercedes-Benz V-Class", price: "₹1 Cr", launchDate: "Mar 04, 2026", image: "/img/tata.avif" },
  ],
  Bike: [
    { name: "Hero Karizma XMR 210", price: "₹1.70 Lakh", launchDate: "Mar 2026", image: "/img/hero.avif" },
    { name: "Bajaj Pulsar 400", price: "₹2.50 Lakh", launchDate: "Apr 2026", image: "/img/yamaha.avif" },
  ],
  Tractor: [
    { name: "Mahindra 6050 DI", price: "₹12 Lakh", launchDate: "Mar 2026", image: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Tata Punch EV Facelift", price: "₹12 - 15 Lakh", launchDate: "Feb 20, 2026", image: "/img/tata.avif" },
    { name: "Hyundai Creta EV", price: "₹20 - 25 Lakh", launchDate: "Mar 2026", image: "/img/hyundai.avif" },
  ],
};

const FILTER_OPTIONS_BY_CATEGORY = {
  Car: {
    "By Budget": ["1 - 5 Lakh", "5 - 10 Lakh", "10 - 15 Lakh", "15 - 20 Lakh", "20 - 35 Lakh", "35 - 50 Lakh", "50 Lakh - 1 Crore", "Above 1 Crore"],
    "By Vehicle Type": ["Hatchback", "Sedan", "SUV", "MUV", "Luxury", "Pickup Truck"],
    "By Fuel": ["Diesel", "Petrol", "Electric", "CNG", "Hybrid"],
    "By Seating Capacity": ["5 Seater", "6 Seater", "7 Seater", "8 Seater"],
    "By Transmission": ["Automatic", "Manual"],
  },
  Bike: {
    "By Budget": ["Under 50K", "50K - 1 Lakh", "1 - 1.5 Lakh", "1.5 - 2 Lakh", "2 - 3 Lakh", "Above 3 Lakh"],
    "By Vehicle Type": ["Commuter", "Sports", "Scooter", "Cruiser", "Adventure"],
    "By Engine CC": ["100-125cc", "125-200cc", "200-400cc", "400cc+"],
  },
  Tractor: {
    "By Budget": ["5 - 8 Lakh", "8 - 12 Lakh", "12 - 15 Lakh", "Above 15 Lakh"],
    "By HP Range": ["30-40 HP", "40-50 HP", "50-60 HP", "60+ HP"],
    "By Brand": ["Mahindra", "John Deere", "Sonalika", "Swaraj"],
  },
  EV: {
    "By Budget": ["5 - 10 Lakh", "10 - 15 Lakh", "15 - 25 Lakh", "25 - 50 Lakh", "Above 50 Lakh"],
    "By Vehicle Type": ["EV SUV", "EV Sedan", "EV Hatchback", "E-Scooter"],
    "By Range": ["100-200 km", "200-400 km", "400-600 km", "Above 600 km"],
  },
};

const FAQS_BY_CATEGORY = {
  Car: [
    { q: "What are the New Car Launches in India?", a: "Volkswagen Tayron R-Line, Maruti e Vitara, Nissan Gravite, BMW X3, Jeep Meridian, Hyundai i20 are the new car launches in India." },
    { q: "What are the latest SUV cars in India?", a: "Volkswagen Tayron R-Line, Maruti e Vitara, Nissan Gravite are the latest SUV cars in India." },
    { q: "What are the latest Hatchback cars in India?", a: "Hyundai i20, Renault KWID are the latest Hatchback cars in India." },
  ],
  Bike: [
    { q: "What are the New Bike Launches in India?", a: "Hero Xtreme 200R 2026, Bajaj Pulsar NS200, Honda Shine 100 are the new bike launches in India." },
    { q: "What are the latest Sports bikes in India?", a: "Hero Xtreme 200R, Bajaj Pulsar NS200 are among the latest sports bikes launched." },
  ],
  Tractor: [
    { q: "What are the New Tractor Launches in India?", a: "Mahindra 575 DI Pro, John Deere 5310 are the new tractor launches in India." },
    { q: "Which tractor brand is best for farming?", a: "Mahindra and John Deere are among the top tractor brands in India for farming." },
  ],
  EV: [
    { q: "What are the New EV Launches in India?", a: "Mercedes-Benz EQS SUV, Tata Xpres T EV, Maruti e Vitara are the new EV launches in India." },
    { q: "What is the range of latest EVs in India?", a: "Latest EVs offer ranges from 300 km to over 800 km depending on the model." },
  ],
};

const CATEGORIES = ["Car", "Bike", "Tractor", "EV"];
const CATEGORY_LABELS = { Car: "Cars", Bike: "Bikes", Tractor: "Tractors", EV: "EVs" };

// Local vehicle images by category (actual vehicle images, not brand logos)
const VEHICLE_IMAGE_BY_CATEGORY = {
  Car: "/img/vehicles/car.svg",
  Bike: "/img/vehicles/bike.svg",
  Tractor: "/img/vehicles/tractor.svg",
  EV: "/img/vehicles/ev.svg",
};
const FILTER_TABS_BY_CATEGORY = {
  Car: ["By Budget", "By Vehicle Type", "By Fuel", "By Seating Capacity", "By Transmission"],
  Bike: ["By Budget", "By Vehicle Type", "By Engine CC"],
  Tractor: ["By Budget", "By HP Range", "By Brand"],
  EV: ["By Budget", "By Vehicle Type", "By Range"],
};

export default function NewLaunches() {
  const [activeCategory, setActiveCategory] = useState("Car");
  const [filterTab, setFilterTab] = useState("By Budget");
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const allVehicles = NEW_LAUNCHES_DATA[activeCategory] || [];
  const vehicles = allVehicles.filter((v) => {
    if (selectedBrand && v.brand !== selectedBrand) return false;
    if (selectedStyle && (v.segment || v.style) !== selectedStyle) return false;
    if (selectedMonth) {
      const vMonth = getLaunchMonthFromDate(v.launchDate);
      if (vMonth !== selectedMonth) return false;
    }
    return true;
  });
  const displayedVehicles = vehicles.slice(0, visibleCount);
  const hasMore = vehicles.length > visibleCount;
  const filters = CATEGORY_FILTERS[activeCategory] || CATEGORY_FILTERS.Car;
  const popularBrands = POPULAR_BRANDS_BY_CATEGORY[activeCategory] || [];
  const popularVehicles = POPULAR_VEHICLES_BY_CATEGORY[activeCategory] || [];
  const upcomingVehicles = UPCOMING_BY_CATEGORY[activeCategory] || [];
  const filterTabs = FILTER_TABS_BY_CATEGORY[activeCategory] || FILTER_TABS_BY_CATEGORY.Car;
  const filterOptions = FILTER_OPTIONS_BY_CATEGORY[activeCategory] || FILTER_OPTIONS_BY_CATEGORY.Car;
  const faqs = FAQS_BY_CATEGORY[activeCategory] || FAQS_BY_CATEGORY.Car;

  useEffect(() => {
    setFilterTab(FILTER_TABS_BY_CATEGORY[activeCategory]?.[0] || "By Budget");
    setVisibleCount(9);
    setSelectedBrand("");
    setSelectedStyle("");
    setSelectedMonth("");
    setExpandedFaq(null);
  }, [activeCategory]);

  const getCurrentMonth = () => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return months[new Date().getMonth()];
  };

  const vehicleType = activeCategory.toLowerCase();
  const sidebarTitle = activeCategory === "Car" ? "car" : activeCategory === "Bike" ? "bike" : activeCategory === "Tractor" ? "tractor" : "EV";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-bg-yellow/80">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {/* CATEGORY TABS - TOP */}
        <section className="mb-6">
          <h1 className="text-h1-lg md:text-4xl font-display font-bold text-primary-blue mb-4">
            New Launches
          </h1>
          <p className="text-body-lg text-gray-600 mb-6">
            Explore the latest {CATEGORY_LABELS[activeCategory].toLowerCase()} launched in India
          </p>
          <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const Icon = cat === "Car" ? FaCarSide : cat === "Bike" ? FaMotorcycle : cat === "Tractor" ? FaTractor : FaBolt;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl font-semibold border-2 transition-all text-sm md:text-base whitespace-nowrap ${activeCategory === cat
                      ? "bg-primary-blue text-white border-primary-blue shadow-lg"
                      : "bg-white text-gray-700 border-gray-200 hover:border-primary-blue hover:text-primary-blue"
                    }`}
                >
                  <Icon className="text-lg md:text-xl" />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* HERO + FILTERS */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-primary-blue to-blue-800 rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 md:p-10 text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Know everything about the latest {CATEGORY_LABELS[activeCategory].toLowerCase()}
              </h2>
              <p className="text-white/90 text-sm mb-6">
                Filter by brand, style and launch month to find your perfect match
              </p>

              {/* Category-wise Search Filters */}
              <div className="bg-white rounded-xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 shadow-lg">
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  <option value="">Select Brand</option>
                  {filters.brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  <option value="">Select Style</option>
                  {filters.styles.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  <option value="">Select Launch Month</option>
                  {filters.launchMonths.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button className="btn-secondary py-3 flex-1">
                    Search
                  </button>
                  {(selectedBrand || selectedStyle || selectedMonth) && (
                    <button
                      onClick={() => {
                        setSelectedBrand("");
                        setSelectedStyle("");
                        setSelectedMonth("");
                        setVisibleCount(9);
                      }}
                      className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold text-sm"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-primary-blue">
                Newly Launched {CATEGORY_LABELS[activeCategory].toLowerCase()} in 2026
              </h2>
              <p className="mt-2 text-gray-600">
                {selectedBrand || selectedStyle || selectedMonth
                  ? `Showing ${vehicles.length} ${CATEGORY_LABELS[activeCategory].toLowerCase()} matching your filters.`
                  : vehicles.length > 0
                    ? `There are ${vehicles.length} ${CATEGORY_LABELS[activeCategory].toLowerCase()} recently launched in India in the last 3 months. Popular latest include ${vehicles.slice(0, 3).map((v) => v.name).join(", ")}.`
                    : `There are ${allVehicles.length} ${CATEGORY_LABELS[activeCategory].toLowerCase()} recently launched. Use filters to refine your search.`}
              </p>
              <Link to="#" className="text-primary-blue hover:underline font-semibold text-sm mt-2 inline-flex items-center">
                Read More <FaChevronRight className="ml-1 text-xs" />
              </Link>
            </div>

            {/* Vehicles Grid */}
            {vehicles.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-100">
                <p className="text-gray-600 text-lg font-semibold mb-2">No {CATEGORY_LABELS[activeCategory].toLowerCase()} match your filters</p>
                <p className="text-gray-500 text-sm mb-4">Try adjusting brand, style or launch month to see more results</p>
                <button
                  onClick={() => {
                    setSelectedBrand("");
                    setSelectedStyle("");
                    setSelectedMonth("");
                    setVisibleCount(9);
                  }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                {displayedVehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden card-hover border border-gray-100 group"
                  >
                    <div className="relative">
                      {vehicle.isNewVariant && (
                        <span className="absolute top-2 right-2 bg-primary-blue text-white text-xs font-semibold px-2 py-1 rounded z-10">
                          New Variant
                        </span>
                      )}
                      <div className="h-48 bg-gray-100 overflow-hidden flex items-center justify-center">
                        <SafeImage
                          src={VEHICLE_IMAGE_BY_CATEGORY[activeCategory] || vehicle.image}
                          alt={vehicle.name}
                          fallbackSrc={categorySvgFallback(activeCategory)}
                          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-primary-blue transition">
                        {vehicle.name}
                      </h3>
                      <p className="text-primary-red font-bold text-lg mb-2">{vehicle.price}</p>
                      {vehicle.hasOffers && (
                        <div className="flex items-center gap-2 mb-3">
                          <button className="btn-secondary text-xs py-1.5 px-3">
                            View {getCurrentMonth()} Offers
                          </button>
                        </div>
                      )}
                      <p className="text-xs text-gray-500">
                        {vehicle.variants} Variant{vehicle.variants > 1 ? "s" : ""} Launched: {vehicle.launchDate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {hasMore && (
              <div className="text-center mt-6">
                <button
                  onClick={() => setVisibleCount(visibleCount + 9)}
                  className="btn-primary px-8 py-3"
                >
                  Load More
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-h3-lg font-bold text-primary-blue mb-4">
                Popular {sidebarTitle} brands
              </h3>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {popularBrands.slice(0, 9).map((brand, idx) => (
                  <Link
                    key={idx}
                    to={`/vehicles?type=${activeCategory}&brand=${brand.name}`}
                    className="flex flex-col items-center p-3 hover:bg-gray-50 rounded-lg transition group"
                  >
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={brand.logo}
                        alt={brand.name}
                        fallbackSrc={LOGO_IMAGE_FALLBACK}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="text-xs text-gray-700 group-hover:text-primary-blue transition text-center mt-1 truncate w-full">
                      {brand.name}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                to="/brands"
                className="text-primary-blue hover:underline font-semibold text-sm inline-flex items-center"
              >
                View All {CATEGORY_LABELS[activeCategory]} Brands <FaChevronRight className="ml-1" />
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-h3-lg font-bold text-primary-blue mb-4">
                Popular {CATEGORY_LABELS[activeCategory].toLowerCase()}
              </h3>
              <div className="space-y-3">
                {popularVehicles.map((vehicle, idx) => (
                  <Link
                    key={idx}
                    to={`/vehicle/${vehicleType}/${vehicle.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg transition group"
                  >
                    <div className="w-20 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0 flex items-center justify-center">
                      <SafeImage
                        src={VEHICLE_IMAGE_BY_CATEGORY[activeCategory]}
                        alt={vehicle.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm group-hover:text-primary-blue truncate">
                        {vehicle.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">{vehicle.brand}</p>
                      <p className="text-xs text-primary-red font-semibold">{vehicle.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                to="/vehicles/popular"
                className="text-primary-blue hover:underline font-semibold text-sm inline-flex items-center mt-4"
              >
                View All Best {CATEGORY_LABELS[activeCategory]} <FaChevronRight className="ml-1" />
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-h3-lg font-bold text-primary-blue mb-4">
                Upcoming {CATEGORY_LABELS[activeCategory].toLowerCase()}
              </h3>
              <div className="space-y-3">
                {upcomingVehicles.map((vehicle, idx) => (
                  <Link
                    key={idx}
                    to="#"
                    className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg transition group"
                  >
                    <div className="w-20 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0 flex items-center justify-center">
                      <SafeImage
                        src={VEHICLE_IMAGE_BY_CATEGORY[activeCategory]}
                        alt={vehicle.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm group-hover:text-primary-blue truncate">
                        {vehicle.name}
                      </p>
                      <p className="text-xs text-gray-500">{vehicle.price}</p>
                      <p className="text-xs text-primary-blue font-semibold">{vehicle.launchDate} Expected</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link to="#" className="text-primary-blue hover:underline font-semibold text-sm inline-flex items-center mt-4">
                View All Upcoming <FaChevronRight className="ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Find the Right Vehicle */}
        <section className="mt-12 bg-white rounded-xl shadow-md p-6 md:p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-primary-blue mb-6">
            Find the right {activeCategory === "Car" ? "car" : sidebarTitle}
          </h3>
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterTab(tab)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition ${filterTab === tab ? "bg-primary-blue text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {(filterOptions[filterTab] || []).map((opt, idx) => (
              <button
                key={idx}
                className="px-4 py-2 bg-gray-100 hover:bg-primary-blue hover:text-white text-gray-700 rounded-lg font-semibold text-sm transition"
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-12 bg-white rounded-xl shadow-md p-6 md:p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-primary-blue mb-6">
            Latest {CATEGORY_LABELS[activeCategory]} FAQs
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-primary-blue font-semibold mt-1">Q)</span>
                    <span className="font-semibold text-gray-900 group-hover:text-primary-blue transition">
                      {faq.q}
                    </span>
                  </div>
                  <span className={`text-gray-400 ml-4 transition-transform ${expandedFaq === idx ? "rotate-45" : ""}`}>
                    <FaPlus />
                  </span>
                </button>
                {expandedFaq === idx && (
                  <div className="mt-3 ml-8 text-gray-600">
                    <span className="font-semibold text-primary-blue">A) </span>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
