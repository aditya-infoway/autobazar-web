import { useState, useEffect, useMemo } from "react";
import {
  FaChevronRight,
  FaChevronDown,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaBolt,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SafeImage from "../components/ui/SafeImage";
import { LOGO_IMAGE_FALLBACK, categorySvgFallback } from "../utils/images";

const NEW_LAUNCHES_DATA = {
  Car: [
    {
      id: 1,
      name: "Volkswagen Tayron R-Line",
      brand: "Volkswagen",
      segment: "SUV",
      badgeType: "NEW LAUNCH",
      price: "₹46.99 Lakh*",
      image: "/img/tata.avif",
      launchDate: "Feb 19, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 2,
      name: "Maruti e Vitara",
      brand: "Maruti",
      segment: "EV SUV",
      badgeType: "NEW LAUNCH",
      price: "₹15.99 - 20.01 Lakh*",
      image: "/img/maruti.avif",
      launchDate: "Feb 18, 2026",
      hasOffers: true,
      variants: 4,
    },
    {
      id: 3,
      name: "Nissan Gravite",
      brand: "Nissan",
      segment: "SUV",
      badgeType: "NEW LAUNCH",
      price: "₹5.65 - 8.94 Lakh*",
      image: "/img/mg.png",
      launchDate: "Feb 17, 2026",
      hasOffers: true,
      variants: 8,
    },
    {
      id: 4,
      name: "BMW X3",
      brand: "BMW",
      segment: "Luxury SUV",
      badgeType: "NEW VARIANT",
      price: "₹71.20 - 74.50 Lakh*",
      image: "/img/tata.avif",
      launchDate: "Feb 16, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 5,
      name: "Jeep Meridian",
      brand: "Jeep",
      segment: "SUV",
      badgeType: "NEW VARIANT",
      price: "₹23.33 - 37.82 Lakh*",
      image: "/img/hyundai.avif",
      launchDate: "Feb 16, 2026",
      hasOffers: true,
      variants: 4,
    },
    {
      id: 6,
      name: "Hyundai i20",
      brand: "Hyundai",
      segment: "Hatchback",
      badgeType: "NEW VARIANT",
      price: "₹5.99 - 10.44 Lakh*",
      image: "/img/hyundai.avif",
      launchDate: "Feb 05, 2026",
      hasOffers: true,
      variants: 5,
    },
  ],
  Bike: [
    {
      id: 1,
      name: "Hero Xtreme 200R 2026",
      brand: "Hero",
      segment: "Sports",
      badgeType: "NEW LAUNCH",
      price: "₹1.35 - 1.45 Lakh*",
      image: "/img/hero.avif",
      launchDate: "Jan 15, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 2,
      name: "Bajaj Pulsar NS200",
      brand: "Bajaj",
      segment: "Sports",
      badgeType: "NEW VARIANT",
      price: "₹1.40 - 1.50 Lakh*",
      image: "/img/yamaha.avif",
      launchDate: "Jan 10, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 3,
      name: "Honda Shine 100",
      brand: "Honda",
      segment: "Commuter",
      badgeType: "NEW LAUNCH",
      price: "₹64,000 - 68,000*",
      image: "/img/honda.avif",
      launchDate: "Jan 08, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 4,
      name: "Hero Super Splendor",
      brand: "Hero",
      segment: "Commuter",
      badgeType: "NEW LAUNCH",
      price: "₹70,000 - 78,000*",
      image: "/img/hero.avif",
      launchDate: "Jan 08, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 5,
      name: "Honda Shine 125",
      brand: "Honda",
      segment: "Commuter",
      badgeType: "NEW VARIANT",
      price: "₹80,000 - 95,000*",
      image: "/img/honda.avif",
      launchDate: "Jan 09, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 6,
      name: "Royal Enfield Hunter 350",
      brand: "Royal Enfield",
      segment: "Cruiser",
      badgeType: "NEW LAUNCH",
      price: "₹1.50 - 1.75 Lakh*",
      image: "/img/royal-enfield.avif",
      launchDate: "Jan 22, 2026",
      hasOffers: true,
      variants: 3,
    },
  ],
  Tractor: [
    {
      id: 1,
      name: "Mahindra 575 DI Pro",
      brand: "Mahindra",
      segment: "Utility",
      badgeType: "NEW LAUNCH",
      price: "₹9.50 - 10.50 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Jan 20, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 2,
      name: "John Deere 5310",
      brand: "John Deere",
      segment: "Utility",
      badgeType: "NEW LAUNCH",
      price: "₹11.50 - 12.50 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Jan 15, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 3,
      name: "Eicher 480",
      brand: "Eicher",
      segment: "Utility",
      badgeType: "NEW LAUNCH",
      price: "₹8.50 - 10.50 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Jan 12, 2026",
      hasOffers: true,
      variants: 1,
    },
    {
      id: 4,
      name: "Swaraj 744 FE",
      brand: "Swaraj",
      segment: "Heavy Duty",
      badgeType: "NEW VARIANT",
      price: "₹8.25 - 9.10 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Jan 18, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 5,
      name: "Sonalika Tiger DI 50",
      brand: "Sonalika",
      segment: "Utility",
      badgeType: "NEW LAUNCH",
      price: "₹8.90 - 9.85 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Jan 25, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 6,
      name: "Massey Ferguson 241 DI",
      brand: "Massey Ferguson",
      segment: "Compact",
      badgeType: "NEW VARIANT",
      price: "₹7.40 - 8.20 Lakh*",
      image: "/img/Mahindra-Logo.png",
      launchDate: "Feb 02, 2026",
      hasOffers: true,
      variants: 2,
    },
  ],
  EV: [
    {
      id: 1,
      name: "Mercedes-Benz EQS SUV",
      brand: "Mercedes-Benz",
      segment: "EV SUV",
      badgeType: "NEW LAUNCH",
      price: "₹1.33 - 1.48 Cr*",
      image: "/img/tata.avif",
      launchDate: "Jan 14, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 2,
      name: "Tata Xpres T EV",
      brand: "Tata",
      segment: "EV Sedan",
      badgeType: "NEW LAUNCH",
      price: "₹5.59 - 6.49 Lakh*",
      image: "/img/tata.avif",
      launchDate: "Jan 23, 2026",
      hasOffers: true,
      variants: 2,
    },
    {
      id: 3,
      name: "Maruti e Vitara",
      brand: "Maruti",
      segment: "EV SUV",
      badgeType: "NEW LAUNCH",
      price: "₹15.99 - 20.01 Lakh*",
      image: "/img/maruti.avif",
      launchDate: "Feb 18, 2026",
      hasOffers: true,
      variants: 4,
    },
    {
      id: 4,
      name: "MG Windsor EV",
      brand: "MG",
      segment: "EV SUV",
      badgeType: "NEW VARIANT",
      price: "₹13.50 - 15.50 Lakh*",
      image: "/img/mg.png",
      launchDate: "Jan 28, 2026",
      hasOffers: true,
      variants: 3,
    },
    {
      id: 5,
      name: "Hyundai Creta Electric",
      brand: "Hyundai",
      segment: "EV SUV",
      badgeType: "NEW LAUNCH",
      price: "₹17.99 - 23.50 Lakh*",
      image: "/img/hyundai.avif",
      launchDate: "Feb 04, 2026",
      hasOffers: true,
      variants: 4,
    },
    {
      id: 6,
      name: "Kia EV6 Facelift",
      brand: "Kia",
      segment: "EV SUV",
      badgeType: "NEW VARIANT",
      price: "₹60.95 - 65.95 Lakh*",
      image: "/img/kia.png",
      launchDate: "Feb 11, 2026",
      hasOffers: true,
      variants: 2,
    },
  ],
};

const getLaunchMonthFromDate = (launchDate) => {
  if (!launchDate) return "";
  const monthMap = {
    Jan: "January",
    Feb: "February",
    Mar: "March",
    Apr: "April",
    May: "May",
    Jun: "June",
    Jul: "July",
    Aug: "August",
    Sep: "September",
    Oct: "October",
    Nov: "November",
    Dec: "December",
  };
  const parts = launchDate.trim().split(/\s+/);
  if (parts.length >= 3) {
    const cleanMonth = parts[0].replace(",", "");
    const month = monthMap[cleanMonth] || cleanMonth;
    const year = parts[2];
    return `${month} ${year}`;
  }
  return launchDate;
};

const CATEGORY_FILTERS = {
  Car: {
    brands: [
      "Maruti",
      "Tata",
      "Hyundai",
      "Kia",
      "Mahindra",
      "Toyota",
      "Honda",
      "Volkswagen",
      "BMW",
      "Jeep",
      "Nissan",
      "Skoda",
    ],
    styles: ["SUV", "EV SUV", "Luxury SUV", "Sedan", "Hatchback", "MUV"],
    launchMonths: ["February 2026", "January 2026", "December 2025"],
  },
  Bike: {
    brands: ["Hero", "Bajaj", "Honda", "TVS", "Royal Enfield", "Yamaha"],
    styles: ["Commuter", "Sports", "Scooter", "Cruiser", "Adventure"],
    launchMonths: ["January 2026", "December 2025", "November 2025"],
  },
  Tractor: {
    brands: ["Mahindra", "John Deere", "Sonalika", "Swaraj", "Eicher", "Massey Ferguson"],
    styles: ["Utility", "Compact", "Heavy Duty"],
    launchMonths: ["February 2026", "January 2026", "December 2025"],
  },
  EV: {
    brands: ["Tata", "Maruti", "Mercedes-Benz", "Hyundai", "Kia", "MG"],
    styles: ["EV SUV", "EV Sedan", "EV Hatchback", "E-Scooter"],
    launchMonths: ["February 2026", "January 2026", "December 2025"],
  },
};

const POPULAR_BRANDS_BY_CATEGORY = {
  Car: [
    { name: "Maruti", logo: "/img/maruti.avif" },
    { name: "Tata", logo: "/img/tata.avif" },
    { name: "Hyundai", logo: "/img/hyundai.avif" },
    { name: "Mahindra", logo: "/img/Mahindra-Logo.png" },
    { name: "Kia", logo: "/img/kia.png" },
    { name: "Honda", logo: "/img/honda.avif" },
    { name: "MG", logo: "/img/mg.png" },
    { name: "Volkswagen", logo: "/img/tata.avif" },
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
    { name: "Eicher", logo: "/img/Mahindra-Logo.png" },
    { name: "Swaraj", logo: "/img/Mahindra-Logo.png" },
    { name: "Sonalika", logo: "/img/Mahindra-Logo.png" },
    { name: "Massey Ferguson", logo: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Tata", logo: "/img/tata.avif" },
    { name: "Maruti", logo: "/img/maruti.avif" },
    { name: "Hyundai", logo: "/img/hyundai.avif" },
    { name: "Kia", logo: "/img/kia.png" },
    { name: "MG", logo: "/img/mg.png" },
    { name: "Mercedes-Benz", logo: "/img/tata.avif" },
  ],
};

const TRENDING_BY_CATEGORY = {
  Car: [
    { name: "Volkswagen Tayron R-Line", price: "₹46.90 Lakh*", rating: "4.8", image: "/img/tata.avif" },
    { name: "Maruti e Vitara", price: "₹16.90 - 20.01 Lakh*", rating: "4.8", image: "/img/maruti.avif" },
    { name: "Nissan Gravite", price: "₹5.65 - 8.94 Lakh*", rating: "4.9", image: "/img/mg.png" },
  ],
  Bike: [
    { name: "Hero Xtreme 200R 2026", price: "₹1.35 - 1.45 Lakh*", rating: "4.7", image: "/img/hero.avif" },
    { name: "Royal Enfield Hunter 350", price: "₹1.50 - 1.75 Lakh*", rating: "4.8", image: "/img/royal-enfield.avif" },
    { name: "Honda Shine 125", price: "₹80,000 - 95,000*", rating: "4.7", image: "/img/honda.avif" },
  ],
  Tractor: [
    { name: "Mahindra 575 DI Pro", price: "₹9.50 - 10.50 Lakh*", rating: "4.8", image: "/img/Mahindra-Logo.png" },
    { name: "John Deere 5310", price: "₹11.50 - 12.50 Lakh*", rating: "4.7", image: "/img/Mahindra-Logo.png" },
    { name: "Swaraj 744 FE", price: "₹8.25 - 9.10 Lakh*", rating: "4.6", image: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Maruti e Vitara", price: "₹15.99 - 20.01 Lakh*", rating: "4.8", image: "/img/maruti.avif" },
    { name: "MG Windsor EV", price: "₹13.50 - 15.50 Lakh*", rating: "4.7", image: "/img/mg.png" },
    { name: "Hyundai Creta Electric", price: "₹17.99 - 23.50 Lakh*", rating: "4.8", image: "/img/hyundai.avif" },
  ],
};

const UPCOMING_BY_CATEGORY = {
  Car: [
    { name: "Tata Punch EV Facelift", meta: "1 Variant • Expected Feb 20, 2026", price: "₹12.00 - 15.00 Lakh*", image: "/img/tata.avif" },
    { name: "Toyota Urban Cruiser EBELLA", meta: "2 Variants • Expected Feb 28, 2026", price: "₹18.00 - 21.00 Lakh*", image: "/img/maruti.avif" },
    { name: "Mercedes-Benz V-Class", meta: "1 Variant • Expected Mar 04, 2026", price: "₹1.00 Cr*", image: "/img/hyundai.avif" },
  ],
  Bike: [
    { name: "Hero Karizma XMR 210", meta: "1 Variant • Expected Mar 2026", price: "₹1.70 Lakh*", image: "/img/hero.avif" },
    { name: "Bajaj Pulsar 400", meta: "2 Variants • Expected Apr 2026", price: "₹2.50 Lakh*", image: "/img/yamaha.avif" },
    { name: "TVS Apache RTX 310", meta: "1 Variant • Expected May 2026", price: "₹2.60 Lakh*", image: "/img/royal-enfield.avif" },
  ],
  Tractor: [
    { name: "Mahindra 6050 DI", meta: "1 Variant • Expected Mar 2026", price: "₹12.00 Lakh*", image: "/img/Mahindra-Logo.png" },
    { name: "John Deere 5405 GearPro", meta: "2 Variants • Expected Apr 2026", price: "₹13.50 Lakh*", image: "/img/Mahindra-Logo.png" },
    { name: "Sonalika Sikander RX 60", meta: "1 Variant • Expected May 2026", price: "₹10.80 Lakh*", image: "/img/Mahindra-Logo.png" },
  ],
  EV: [
    { name: "Tata Punch EV Facelift", meta: "2 Variants • Expected Feb 20, 2026", price: "₹12.00 - 15.00 Lakh*", image: "/img/tata.avif" },
    { name: "Hyundai Creta EV Long Range", meta: "2 Variants • Expected Mar 2026", price: "₹22.00 - 25.00 Lakh*", image: "/img/hyundai.avif" },
    { name: "Mahindra BE 6 Pack Three", meta: "2 Variants • Expected Mar 2026", price: "₹26.90 Lakh*", image: "/img/mg.png" },
  ],
};

const BUDGET_CHIPS_BY_CATEGORY = {
  Car: ["Under ₹5 Lakh", "₹5 - 10 Lakh", "₹10 - 15 Lakh", "₹15 - 20 Lakh", "₹20 - 35 Lakh", "Above ₹35 Lakh"],
  Bike: ["Under ₹75K", "₹75K - 1 Lakh", "₹1 - 1.5 Lakh", "₹1.5 - 2 Lakh", "Above ₹2 Lakh"],
  Tractor: ["Under ₹8 Lakh", "₹8 - 10 Lakh", "₹10 - 12 Lakh", "Above ₹12 Lakh"],
  EV: ["Under ₹10 Lakh", "₹10 - 15 Lakh", "₹15 - 25 Lakh", "₹25 - 60 Lakh", "Above ₹60 Lakh"],
};

const FAQS_BY_CATEGORY = {
  Car: [
    {
      q: "What are the New Car Launches in 2026?",
      a: "Volkswagen Tayron R-Line, Maruti e Vitara, Nissan Gravite, BMW X3, Jeep Meridian, and Hyundai i20 are featured in the 2026 car launch lineup.",
    },
    {
      q: "How can I compare variants and on-road prices?",
      a: "Select up to 3 vehicles using the Compare checkbox on any card, or filter by brand, body style, and launch month above.",
    },
    {
      q: "Which body styles are covered in the latest launches?",
      a: "The list includes SUVs, EV SUVs, luxury SUVs, and hatchbacks across multiple price brackets.",
    },
  ],
  Bike: [
    {
      q: "What are the New Bike Launches in 2026?",
      a: "Hero Xtreme 200R 2026, Bajaj Pulsar NS200, Honda Shine 100, Hero Super Splendor, Honda Shine 125, and Royal Enfield Hunter 350 are included.",
    },
    {
      q: "Which commuter and sports models are featured?",
      a: "Honda Shine 100, Honda Shine 125, and Hero Super Splendor cover daily commuting, while Hero Xtreme 200R and Pulsar NS200 focus on sporty riding.",
    },
  ],
  Tractor: [
    {
      q: "What are the New Tractor Launches in 2026?",
      a: "Mahindra 575 DI Pro, John Deere 5310, Eicher 480, Swaraj 744 FE, Sonalika Tiger DI 50, and Massey Ferguson 241 DI are listed.",
    },
    {
      q: "How do I pick the right tractor segment?",
      a: "Match the tractor segment—Compact, Utility, or Heavy Duty—with your land size, soil condition, and farming implements.",
    },
  ],
  EV: [
    {
      q: "What are the New EV Launches in 2026?",
      a: "Mercedes-Benz EQS SUV, Tata Xpres T EV, Maruti e Vitara, MG Windsor EV, Hyundai Creta Electric, and Kia EV6 Facelift are featured.",
    },
    {
      q: "What price range do these new EVs cover?",
      a: "They span accessible electric mobility starting around ₹5.59 Lakh up to luxury electric SUVs above ₹1 Crore.",
    },
  ],
};

const CATEGORIES = ["Car", "Bike", "Tractor", "EV"];
const CATEGORY_LABELS = {
  Car: "Cars",
  Bike: "Bikes & Scooters",
  Tractor: "Tractors",
  EV: "Electric Vehicles (EVs)",
};

export default function NewLaunches() {
  const [activeCategory, setActiveCategory] = useState("Car");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [compareIds, setCompareIds] = useState([]);
  const [expandedFaq, setExpandedFaq] = useState(0);

  const allVehicles = NEW_LAUNCHES_DATA[activeCategory] || [];

  const vehicles = useMemo(() => {
    return allVehicles.filter((v) => {
      if (selectedBrand && v.brand !== selectedBrand) return false;
      if (selectedStyle && v.segment !== selectedStyle) return false;
      if (selectedMonth) {
        const vMonth = getLaunchMonthFromDate(v.launchDate);
        if (vMonth !== selectedMonth) return false;
      }
      return true;
    });
  }, [allVehicles, selectedBrand, selectedStyle, selectedMonth]);

  const filters = CATEGORY_FILTERS[activeCategory] || CATEGORY_FILTERS.Car;
  const popularBrands = POPULAR_BRANDS_BY_CATEGORY[activeCategory] || [];
  const trendingVehicles = TRENDING_BY_CATEGORY[activeCategory] || [];
  const upcomingVehicles = UPCOMING_BY_CATEGORY[activeCategory] || [];
  const budgetChips = BUDGET_CHIPS_BY_CATEGORY[activeCategory] || [];
  const faqs = FAQS_BY_CATEGORY[activeCategory] || FAQS_BY_CATEGORY.Car;

  useEffect(() => {
    setSelectedBrand("");
    setSelectedStyle("");
    setSelectedMonth("");
    setSelectedBudget("");
    setCompareIds([]);
    setExpandedFaq(0);
  }, [activeCategory]);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setSelectedBrand("");
    setSelectedStyle("");
    setSelectedMonth("");
    setSelectedBudget("");
  };

  const hasFilters = Boolean(selectedBrand || selectedStyle || selectedMonth);

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
        {/* TOP HEADING & CATEGORY PILLS */}
        <section className="mb-5">
          <h1 className="text-2xl md:text-3xl font-bold text-[#0f172a] tracking-tight">
            New Launches 2026
          </h1>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Explore newly launched cars, bikes, tractors, and EVs in India
          </p>

          <div className="flex items-center gap-2.5 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const Icon =
                cat === "Car"
                  ? FaCarSide
                  : cat === "Bike"
                  ? FaMotorcycle
                  : cat === "Tractor"
                  ? FaTractor
                  : FaBolt;
              const isSelected = activeCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-semibold border transition whitespace-nowrap ${
                    isSelected
                      ? "bg-[#0f172a] text-white border-[#0f172a] shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
                  }`}
                >
                  <Icon className="text-xs" />
                  <span>{CATEGORY_LABELS[cat]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* NAVY BLUE HORIZONTAL FILTER BAR */}
        <section className="mb-6 bg-[#172554] rounded-xl p-3 shadow-xs border border-[#0f172a]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center">
            <div className="lg:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-medium rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Brand</option>
                {filters.brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-medium rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Body Style</option>
                {filters.styles.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-medium rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select Launch Month</option>
                {filters.launchMonths.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 flex gap-2">
              <button
                type="button"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-semibold py-2.5 px-4 rounded-lg inline-flex items-center justify-center gap-1.5 transition"
              >
                <span>Search Vehicles</span>
                <FaArrowRight className="text-[11px]" />
              </button>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-3 py-2.5 rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* MAIN 3-COLUMN GRID + NAVY SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT (8 cols): 3-COLUMN VEHICLE CARDS GRID */}
          <div className="lg:col-span-8">
            {compareIds.length > 0 && (
              <div className="mb-4 bg-[#0f172a] text-white px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">
                  Selected for Comparison: <strong>{compareIds.length}/3</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="text-blue-300 hover:underline font-medium"
                >
                  Clear Selection
                </button>
              </div>
            )}

            {vehicles.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
                <p className="text-sm font-bold text-slate-800 mb-1">
                  No vehicles match your selected filter
                </p>
                <p className="text-xs text-slate-500 mb-4">
                  Reset filters to view all 6 launches in this category.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-[#172554] text-white text-xs font-semibold px-4 py-2 rounded-lg"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {vehicles.map((vehicle) => {
                  const isChecked = compareIds.includes(vehicle.id);
                  return (
                    <div
                      key={vehicle.id}
                      className="bg-white rounded-xl border border-slate-200/90 hover:border-[#1e3a8a] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                    >
                      <div className="p-3.5">
                        {/* Top Badges Row */}
                        <div className="flex items-center gap-1.5 mb-2.5">
                          <span className="bg-[#0f172a] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                            {vehicle.badgeType}
                          </span>
                          <span className="bg-blue-50 text-[#1e3a8a] border border-blue-100 text-[10px] font-bold px-2 py-0.5 rounded">
                            {vehicle.segment}
                          </span>
                        </div>

                        {/* Vehicle Image */}
                        <div className="h-32 bg-gradient-to-b from-slate-50 to-slate-100/80 rounded-lg flex items-center justify-center p-2 mb-3 overflow-hidden">
                          <SafeImage
                            src={vehicle.image}
                            alt={vehicle.name}
                            fallbackSrc={categorySvgFallback(activeCategory)}
                            className="max-h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        {/* Title, Price, Meta */}
                        <h2 className="text-sm font-bold text-slate-900 truncate group-hover:text-[#1e3a8a] transition">
                          {vehicle.name}
                        </h2>
                        <p className="text-sm font-bold text-red-600 mt-0.5">
                          {vehicle.price}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1 truncate">
                          {vehicle.variants} Variant{vehicle.variants > 1 ? "s" : ""} • Launched: {vehicle.launchDate}
                        </p>
                      </div>

                      {/* Card Footer: Compare + Red & Outline Buttons */}
                      <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-100">
                        <label className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium mb-2.5 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleCompare(vehicle.id)}
                            className="rounded border-slate-300 text-[#1e3a8a] focus:ring-[#1e3a8a]"
                          />
                          <span>Compare</span>
                        </label>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold py-1.5 px-2 rounded transition text-center"
                          >
                            View Offers
                          </button>
                          <Link
                            to="/vehicles/popular"
                            className="flex-1 border border-slate-300 hover:border-[#1e3a8a] text-slate-700 hover:text-[#1e3a8a] text-[11px] font-semibold py-1.5 px-2 rounded transition text-center"
                          >
                            On-Road Price
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT (4 cols): NAVY HEADER SIDEBAR CARDS */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Popular Brands */}
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="bg-[#172554] text-white px-4 py-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Popular Brands
                </h3>
              </div>
              <div className="p-3.5">
                <div className="grid grid-cols-3 gap-2">
                  {popularBrands.slice(0, 9).map((brand) => (
                    <Link
                      key={brand.name}
                      to={`/vehicles?type=${activeCategory}&brand=${brand.name}`}
                      className="border border-slate-200/80 hover:border-[#1e3a8a] rounded-lg p-2 flex flex-col items-center justify-center bg-slate-50/40 hover:bg-blue-50/40 transition"
                    >
                      <div className="w-9 h-7 flex items-center justify-center">
                        <SafeImage
                          src={brand.logo}
                          alt={brand.name}
                          fallbackSrc={LOGO_IMAGE_FALLBACK}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-700 mt-1 truncate w-full text-center">
                        {brand.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Trending Popular Vehicles */}
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="bg-[#172554] text-white px-4 py-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Trending Popular {activeCategory}s
                </h3>
              </div>
              <div className="p-3.5 divide-y divide-slate-100">
                {trendingVehicles.map((item) => (
                  <div
                    key={item.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
                  >
                    <div className="w-16 h-11 bg-slate-100 rounded-md flex items-center justify-center p-1 shrink-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-bold text-red-600">
                        {item.price}
                      </p>
                      <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <FaStar className="text-amber-400" />
                        <span>{item.rating} rating</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Launches */}
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="bg-[#172554] text-white px-4 py-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Upcoming Launches
                </h3>
              </div>
              <div className="p-3.5 divide-y divide-slate-100">
                {upcomingVehicles.map((item) => (
                  <div
                    key={item.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
                  >
                    <div className="w-16 h-11 bg-slate-100 rounded-md flex items-center justify-center p-1 shrink-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] font-semibold text-red-600">
                        {item.price}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* BOTTOM BUDGET FILTER + FAQs */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5">
            <h3 className="text-sm font-bold text-[#0f172a] mb-3">
              Find {activeCategory}s by Budget
            </h3>
            <div className="flex flex-wrap gap-2">
              {budgetChips.map((chip) => {
                const activeChip = selectedBudget === chip;
                return (
                  <button
                    type="button"
                    key={chip}
                    onClick={() =>
                      setSelectedBudget((prev) => (prev === chip ? "" : chip))
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      activeChip
                        ? "bg-[#172554] text-white border-[#172554]"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1e3a8a]"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5">
            <h3 className="text-sm font-bold text-[#0f172a] mb-3">
              Frequently Asked Questions (FAQs)
            </h3>
            <div className="divide-y divide-slate-100">
              {faqs.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left text-xs md:text-sm font-semibold text-slate-800 hover:text-[#1e3a8a]"
                    >
                      <span>{faq.q}</span>
                      <FaChevronDown
                        className={`text-[11px] text-slate-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#1e3a8a]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}