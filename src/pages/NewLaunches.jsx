import { useState, useEffect, useMemo } from "react";
import {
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

const THEME = {
  navy: "#0F294A",
  navyDeep: "#091B33",
  sea: "#1E7FB0",
  seaDark: "#15638B",
  seaLight: "#38A3D1",
  seaTint: "#E6F3FA",
  softBg: "#F4F9FD",
};

const NEW_LAUNCHES_DATA = {
  Car: [
    {
      id: 1,
      name: "Volkswagen Tayron R-Line",
      brand: "Volkswagen",
      segment: "SUV",
      badgeType: "NEW LAUNCH",
      price: "₹46.99 Lakh*",
      image: "/img/TAYRONCAR.webp",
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
      image: "/img/marutievitara.jpg",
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
      image: "/img/NISSANGRAVITE.avif",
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
      image: "/img/BMW.avif",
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
      image: "/img/jeep.avif",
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
      image: "/img/i20.avif",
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
      image: "/img/heroxteam200.avif",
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
      image: "/img/pulser.avif",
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
      image: "/img/hondashine.avif",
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
      image: "/img/herospelander.webp",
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
      image: "/img/hondashine.avif",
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
      image: "/img/hunter.jpg",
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
      image: "/img/mahindratractor.webp",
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
      image: "/img/johndeertractor.webp",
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
      image: "/img/eicher480.webp",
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
      image: "/img/swaraj744.jpg",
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
      image: "/img/sonalika.jpg",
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
      image: "/img/masseytractor.jpg",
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
      image: "/img/mercedesbenz.avif",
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
      image: "/img/tataxpressev.avif",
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
      image: "/img/marutievitaraa.jpg",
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
      image: "/img/mgwinder.webp",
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
      image: "/img/CREATAEV.jpg",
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
      image: "/img/kiaev6.jpg",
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
    brands: [
      "Mahindra",
      "John Deere",
      "Sonalika",
      "Swaraj",
      "Eicher",
      "Massey Ferguson",
    ],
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
    {
      name: "Volkswagen Tayron R-Line",
      price: "₹46.90 Lakh*",
      rating: "4.8",
      image: "/img/tata.avif",
    },
    {
      name: "Maruti e Vitara",
      price: "₹16.90 - 20.01 Lakh*",
      rating: "4.8",
      image: "/img/maruti.avif",
    },
    {
      name: "Nissan Gravite",
      price: "₹5.65 - 8.94 Lakh*",
      rating: "4.9",
      image: "/img/mg.png",
    },
  ],
  Bike: [
    {
      name: "Hero Xtreme 200R 2026",
      price: "₹1.35 - 1.45 Lakh*",
      rating: "4.7",
      image: "/img/hero.avif",
    },
    {
      name: "Royal Enfield Hunter 350",
      price: "₹1.50 - 1.75 Lakh*",
      rating: "4.8",
      image: "/img/royal-enfield.avif",
    },
    {
      name: "Honda Shine 125",
      price: "₹80,000 - 95,000*",
      rating: "4.7",
      image: "/img/honda.avif",
    },
  ],
  Tractor: [
    {
      name: "Mahindra 575 DI Pro",
      price: "₹9.50 - 10.50 Lakh*",
      rating: "4.8",
      image: "/img/Mahindra-Logo.png",
    },
    {
      name: "John Deere 5310",
      price: "₹11.50 - 12.50 Lakh*",
      rating: "4.7",
      image: "/img/Mahindra-Logo.png",
    },
    {
      name: "Swaraj 744 FE",
      price: "₹8.25 - 9.10 Lakh*",
      rating: "4.6",
      image: "/img/Mahindra-Logo.png",
    },
  ],
  EV: [
    {
      name: "Maruti e Vitara",
      price: "₹15.99 - 20.01 Lakh*",
      rating: "4.8",
      image: "/img/maruti.avif",
    },
    {
      name: "MG Windsor EV",
      price: "₹13.50 - 15.50 Lakh*",
      rating: "4.7",
      image: "/img/mg.png",
    },
    {
      name: "Hyundai Creta Electric",
      price: "₹17.99 - 23.50 Lakh*",
      rating: "4.8",
      image: "/img/hyundai.avif",
    },
  ],
};

const UPCOMING_BY_CATEGORY = {
  Car: [
    {
      name: "Tata Punch EV Facelift",
      meta: "1 Variant • Expected Feb 20, 2026",
      price: "₹12.00 - 15.00 Lakh*",
      image: "/img/tata.avif",
    },
    {
      name: "Toyota Urban Cruiser EBELLA",
      meta: "2 Variants • Expected Feb 28, 2026",
      price: "₹18.00 - 21.00 Lakh*",
      image: "/img/maruti.avif",
    },
    {
      name: "Mercedes-Benz V-Class",
      meta: "1 Variant • Expected Mar 04, 2026",
      price: "₹1.00 Cr*",
      image: "/img/hyundai.avif",
    },
  ],
  Bike: [
    {
      name: "Hero Karizma XMR 210",
      meta: "1 Variant • Expected Mar 2026",
      price: "₹1.70 Lakh*",
      image: "/img/hero.avif",
    },
    {
      name: "Bajaj Pulsar 400",
      meta: "2 Variants • Expected Apr 2026",
      price: "₹2.50 Lakh*",
      image: "/img/yamaha.avif",
    },
    {
      name: "TVS Apache RTX 310",
      meta: "1 Variant • Expected May 2026",
      price: "₹2.60 Lakh*",
      image: "/img/royal-enfield.avif",
    },
  ],
  Tractor: [
    {
      name: "Mahindra 6050 DI",
      meta: "1 Variant • Expected Mar 2026",
      price: "₹12.00 Lakh*",
      image: "/img/Mahindra-Logo.png",
    },
    {
      name: "John Deere 5405 GearPro",
      meta: "2 Variants • Expected Apr 2026",
      price: "₹13.50 Lakh*",
      image: "/img/Mahindra-Logo.png",
    },
    {
      name: "Sonalika Sikander RX 60",
      meta: "1 Variant • Expected May 2026",
      price: "₹10.80 Lakh*",
      image: "/img/Mahindra-Logo.png",
    },
  ],
  EV: [
    {
      name: "Tata Punch EV Facelift",
      meta: "2 Variants • Expected Feb 20, 2026",
      price: "₹12.00 - 15.00 Lakh*",
      image: "/img/tata.avif",
    },
    {
      name: "Hyundai Creta EV Long Range",
      meta: "2 Variants • Expected Mar 2026",
      price: "₹22.00 - 25.00 Lakh*",
      image: "/img/hyundai.avif",
    },
    {
      name: "Mahindra BE 6 Pack Three",
      meta: "2 Variants • Expected Mar 2026",
      price: "₹26.90 Lakh*",
      image: "/img/mg.png",
    },
  ],
};

const BUDGET_CHIPS_BY_CATEGORY = {
  Car: [
    "Under ₹5 Lakh",
    "₹5 - 10 Lakh",
    "₹10 - 15 Lakh",
    "₹15 - 20 Lakh",
    "₹20 - 35 Lakh",
    "Above ₹35 Lakh",
  ],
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
  const [expandedFaq, setExpandedFaq] = useState(null);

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
    setExpandedFaq(null);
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
    <div
      className="min-h-screen text-slate-900"
      style={{ backgroundColor: THEME.softBg }}
    >
      <Header />

      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">
        {/* TOP HEADER BANNER & CATEGORY PILLS */}
        <section
          className="mb-6 rounded-2xl p-5 sm:p-6 border border-[#0F294A] shadow-sm text-white"
          style={{
            background: `linear-gradient(125deg, ${THEME.navyDeep} 0%, ${THEME.navy} 55%, ${THEME.sea} 100%)`,
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5"
                style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#E6F3FA" }}
              >
                Auto Bazar • 2026 Lineup
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                New Launches 2026
              </h1>
              <p className="text-xs md:text-sm text-sky-100 mt-1">
                Explore newly launched cars, bikes, tractors, and EVs in India
              </p>
            </div>

            <div
              className="self-start md:self-auto px-3.5 py-2 rounded-xl border border-white/15 text-xs font-bold"
              style={{ backgroundColor: "rgba(255,255,255,0.10)" }}
            >
              {vehicles.length} {CATEGORY_LABELS[activeCategory]} Listed
            </div>
          </div>

          <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-white/15 overflow-x-auto pb-1 scrollbar-hide">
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
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-bold border transition whitespace-nowrap ${isSelected
                    ? "bg-white border-white shadow-xs"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                    }`}
                  style={isSelected ? { color: THEME.navy } : undefined}
                >
                  <Icon className="text-xs" />
                  <span>{CATEGORY_LABELS[cat]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* NAVY + SEA BLUE HORIZONTAL FILTER BAR */}
        <section
          className="mb-6 rounded-2xl p-3.5 shadow-sm border border-[#0F294A]"
          style={{ backgroundColor: THEME.navy }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center">
            <div className="lg:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-semibold rounded-xl px-3 py-2.5 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#38A3D1]"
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
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-semibold rounded-xl px-3 py-2.5 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#38A3D1]"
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
                className="w-full bg-white text-slate-800 text-xs md:text-sm font-semibold rounded-xl px-3 py-2.5 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#38A3D1]"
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
                className="flex-1 text-white text-xs md:text-sm font-bold py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-1.5 transition hover:brightness-110 shadow-2xs"
                style={{ backgroundColor: THEME.sea }}
              >
                <span>Search Vehicles</span>
                <FaArrowRight className="text-[11px]" />
              </button>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-3 py-2.5 rounded-xl transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* MAIN GRID + SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT (8 cols): VEHICLE CARDS GRID */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {vehicles.map((vehicle) => {
                const isChecked = compareIds.includes(vehicle.id);
                return (
                  <div
                    key={vehicle.id}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-[#1E7FB0] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div className="p-3.5">
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <span
                          className="text-white text-[10px] font-bold px-2 py-0.5 rounded"
                          style={{ backgroundColor: THEME.navy }}
                        >
                          {vehicle.badgeType}
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: THEME.seaTint,
                            color: THEME.seaDark,
                          }}
                        >
                          {vehicle.segment}
                        </span>
                      </div>

                      <div className="h-36 sm:h-40 w-full rounded-xl mb-3 overflow-hidden border border-slate-200/70 bg-slate-100">
                        <SafeImage
                          src={vehicle.image}
                          alt={vehicle.name}
                          fallbackSrc={categorySvgFallback(activeCategory)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <h2
                        className="text-sm font-extrabold truncate group-hover:text-[#1E7FB0] transition"
                        style={{ color: THEME.navy }}
                      >
                        {vehicle.name}
                      </h2>
                      <p
                        className="text-sm font-extrabold mt-0.5"
                        style={{ color: THEME.seaDark }}
                      >
                        {vehicle.price}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 truncate">
                        {vehicle.variants} Variant
                        {vehicle.variants > 1 ? "s" : ""} • Launched:{" "}
                        {vehicle.launchDate}
                      </p>
                    </div>

                    <div className="px-3.5 pb-3.5 pt-2.5 border-t border-slate-100">
                      <label className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium mb-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCompare(vehicle.id)}
                          className="rounded border-slate-300"
                          style={{ accentColor: THEME.sea }}
                        />
                        <span>Compare</span>
                      </label>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          className="flex-1 text-white text-[11px] font-bold py-1.5 px-2 rounded-lg transition text-center whitespace-nowrap shrink-0 hover:brightness-105"
                          style={{ backgroundColor: THEME.sea }}
                        >
                          View Offers
                        </button>
                        <Link
                          to="/vehicles/popular"
                          className="flex-1 border border-slate-300 hover:border-[#1E7FB0] hover:bg-[#E6F3FA]/50 text-slate-700 hover:text-[#1E7FB0] text-[11px] font-bold py-1.5 px-2 rounded-lg transition text-center whitespace-nowrap shrink-0"
                        >
                          On-Road Price
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT (4 cols): NAVY + SEA BLUE SIDEBAR CARDS */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Popular Brands */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div
                className="text-white px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: THEME.navy }}
              >
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Popular Brands
                </h3>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.14)", color: "#E6F3FA" }}
                >
                  {activeCategory}
                </span>
              </div>
              <div className="p-3.5">
                <div className="grid grid-cols-3 gap-2">
                  {popularBrands.slice(0, 9).map((brand) => (
                    <Link
                      key={brand.name}
                      to={`/vehicles?type=${activeCategory}&brand=${brand.name}`}
                      className="border border-slate-200 hover:border-[#1E7FB0] rounded-xl p-2 flex flex-col items-center justify-center hover:bg-[#E6F3FA]/50 transition"
                      style={{ backgroundColor: THEME.softBg }}
                    >
                      <div className="w-9 h-7 flex items-center justify-center">
                        <SafeImage
                          src={brand.logo}
                          alt={brand.name}
                          fallbackSrc={LOGO_IMAGE_FALLBACK}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span
                        className="text-[10px] font-bold mt-1 truncate w-full text-center"
                        style={{ color: THEME.navy }}
                      >
                        {brand.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Trending Popular Vehicles */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div
                className="text-white px-4 py-3"
                style={{ backgroundColor: THEME.navy }}
              >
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
                    <div
                      className="w-16 h-11 rounded-lg flex items-center justify-center p-1 shrink-0 border border-slate-200/70"
                      style={{ backgroundColor: THEME.softBg }}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className="text-xs font-extrabold truncate"
                        style={{ color: THEME.navy }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-xs font-bold"
                        style={{ color: THEME.seaDark }}
                      >
                        {item.price}
                      </p>
                      <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <FaStar style={{ color: THEME.sea }} />
                        <span>{item.rating} rating</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Vehicles */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div
                className="text-white px-4 py-3"
                style={{ backgroundColor: THEME.navy }}
              >
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Upcoming {activeCategory}s
                </h3>
              </div>
              <div className="p-3.5 divide-y divide-slate-100">
                {upcomingVehicles.map((item) => (
                  <div
                    key={item.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
                  >
                    <div
                      className="w-16 h-11 rounded-lg flex items-center justify-center p-1 shrink-0 border border-slate-200/70"
                      style={{ backgroundColor: THEME.softBg }}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackSrc={categorySvgFallback(activeCategory)}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className="text-xs font-extrabold truncate"
                        style={{ color: THEME.navy }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-xs font-bold"
                        style={{ color: THEME.seaDark }}
                      >
                        {item.price}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* COLUMN LAYOUT: BUDGET + FAQs DROPDOWN (Same FAQ behavior: closed by default, opens on click) */}
        <section className="mt-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h3
              className="text-base sm:text-lg font-extrabold mb-4"
              style={{ color: THEME.navy }}
            >
              Find {CATEGORY_LABELS[activeCategory]} by Budget
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {budgetChips.map((chip) => {
                const isSelected = selectedBudget === chip;
                return (
                  <button
                    type="button"
                    key={chip}
                    onClick={() =>
                      setSelectedBudget((prev) => (prev === chip ? "" : chip))
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${isSelected
                        ? "text-white border-transparent shadow-2xs"
                        : "border-slate-200 hover:border-[#1E7FB0] hover:text-[#1E7FB0]"
                      }`}
                    style={
                      isSelected
                        ? { backgroundColor: THEME.sea }
                        : { backgroundColor: THEME.softBg, color: THEME.navy }
                    }
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {faqs.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <h3
                className="text-base sm:text-lg font-extrabold mb-4"
                style={{ color: THEME.navy }}
              >
                Frequently Asked Questions (FAQs)
              </h3>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {faqs.map((faq, idx) => {
                  const isOpen = expandedFaq === idx;
                  return (
                    <div key={idx} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setExpandedFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span
                          className="text-xs sm:text-sm font-bold leading-snug transition-colors"
                          style={{ color: isOpen ? THEME.sea : THEME.navy }}
                        >
                          {faq.q}
                        </span>
                        <FaChevronDown
                          className={`text-xs shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                            }`}
                          style={{ color: isOpen ? THEME.sea : THEME.navy }}
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-2.5 pr-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}