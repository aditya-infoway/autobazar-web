import { useState, useEffect, useMemo } from "react";
import {
  FaStar,
  FaCheckCircle,
  FaTimesCircle,
  FaGasPump,
  FaBolt,
  FaCog,
  FaShieldAlt,
  FaChevronRight,
  FaChevronLeft,
  FaChevronDown,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaUsers,
  FaSlidersH,
} from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SafeImage from "../components/ui/SafeImage";

const COLOR_HEX = {
  Red: "#dc2626",
  White: "#f8fafc",
  Blue: "#1e3a8a",
  Grey: "#64748b",
  Black: "#23396b",
  Silver: "#cbd5e1",
  "Prussian Blue": "#172554",
  "Empowered Oxide": "#7c2d12",
  Green: "#16a34a",
};

const CITY_MULTIPLIERS = {
  "New Delhi": 1.0,
  Mumbai: 1.04,
  Bangalore: 1.08,
  Pune: 1.03,
  Hyderabad: 1.05,
  Jaipur: 1.01,
  Lucknow: 1.0,
  Nagpur: 1.02,
};

const DATA = {
  Car: [
    {
      id: 1,
      name: "Tata Punch",
      brand: "Tata",
      badge: "5-Star Safety • Top SUV",
      price: "₹6.13 – 10.20 Lakh",
      baseExShowroomLakhs: 6.13,
      rating: 4.8,
      reviewCount: 324,
      image: "/img/TATAPUNCHH.jpg",
      mileage: "20.09 kmpl",
      engine: "1199 cc Petrol / CNG",
      chargingOrFuel: "Petrol / CNG",
      power: "88 PS / 115 Nm",
      transmission: "Manual / AMT",
      seating: "5 Seater",
      segment: "Micro SUV",
      pros: [
        "5-Star Global NCAP Safety Rating",
        "High Ground Clearance (187 mm)",
        "Solid Build Quality & Composed Ride",
      ],
      cons: [
        "Rear Seat Space for 3 Adults",
        "Average Performance in Highway Overtakes",
      ],
      colors: ["Red", "White", "Blue", "Grey"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune", "Hyderabad"],
        rtoLakhs: 0.55,
        insuranceLakhs: 0.35,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine", value: "1199 cc" },
        { label: "Mileage", value: "20.09 kmpl" },
        { label: "Transmission", value: "Manual / AMT" },
        { label: "Fuel Type", value: "Petrol / CNG" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "NCAP Rating", value: "5 Star" },
      ],
      latestUpdate:
        "The 2026 Tata Punch gets updated safety features, new connected tech and revised colours while retaining the proven 1.2L petrol engine.",
      expertSummary:
        "Tata Punch continues to be one of the safest and most practical micro SUVs in India. It offers a balanced ride, high seating position and solid build quality, making it ideal for both city and rough rural roads.",
      userReviewSummary: {
        rating: 4.8,
        count: 324,
        recommendPercent: 94,
        breakdown: [
          { label: "5 Star", percent: 72 },
          { label: "4 Star", percent: 20 },
          { label: "3 Star", percent: 6 },
          { label: "2 Star", percent: 1 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [
        {
          id: 1,
          user: "Rahul, Jaipur",
          rating: 5,
          title: "Perfect family micro SUV",
          comment:
            "Punch feels extremely safe and planted on highways. The ground clearance is very good for bad roads and speed breakers.",
          date: "Jan 2026",
        },
        {
          id: 2,
          user: "Sneha, Pune",
          rating: 4.5,
          title: "City friendly and comfortable",
          comment:
            "Easy to drive in traffic, light controls and compact size. Rear seat space could have been slightly better.",
          date: "Dec 2025",
        },
      ],
      versions: [
        {
          name: "Pure MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "20.09 kmpl",
          price: "₹6.13 Lakh",
          exShowroomLakhs: 6.13,
          tags: ["Base Model", "Value For Money"],
        },
        {
          name: "Adventure MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "20.09 kmpl",
          price: "₹6.99 Lakh",
          exShowroomLakhs: 6.99,
          tags: ["Most Popular"],
        },
        {
          name: "Accomplished AMT",
          fuel: "Petrol",
          transmission: "AMT",
          mileage: "19.0 kmpl",
          price: "₹8.25 Lakh",
          exShowroomLakhs: 8.25,
          tags: ["Automatic"],
        },
        {
          name: "Creative iCNG",
          fuel: "CNG",
          transmission: "Manual",
          mileage: "26.99 km/kg",
          price: "₹9.10 Lakh",
          exShowroomLakhs: 9.1,
          tags: ["Best Mileage", "CNG"],
        },
      ],
      similarVehicles: [
        {
          name: "Hyundai Exter",
          price: "₹6.13 – 10.28 Lakh",
          image: "/img/hyundaiexter.avif",
          tag: "Popular in segment",
        },
        {
          name: "Maruti Ignis",
          price: "₹5.99 – 8.16 Lakh",
          image: "/img/MARUTIIGNICC.jpg",
          tag: "Compact hatchback",
        },
        {
          name: "Nissan Magnite",
          price: "₹6.00 – 11.02 Lakh",
          image: "/img/nissanmagnite.avif",
          tag: "Spacious SUV",
        },
      ],
      gallery: ["/img/tatapunch.jpg", "/img/TATAPUNCHH.jpg", "/img/tatapunch.jpg"],
      faqs: [
        {
          q: "What is the on-road price of Tata Punch in New Delhi?",
          a: "On-road price of Tata Punch in New Delhi starts around ₹7.13 Lakh for the base variant. Prices may vary slightly by dealer and offers.",
        },
        {
          q: "Is Tata Punch a 5-star safety rated car?",
          a: "Yes, Tata Punch has received a 5-star safety rating in Global NCAP crash tests, making it one of the safest cars in its segment.",
        },
        {
          q: "Does Tata Punch get an automatic transmission?",
          a: "Yes, selected variants of Tata Punch are available with an AMT (automatic manual transmission).",
        },
      ],
    },
    {
      id: 2,
      name: "Maruti Suzuki Dzire",
      brand: "Maruti Suzuki",
      badge: "Best Seller • High Mileage",
      price: "₹6.79 – 10.14 Lakh",
      baseExShowroomLakhs: 6.79,
      rating: 4.7,
      reviewCount: 410,
      image: "/img/marutisuzukidesire.avif",
      mileage: "25.71 kmpl",
      engine: "1197 cc Petrol / CNG",
      chargingOrFuel: "Petrol / CNG",
      power: "81.5 PS / 111.7 Nm",
      transmission: "Manual / AMT",
      seating: "5 Seater",
      segment: "Compact Sedan",
      pros: ["Class-Leading Fuel Efficiency", "Low Service & Maintenance Cost"],
      cons: ["Firm Rear Suspension on Sharp Bumps", "Modest Boot Lip"],
      colors: ["Blue", "White", "Silver", "Red"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune"],
        rtoLakhs: 0.6,
        insuranceLakhs: 0.36,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine", value: "1197 cc" },
        { label: "Mileage", value: "25.71 kmpl" },
        { label: "Transmission", value: "Manual / AMT" },
        { label: "Fuel Type", value: "Petrol / CNG" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "Boot Space", value: "382 L" },
      ],
      latestUpdate:
        "Updated Dzire brings fresh styling, connected features, and strong mileage figures for daily commuters and families.",
      expertSummary:
        "A practical compact sedan with refined powertrains, smooth city drivability, and easy resale value.",
      userReviewSummary: {
        rating: 4.7,
        count: 410,
        recommendPercent: 92,
        breakdown: [
          { label: "5 Star", percent: 68 },
          { label: "4 Star", percent: 22 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [
        {
          id: 1,
          user: "Amit, Ahmedabad",
          rating: 5,
          title: "Great highway & city mileage",
          comment: "Smooth gearbox and very easy to maintain for family trips.",
          date: "Feb 2026",
        },
      ],
      versions: [
        {
          name: "LXi MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "24.79 kmpl",
          price: "₹6.79 Lakh",
          exShowroomLakhs: 6.79,
          tags: ["Base Model", "Value For Money"],
        },
        {
          name: "ZXi+ AMT",
          fuel: "Petrol",
          transmission: "AMT",
          mileage: "25.71 kmpl",
          price: "₹10.14 Lakh",
          exShowroomLakhs: 10.14,
          tags: ["Most Popular", "Automatic"],
        },
      ],
      similarVehicles: [
        {
          name: "Tata Punch",
          price: "₹6.13 – 10.20 Lakh",
          image: "/img/tatapunch.jpg",
          tag: "Micro SUV",
        },
        {
          name: "Hyundai Exter",
          price: "₹6.13 – 10.28 Lakh",
          image: "/img/hyundaiexter.avif",
          tag: "City SUV",
        },
      ],
      gallery: ["/img/desire.webp", "/img/desire.webp"],
      faqs: [
        {
          q: "What is the mileage of Maruti Suzuki Dzire?",
          a: "Claimed mileage goes up to 25.71 kmpl depending on the variant and transmission.",
        },
      ],
    },
    {
      id: 3,
      name: "Hyundai Exter",
      brand: "Hyundai",
      badge: "Feature Rich • Micro SUV",
      price: "₹6.13 – 10.28 Lakh",
      baseExShowroomLakhs: 6.13,
      rating: 4.6,
      reviewCount: 265,
      image: "/img/hyundaiexter.avif",
      mileage: "19.4 kmpl",
      engine: "1197 cc Petrol / CNG",
      chargingOrFuel: "Petrol / CNG",
      power: "83 PS / 113.8 Nm",
      transmission: "Manual / AMT",
      seating: "5 Seater",
      segment: "Micro SUV",
      pros: ["Polished Cabin & Feature List", "Smooth 4-Cylinder Engine"],
      cons: ["Polarising Front Styling", "Soft Suspension at High Speed"],
      colors: ["Red", "Blue", "White", "Grey"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune"],
        rtoLakhs: 0.54,
        insuranceLakhs: 0.34,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine", value: "1197 cc" },
        { label: "Mileage", value: "19.4 kmpl" },
        { label: "Transmission", value: "Manual / AMT" },
        { label: "Fuel Type", value: "Petrol / CNG" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "Ground Clearance", value: "185 mm" },
      ],
      latestUpdate:
        "Hyundai Exter continues to offer dual-cylinder CNG options and tech-loaded trims for 2026.",
      expertSummary:
        "A comfortable, feature-packed city SUV alternative with smooth engine refinement.",
      userReviewSummary: {
        rating: 4.6,
        count: 265,
        recommendPercent: 89,
        breakdown: [
          { label: "5 Star", percent: 63 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 8 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "EX MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "19.4 kmpl",
          price: "₹6.13 Lakh",
          exShowroomLakhs: 6.13,
          tags: ["Base Model"],
        },
        {
          name: "SX(O) Connect AMT",
          fuel: "Petrol",
          transmission: "AMT",
          mileage: "19.2 kmpl",
          price: "₹10.28 Lakh",
          exShowroomLakhs: 10.28,
          tags: ["Most Popular", "Automatic"],
        },
      ],
      similarVehicles: [
        {
          name: "Tata Punch",
          price: "₹6.13 – 10.20 Lakh",
          image: "/img/tatapunch.jpg",
          tag: "5-Star Safety",
        },
      ],
      gallery: ["/img/hyundaiexter.avif", "/img/hyundaiexter.avif"],
      faqs: [
        {
          q: "Does Hyundai Exter come with CNG?",
          a: "Yes, Hyundai Exter is offered with factory CNG options alongside petrol variants.",
        },
      ],
    },
    {
      id: 4,
      name: "Kia Seltos",
      brand: "Kia",
      badge: "Premium Compact SUV",
      price: "₹10.90 – 20.35 Lakh",
      baseExShowroomLakhs: 10.9,
      rating: 4.7,
      reviewCount: 298,
      image: "/img/kiasonet.webp",
      mileage: "17.7 kmpl",
      engine: "1.5L Petrol / Diesel",
      chargingOrFuel: "Petrol / Diesel",
      power: "115 PS / 144 Nm",
      transmission: "MT / IVT / AT",
      seating: "5 Seater",
      segment: "Compact SUV",
      pros: ["Upscale Interior & Tech", "Multiple Engine & Gearbox Choices"],
      cons: ["Top Variants Get Pricey", "Firm Ride Over Broken Patches"],
      colors: ["White", "Black", "Blue", "Red"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Hyderabad"],
        rtoLakhs: 1.05,
        insuranceLakhs: 0.55,
        othersLakhs: 0.15,
      },
      keySpecs: [
        { label: "Engine", value: "1497 cc" },
        { label: "Mileage", value: "17.7 kmpl" },
        { label: "Transmission", value: "MT / IVT / AT" },
        { label: "Fuel Type", value: "Petrol / Diesel" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "Boot Space", value: "433 L" },
      ],
      latestUpdate:
        "Kia Seltos remains a strong contender in the compact SUV space with modern cabin tech and safety suites.",
      expertSummary:
        "Well-rounded compact SUV for buyers wanting style, features, and highway composure.",
      userReviewSummary: {
        rating: 4.7,
        count: 298,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 67 },
          { label: "4 Star", percent: 23 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "HTE 1.5 Petrol",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "17.0 kmpl",
          price: "₹10.90 Lakh",
          exShowroomLakhs: 10.9,
          tags: ["Base Model"],
        },
        {
          name: "HTX IVT",
          fuel: "Petrol",
          transmission: "IVT",
          mileage: "17.7 kmpl",
          price: "₹16.59 Lakh",
          exShowroomLakhs: 16.59,
          tags: ["Most Popular", "Automatic"],
        },
      ],
      similarVehicles: [
        {
          name: "MG Hector",
          price: "₹13.99 – 22.24 Lakh",
          image: "/img/mghector.webp",
          tag: "Spacious SUV",
        },
      ],
      gallery: ["/img/kiasonet.webp", "/img/kiasonet.webp"],
      faqs: [
        {
          q: "What engines are available in Kia Seltos?",
          a: "Kia Seltos offers petrol, turbo-petrol, and diesel options depending on the trim.",
        },
      ],
    },
    {
      id: 5,
      name: "MG Hector",
      brand: "MG",
      badge: "Spacious Family SUV",
      price: "₹13.99 – 22.24 Lakh",
      baseExShowroomLakhs: 13.99,
      rating: 4.5,
      reviewCount: 185,
      image: "/img/mghector.webp",
      mileage: "13.79 kmpl",
      engine: "1.5L Turbo Petrol",
      chargingOrFuel: "Petrol",
      power: "143 PS / 250 Nm",
      transmission: "MT / CVT",
      seating: "5 Seater",
      segment: "Mid-Size SUV",
      pros: ["Generous Cabin & Legroom", "Large Infotainment Display"],
      cons: ["Modest Fuel Efficiency", "Touch-Heavy Controls"],
      colors: ["Red", "White", "Black", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune"],
        rtoLakhs: 1.35,
        insuranceLakhs: 0.68,
        othersLakhs: 0.18,
      },
      keySpecs: [
        { label: "Engine", value: "1451 cc Turbo" },
        { label: "Mileage", value: "13.79 kmpl" },
        { label: "Transmission", value: "MT / CVT" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "Boot Space", value: "587 L" },
      ],
      latestUpdate:
        "MG Hector focuses on spacious family comfort and connected features for 2026.",
      expertSummary:
        "Ideal for buyers prioritizing cabin space, rear comfort, and feature-rich interiors.",
      userReviewSummary: {
        rating: 4.5,
        count: 185,
        recommendPercent: 86,
        breakdown: [
          { label: "5 Star", percent: 58 },
          { label: "4 Star", percent: 28 },
          { label: "3 Star", percent: 9 },
          { label: "2 Star", percent: 3 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Style 1.5 Turbo MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "13.79 kmpl",
          price: "₹13.99 Lakh",
          exShowroomLakhs: 13.99,
          tags: ["Base Model"],
        },
        {
          name: "Sharp Pro CVT",
          fuel: "Petrol",
          transmission: "CVT",
          mileage: "12.79 kmpl",
          price: "₹19.85 Lakh",
          exShowroomLakhs: 19.85,
          tags: ["Most Popular", "Automatic"],
        },
      ],
      similarVehicles: [
        {
          name: "Kia Seltos",
          price: "₹10.90 – 20.35 Lakh",
          image: "/img/kiasonet.webp",
          tag: "Compact SUV",
        },
      ],
      gallery: ["/img/mghector.webp", "/img/mghector.webp"],
      faqs: [
        {
          q: "Is MG Hector good for family road trips?",
          a: "Yes, its wide cabin, flat rear floor, and large boot make it comfortable for family travel.",
        },
      ],
    },
    {
      id: 6,
      name: "Maruti Suzuki Swift",
      brand: "Maruti Suzuki",
      badge: "Sporty City Hatchback",
      price: "₹6.49 – 9.60 Lakh",
      baseExShowroomLakhs: 6.49,
      rating: 4.6,
      reviewCount: 312,
      image: "/img/marutisuzukiswift.jpeg",
      mileage: "24.8 kmpl",
      engine: "1.2L Z-Series Petrol",
      chargingOrFuel: "Petrol / CNG",
      power: "81.5 PS / 111.7 Nm",
      transmission: "Manual / AMT",
      seating: "5 Seater",
      segment: "Hatchback",
      pros: ["Agile Handling in City Traffic", "Strong Mileage Figures"],
      cons: ["Compact Rear Legroom for Tall Adults", "Modest Boot Space"],
      colors: ["Red", "Blue", "White", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune"],
        rtoLakhs: 0.58,
        insuranceLakhs: 0.34,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine", value: "1197 cc" },
        { label: "Mileage", value: "24.8 kmpl" },
        { label: "Transmission", value: "Manual / AMT" },
        { label: "Fuel Type", value: "Petrol / CNG" },
        { label: "Seating Capacity", value: "5 Seater" },
        { label: "Boot Space", value: "265 L" },
      ],
      latestUpdate:
        "Swift continues with its nimble city dynamics and fuel-efficient powertrain options.",
      expertSummary:
        "A peppy, easy-to-park hatchback suited for daily commuters and young drivers.",
      userReviewSummary: {
        rating: 4.6,
        count: 312,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 65 },
          { label: "4 Star", percent: 24 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "LXi MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "24.8 kmpl",
          price: "₹6.49 Lakh",
          exShowroomLakhs: 6.49,
          tags: ["Base Model"],
        },
        {
          name: "ZXi+ AMT",
          fuel: "Petrol",
          transmission: "AMT",
          mileage: "25.75 kmpl",
          price: "₹9.60 Lakh",
          exShowroomLakhs: 9.6,
          tags: ["Most Popular", "Automatic"],
        },
      ],
      similarVehicles: [
        {
          name: "Maruti Suzuki Dzire",
          price: "₹6.79 – 10.14 Lakh",
          image: "/img/desire.webp",
          tag: "Compact Sedan",
        },
      ],
      gallery: ["/img/marutisuzukiswift.jpeg", "/img/marutisuzukiswift.jpeg"],
      faqs: [
        {
          q: "What is the mileage of Maruti Suzuki Swift?",
          a: "Claimed mileage reaches up to 24.8–25.75 kmpl depending on the variant.",
        },
      ],
    },
  ],
  Bike: [
    {
      id: 1,
      name: "Hero Splendor Plus",
      brand: "Hero",
      badge: "Best Selling Commuter",
      price: "₹75,000 – 90,000",
      baseExShowroomLakhs: 0.75,
      rating: 4.7,
      reviewCount: 540,
      image: "/img/herospelander.webp",
      mileage: "65 kmpl",
      engine: "97.2 cc",
      chargingOrFuel: "Petrol",
      power: "8.02 PS / 8.05 Nm",
      transmission: "4-Speed Manual",
      seating: "2 Seater",
      segment: "Commuter Bike",
      pros: ["Excellent Real-World Mileage", "Ultra Low Maintenance Cost"],
      cons: ["Basic Instrument Cluster", "Classic Design Feels Dated"],
      colors: ["Red", "Blue", "Black", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.06,
        insuranceLakhs: 0.045,
        othersLakhs: 0.015,
      },
      keySpecs: [
        { label: "Engine", value: "97.2 cc" },
        { label: "Mileage", value: "65 kmpl" },
        { label: "Transmission", value: "4-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "112 kg" },
        { label: "Fuel Tank", value: "9.8 L" },
      ],
      latestUpdate:
        "Hero Splendor Plus continues to be the highest selling commuter motorcycle with updated colour options for 2026.",
      expertSummary:
        "If you want a no-nonsense, fuel efficient and extremely low maintenance bike for daily office runs, the Splendor Plus still remains a top choice.",
      userReviewSummary: {
        rating: 4.7,
        count: 540,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 65 },
          { label: "4 Star", percent: 24 },
          { label: "3 Star", percent: 8 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [
        {
          id: 1,
          user: "Deepak, Kota",
          rating: 5,
          title: "Best mileage bike",
          comment:
            "Gets superb mileage and very low maintenance cost. Perfect for long daily commutes.",
          date: "Dec 2025",
        },
      ],
      versions: [
        {
          name: "Splendor Plus Drum",
          fuel: "Petrol",
          transmission: "4-Speed",
          mileage: "65 kmpl",
          price: "₹75,000",
          exShowroomLakhs: 0.75,
          tags: ["Most Popular"],
        },
        {
          name: "Splendor Plus i3s",
          fuel: "Petrol",
          transmission: "4-Speed",
          mileage: "68 kmpl",
          price: "₹82,000",
          exShowroomLakhs: 0.82,
          tags: ["Best Mileage"],
        },
      ],
      similarVehicles: [
        {
          name: "Honda Shine",
          price: "₹79,000 – 95,000",
          image: "/img/hondashine.avif",
          tag: "125cc commuter",
        },
      ],
      gallery: ["/img/herospelander.webp", "/img/herospelander.webp", "/img/herospelander.webp"],
      faqs: [
        {
          q: "What is the real-world mileage of Hero Splendor Plus?",
          a: "Owners typically report between 60-70 kmpl in mixed city and highway riding conditions.",
        },
      ],
    },
    {
      id: 2,
      name: "Honda Shine 125",
      brand: "Honda",
      badge: "Smooth 125cc Commuter",
      price: "₹79,000 – 95,000",
      baseExShowroomLakhs: 0.79,
      rating: 4.7,
      reviewCount: 380,
      image: "/img/herospelander.webp",
      mileage: "55 kmpl",
      engine: "123.94 cc",
      chargingOrFuel: "Petrol",
      power: "10.74 PS / 11 Nm",
      transmission: "5-Speed Manual",
      seating: "2 Seater",
      segment: "125cc Commuter",
      pros: ["Refined 125cc Engine", "Comfortable Upright Ergonomics"],
      cons: ["Conservative Styling", "Basic Feature Set"],
      colors: ["Black", "Red", "Blue", "Grey"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.065,
        insuranceLakhs: 0.05,
        othersLakhs: 0.015,
      },
      keySpecs: [
        { label: "Engine", value: "123.94 cc" },
        { label: "Mileage", value: "55 kmpl" },
        { label: "Transmission", value: "5-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "113 kg" },
        { label: "Fuel Tank", value: "10.5 L" },
      ],
      latestUpdate:
        "Honda Shine 125 continues to be a dependable daily rider with a 5-speed gearbox.",
      expertSummary:
        "Great pick if you want a bit more punch and a 5th gear over a 100cc commuter.",
      userReviewSummary: {
        rating: 4.7,
        count: 380,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 64 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 8 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Shine 125 Drum",
          fuel: "Petrol",
          transmission: "5-Speed",
          mileage: "55 kmpl",
          price: "₹79,000",
          exShowroomLakhs: 0.79,
          tags: ["Most Popular"],
        },
        {
          name: "Shine 125 Disc",
          fuel: "Petrol",
          transmission: "5-Speed",
          mileage: "55 kmpl",
          price: "₹84,500",
          exShowroomLakhs: 0.845,
          tags: ["Best Mileage"],
        },
      ],
      similarVehicles: [
        {
          name: "Hero Splendor Plus",
          price: "₹75,000 – 90,000",
          image: "/img/herospelander.webp",
          tag: "Commuter King",
        },
      ],
      gallery: ["/img/hondashine.avif", "/img/hondashine.avif"],
      faqs: [
        {
          q: "Does Honda Shine 125 have a 5-speed gearbox?",
          a: "Yes, Honda Shine 125 comes paired with a 5-speed manual transmission.",
        },
      ],
    },
    {
      id: 3,
      name: "Royal Enfield Classic 350",
      brand: "Royal Enfield",
      badge: "Iconic Retro Cruiser",
      price: "₹1.93 – 2.30 Lakh",
      baseExShowroomLakhs: 1.93,
      rating: 4.8,
      reviewCount: 460,
      image: "/img/royalenfilled.avif",
      mileage: "35 kmpl",
      engine: "349 cc Air-Oil Cooled",
      chargingOrFuel: "Petrol",
      power: "20.2 PS / 27 Nm",
      transmission: "5-Speed Manual",
      seating: "2 Seater",
      segment: "Retro Roadster",
      pros: ["Timeless Road Presence", "Relaxed Mid-Range Torque"],
      cons: ["Heavier Kerb Weight", "Firm Rear Suspension"],
      colors: ["Red", "Black", "Blue", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.16,
        insuranceLakhs: 0.09,
        othersLakhs: 0.025,
      },
      keySpecs: [
        { label: "Engine", value: "349 cc" },
        { label: "Mileage", value: "35 kmpl" },
        { label: "Transmission", value: "5-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "195 kg" },
        { label: "Fuel Tank", value: "13 L" },
      ],
      latestUpdate:
        "Classic 350 remains a favourite for weekend rides and classic styling lovers.",
      expertSummary:
        "Offers character, thump, and relaxed cruising for both city and highway runs.",
      userReviewSummary: {
        rating: 4.8,
        count: 460,
        recommendPercent: 93,
        breakdown: [
          { label: "5 Star", percent: 70 },
          { label: "4 Star", percent: 21 },
          { label: "3 Star", percent: 6 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Halcyon",
          fuel: "Petrol",
          transmission: "5-Speed",
          mileage: "35 kmpl",
          price: "₹2.20 Lakh",
          exShowroomLakhs: 2.2,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [
        {
          name: "Yamaha MT-15",
          price: "₹1.68 – 1.74 Lakh",
          image: "/img/yamahamt.avif",
          tag: "Streetfighter",
        },
      ],
      gallery: ["/img/royalenfilled.avif", "/img/royalenfilled.avif"],
      faqs: [
        {
          q: "What is the engine capacity of Royal Enfield Classic 350?",
          a: "It is powered by a 349 cc single-cylinder engine.",
        },
      ],
    },
    {
      id: 4,
      name: "Yamaha MT-15 V2",
      brand: "Yamaha",
      badge: "Agile Streetfighter",
      price: "₹1.68 – 1.74 Lakh",
      baseExShowroomLakhs: 1.68,
      rating: 4.7,
      reviewCount: 230,
      image: "/img/yamahamt.avif",
      mileage: "48 kmpl",
      engine: "155 cc Liquid-Cooled",
      chargingOrFuel: "Petrol",
      power: "18.4 PS / 14.1 Nm",
      transmission: "6-Speed Manual",
      seating: "2 Seater",
      segment: "Street Bike",
      pros: ["Sharp Handling & Lightweight", "6-Speed Gearbox with Assist & Slipper"],
      cons: ["Compact Pillion Seat", "Sporty Riding Posture"],
      colors: ["Blue", "Black", "Grey"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.14,
        insuranceLakhs: 0.08,
        othersLakhs: 0.02,
      },
      keySpecs: [
        { label: "Engine", value: "155 cc" },
        { label: "Mileage", value: "48 kmpl" },
        { label: "Transmission", value: "6-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "141 kg" },
        { label: "Fuel Tank", value: "10 L" },
      ],
      latestUpdate:
        "MT-15 V2 continues to attract young riders with responsive top-end and cornering agility.",
      expertSummary:
        "Fun, light, and capable street bike for spirited daily rides.",
      userReviewSummary: {
        rating: 4.7,
        count: 230,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 67 },
          { label: "4 Star", percent: 23 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "MT-15 Deluxe",
          fuel: "Petrol",
          transmission: "6-Speed",
          mileage: "48 kmpl",
          price: "₹1.74 Lakh",
          exShowroomLakhs: 1.74,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [
        {
          name: "Hero Xtreme 200R",
          price: "₹1.35 – 1.45 Lakh",
          image: "/img/heroxtream.avif",
          tag: "Sports Commuter",
        },
      ],
      gallery: ["/img/yamahamt.avif", "/img/yamahamt.avif"],
      faqs: [
        {
          q: "Does Yamaha MT-15 have a 6-speed gearbox?",
          a: "Yes, it comes with a 6-speed transmission.",
        },
      ],
    },
    {
      id: 5,
      name: "Hero Xtreme 200R",
      brand: "Hero",
      badge: "Value Sports Commuter",
      price: "₹1.35 – 1.45 Lakh",
      baseExShowroomLakhs: 1.35,
      rating: 4.5,
      reviewCount: 155,
      image: "/img/heroxtream200.avif",
      mileage: "40 kmpl",
      engine: "199.6 cc",
      chargingOrFuel: "Petrol",
      power: "18.1 PS / 17.15 Nm",
      transmission: "5-Speed Manual",
      seating: "2 Seater",
      segment: "Sports Commuter",
      pros: ["Accessible Price Point", "Upright & Comfortable Stance"],
      cons: ["Misses 6th Gear", "Modest Top-End Rush"],
      colors: ["Red", "Black", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.11,
        insuranceLakhs: 0.07,
        othersLakhs: 0.02,
      },
      keySpecs: [
        { label: "Engine", value: "199.6 cc" },
        { label: "Mileage", value: "40 kmpl" },
        { label: "Transmission", value: "5-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "149 kg" },
        { label: "Fuel Tank", value: "12.5 L" },
      ],
      latestUpdate:
        "Practical option for riders stepping up from 125cc–150cc bikes.",
      expertSummary:
        "Balanced everyday posture with low-end pull for city riding.",
      userReviewSummary: {
        rating: 4.5,
        count: 155,
        recommendPercent: 87,
        breakdown: [
          { label: "5 Star", percent: 59 },
          { label: "4 Star", percent: 27 },
          { label: "3 Star", percent: 10 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Single Disc ABS",
          fuel: "Petrol",
          transmission: "5-Speed",
          mileage: "40 kmpl",
          price: "₹1.35 Lakh",
          exShowroomLakhs: 1.35,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [
        {
          name: "Honda Shine 125",
          price: "₹79,000 – 95,000",
          image: "/img/hondashine.avif",
          tag: "125cc Commuter",
        },
      ],
      gallery: ["/img/heroxteam200.avif"],
      faqs: [
        {
          q: "Is Hero Xtreme 200R good for daily office travel?",
          a: "Yes, its upright seating and low-end torque suit daily rides.",
        },
      ],
    },
    {
      id: 6,
      name: "Honda SP 125",
      brand: "Honda",
      badge: "Modern 125cc Pick",
      price: "₹87,000 – 92,000",
      baseExShowroomLakhs: 0.87,
      rating: 4.7,
      reviewCount: 290,
      image: "/img/herosp.avif",
      mileage: "60 kmpl",
      engine: "123.94 cc",
      chargingOrFuel: "Petrol",
      power: "10.87 PS / 10.9 Nm",
      transmission: "5-Speed Manual",
      seating: "2 Seater",
      segment: "125cc Commuter",
      pros: ["High Mileage for a 125cc", "Sharp Styling & Digital Meter"],
      cons: ["Thin Tyres for Wet Corners", "Basic Rear Brake Setup"],
      colors: ["Blue", "Black", "Red", "Grey"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        rtoLakhs: 0.075,
        insuranceLakhs: 0.055,
        othersLakhs: 0.015,
      },
      keySpecs: [
        { label: "Engine", value: "123.94 cc" },
        { label: "Mileage", value: "60 kmpl" },
        { label: "Transmission", value: "5-Speed" },
        { label: "Fuel Type", value: "Petrol" },
        { label: "Kerb Weight", value: "116 kg" },
        { label: "Fuel Tank", value: "11.2 L" },
      ],
      latestUpdate:
        "Popular sportier 125cc commuter with strong fuel economy.",
      expertSummary:
        "Great middle ground between economy and modern commuter styling.",
      userReviewSummary: {
        rating: 4.7,
        count: 290,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 66 },
          { label: "4 Star", percent: 24 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Disc Variant",
          fuel: "Petrol",
          transmission: "5-Speed",
          mileage: "60 kmpl",
          price: "₹92,000",
          exShowroomLakhs: 0.92,
          tags: ["Most Popular", "Best Mileage"],
        },
      ],
      similarVehicles: [
        {
          name: "Hero Splendor Plus",
          price: "₹75,000 – 90,000",
          image: "/img/herospelander.webp",
          tag: "Commuter",
        },
      ],
      gallery: ["/img/herosp.avif"],
      faqs: [
        {
          q: "What is the mileage of Honda SP 125?",
          a: "Riders commonly report around 55–65 kmpl in regular use.",
        },
      ],
    },
  ],
  Tractor: [
    {
      id: 1,
      name: "Mahindra 575 DI",
      brand: "Mahindra",
      badge: "Heavy Duty • 45 HP",
      price: "₹8.50 – 9.50 Lakh",
      baseExShowroomLakhs: 8.5,
      rating: 4.6,
      reviewCount: 190,
      image: "/img/mahindratractor.webp",
      mileage: "Fuel Efficient",
      engine: "45 HP / 4-Cylinder",
      chargingOrFuel: "Diesel",
      power: "45 HP / 38 PTO HP",
      transmission: "8F + 2R Manual",
      seating: "Utility Tractor",
      segment: "Utility Tractor",
      pros: ["Powerful 4-Cylinder Engine", "Strong Build & 1600 kg Lift"],
      cons: ["Basic Cabin Comfort", "No Modern Digital Features"],
      colors: ["Red"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.4,
        insuranceLakhs: 0.25,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine Power", value: "45 HP" },
        { label: "Drive", value: "2WD" },
        { label: "Lifting Capacity", value: "1600 kg" },
        { label: "Brakes", value: "Oil Immersed Brakes" },
        { label: "Clutch", value: "Dual Clutch" },
        { label: "PTO HP", value: "38 HP" },
      ],
      latestUpdate:
        "Mahindra 575 DI is now available with improved hydraulics and better fuel efficiency for 2026.",
      expertSummary:
        "A proven workhorse tractor suitable for farming as well as haulage duties with reliable performance.",
      userReviewSummary: {
        rating: 4.6,
        count: 190,
        recommendPercent: 89,
        breakdown: [
          { label: "5 Star", percent: 60 },
          { label: "4 Star", percent: 27 },
          { label: "3 Star", percent: 9 },
          { label: "2 Star", percent: 3 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "575 DI XP Plus",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹8.50 Lakh",
          exShowroomLakhs: 8.5,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/mahindratractor.webp"],
      faqs: [
        {
          q: "Is Mahindra 575 DI suitable for farming as well as haulage?",
          a: "Yes, it works well for both farm operations and haulage.",
        },
      ],
    },
    {
      id: 2,
      name: "John Deere 5310",
      brand: "John Deere",
      badge: "55 HP • High Torque",
      price: "₹11.50 – 12.50 Lakh",
      baseExShowroomLakhs: 11.5,
      rating: 4.7,
      reviewCount: 140,
      image: "/img/johndeertractor.webp",
      mileage: "Fuel Efficient",
      engine: "55 HP / 3-Cylinder Turbo",
      chargingOrFuel: "Diesel",
      power: "55 HP / 46.7 PTO HP",
      transmission: "9F + 3R Collar Shift",
      seating: "Utility Tractor",
      segment: "Heavy Utility Tractor",
      pros: ["High Torque Backup", "Smooth Gearbox Operation"],
      cons: ["Higher Initial Price", "Spares Costlier in Remote Areas"],
      colors: ["Green"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.55,
        insuranceLakhs: 0.32,
        othersLakhs: 0.12,
      },
      keySpecs: [
        { label: "Engine Power", value: "55 HP" },
        { label: "Drive", value: "2WD / 4WD" },
        { label: "Lifting Capacity", value: "2000 kg" },
        { label: "Brakes", value: "Oil Immersed Disc" },
        { label: "Clutch", value: "Dual Clutch" },
        { label: "PTO HP", value: "46.7 HP" },
      ],
      latestUpdate:
        "Preferred for heavy implements like rotavator, MB plough, and baler.",
      expertSummary:
        "Strong PTO output and lifting capacity for demanding farm tasks.",
      userReviewSummary: {
        rating: 4.7,
        count: 140,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 65 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "5310 GearPro",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹11.50 Lakh",
          exShowroomLakhs: 11.5,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/johndeertractor.webp"],
      faqs: [
        {
          q: "What is the lifting capacity of John Deere 5310?",
          a: "It offers up to 2000 kg lifting capacity.",
        },
      ],
    },
    {
      id: 3,
      name: "Swaraj 744 FE",
      brand: "Swaraj",
      badge: "48 HP • All-Rounder",
      price: "₹8.25 – 9.10 Lakh",
      baseExShowroomLakhs: 8.25,
      rating: 4.6,
      reviewCount: 175,
      image: "/img/swaraj744.jpg",
      mileage: "Fuel Efficient",
      engine: "48 HP / 3-Cylinder",
      chargingOrFuel: "Diesel",
      power: "48 HP / 41.8 PTO HP",
      transmission: "8F + 2R Sliding Mesh",
      seating: "Utility Tractor",
      segment: "Utility Tractor",
      pros: ["Easy Serviceability", "Strong Haulage Pull"],
      cons: ["Basic Steering Effort on Non-PS", "Simple Dash"],
      colors: ["Red"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.38,
        insuranceLakhs: 0.24,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine Power", value: "48 HP" },
        { label: "Drive", value: "2WD" },
        { label: "Lifting Capacity", value: "1700 kg" },
        { label: "Brakes", value: "Oil Immersed" },
        { label: "Clutch", value: "Single / Dual" },
        { label: "PTO HP", value: "41.8 HP" },
      ],
      latestUpdate:
        "Widely trusted across North and Central India for everyday farm and trolley work.",
      expertSummary:
        "Dependable, easy-to-maintain tractor with steady field performance.",
      userReviewSummary: {
        rating: 4.6,
        count: 175,
        recommendPercent: 88,
        breakdown: [
          { label: "5 Star", percent: 61 },
          { label: "4 Star", percent: 26 },
          { label: "3 Star", percent: 9 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "744 FE",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹8.25 Lakh",
          exShowroomLakhs: 8.25,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/swaraj744.jpg"],
      faqs: [],
    },
    {
      id: 4,
      name: "Eicher 480",
      brand: "Eicher",
      badge: "45 HP • Mileage Focused",
      price: "₹8.50 – 10.50 Lakh",
      baseExShowroomLakhs: 8.5,
      rating: 4.5,
      reviewCount: 120,
      image: "/img/eicher480.webp",
      mileage: "Fuel Efficient",
      engine: "45 HP / 3-Cylinder",
      chargingOrFuel: "Diesel",
      power: "45 HP / 38.2 PTO HP",
      transmission: "8F + 2R Manual",
      seating: "Utility Tractor",
      segment: "Utility Tractor",
      pros: ["Good Fuel Economy", "Easy Clutch & Controls"],
      cons: ["Moderate Lift Capacity", "Basic Cabin"],
      colors: ["Red"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.4,
        insuranceLakhs: 0.25,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine Power", value: "45 HP" },
        { label: "Drive", value: "2WD" },
        { label: "Lifting Capacity", value: "1470 kg" },
        { label: "Brakes", value: "Oil Immersed" },
        { label: "Clutch", value: "Dual Clutch" },
        { label: "PTO HP", value: "38.2 HP" },
      ],
      latestUpdate: "Suited for medium-sized farms and cultivator work.",
      expertSummary: "Sensible fuel consumption with straightforward mechanics.",
      userReviewSummary: {
        rating: 4.5,
        count: 120,
        recommendPercent: 86,
        breakdown: [
          { label: "5 Star", percent: 58 },
          { label: "4 Star", percent: 28 },
          { label: "3 Star", percent: 10 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "480 Prima G3",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹8.50 Lakh",
          exShowroomLakhs: 8.5,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/eicher480.webp"],
      faqs: [],
    },
    {
      id: 5,
      name: "Sonalika Tiger DI 50",
      brand: "Sonalika",
      badge: "52 HP • Modern Utility",
      price: "₹8.90 – 9.85 Lakh",
      baseExShowroomLakhs: 8.9,
      rating: 4.6,
      reviewCount: 110,
      image: "/img/sonalika.jpg",
      mileage: "Fuel Efficient",
      engine: "52 HP / 3-Cylinder",
      chargingOrFuel: "Diesel",
      power: "52 HP / 44 PTO HP",
      transmission: "12F + 12R Shuttle",
      seating: "Utility Tractor",
      segment: "Utility Tractor",
      pros: ["Versatile Gear Options", "Strong Hydraulic Lift"],
      cons: ["Turning Radius Could Be Tighter", "Firm Seat Cushion"],
      colors: ["Blue"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.42,
        insuranceLakhs: 0.26,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine Power", value: "52 HP" },
        { label: "Drive", value: "2WD / 4WD" },
        { label: "Lifting Capacity", value: "2000 kg" },
        { label: "Brakes", value: "Oil Immersed" },
        { label: "Clutch", value: "Double Clutch" },
        { label: "PTO HP", value: "44 HP" },
      ],
      latestUpdate: "Built for multi-crop farming and loader/trolley tasks.",
      expertSummary: "Good hydraulic lift and gearing versatility in the 50 HP class.",
      userReviewSummary: {
        rating: 4.6,
        count: 110,
        recommendPercent: 88,
        breakdown: [
          { label: "5 Star", percent: 60 },
          { label: "4 Star", percent: 26 },
          { label: "3 Star", percent: 10 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Tiger DI 50",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹8.90 Lakh",
          exShowroomLakhs: 8.9,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/sonalika.jpg"],
      faqs: [],
    },
    {
      id: 6,
      name: "Massey Ferguson 241 DI",
      brand: "Massey Ferguson",
      badge: "42 HP • Compact & Reliable",
      price: "₹7.40 – 8.20 Lakh",
      baseExShowroomLakhs: 7.4,
      rating: 4.6,
      reviewCount: 150,
      image: "/img/masseytractor.jpg",
      mileage: "Fuel Efficient",
      engine: "42 HP / 3-Cylinder",
      chargingOrFuel: "Diesel",
      power: "42 HP / 35.7 PTO HP",
      transmission: "8F + 2R Sliding Mesh",
      seating: "Utility Tractor",
      segment: "Compact Utility",
      pros: ["Compact Maneuverability", "Proven Hydraulics"],
      cons: ["Moderate Power for Heavy Implements", "Basic Styling"],
      colors: ["Red"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        rtoLakhs: 0.35,
        insuranceLakhs: 0.22,
        othersLakhs: 0.1,
      },
      keySpecs: [
        { label: "Engine Power", value: "42 HP" },
        { label: "Drive", value: "2WD" },
        { label: "Lifting Capacity", value: "1700 kg" },
        { label: "Brakes", value: "Oil Immersed" },
        { label: "Clutch", value: "Dual Clutch" },
        { label: "PTO HP", value: "35.7 HP" },
      ],
      latestUpdate: "Popular choice for small-to-medium landholdings.",
      expertSummary: "Easy to handle in narrow plots with steady fuel economy.",
      userReviewSummary: {
        rating: 4.6,
        count: 150,
        recommendPercent: 89,
        breakdown: [
          { label: "5 Star", percent: 62 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 9 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "241 DI Maha Shakti",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹7.40 Lakh",
          exShowroomLakhs: 7.4,
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/masseytractor.jpg"],
      faqs: [],
    },
  ],
  EV: [
    {
      id: 1,
      name: "Tata Nexon.ev",
      brand: "Tata",
      badge: "Top Rated EV • 5-Star Safety",
      price: "₹14.49 – 19.99 Lakh",
      baseExShowroomLakhs: 14.49,
      rating: 4.6,
      reviewCount: 212,
      image: "/img/tatanexon.jpg",
      mileage: "312 km/charge",
      engine: "40.5 kWh Battery",
      chargingOrFuel: "56 min (DC Fast)",
      power: "129 PS / 245 Nm",
      transmission: "Automatic",
      seating: "5 Seater",
      segment: "Electric SUV",
      pros: ["Long Real-World Range", "5-Star Safety Rating"],
      cons: ["DC Fast Charging Time", "Limited Charging Infra in Small Towns"],
      colors: ["Prussian Blue", "Empowered Oxide", "White"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.72,
        othersLakhs: 0.22,
      },
      keySpecs: [
        { label: "Battery", value: "40.5 kWh" },
        { label: "Range", value: "312 km (ARAI)" },
        { label: "Charging", value: "10-80% in 56 min (DC fast)" },
        { label: "Power", value: "129 PS" },
        { label: "Torque", value: "245 Nm" },
        { label: "Drive Type", value: "FWD" },
      ],
      latestUpdate:
        "Nexon EV now gets a larger battery option and updated connected car tech for 2026.",
      expertSummary:
        "Among the most practical and affordable electric SUVs with strong performance and robust safety.",
      userReviewSummary: {
        rating: 4.6,
        count: 212,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 62 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 9 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 2 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Creative + MR",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "312 km/charge",
          price: "₹14.49 Lakh",
          exShowroomLakhs: 14.49,
          tags: ["Most Popular"],
        },
        {
          name: "Empowered + LR",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "465 km/charge",
          price: "₹16.99 Lakh",
          exShowroomLakhs: 16.99,
          tags: ["Long Range"],
        },
      ],
      similarVehicles: [
        {
          name: "MG Windsor EV",
          price: "₹13.50 – 15.50 Lakh",
          image: "/img/mgwinder.webp",
          tag: "Lounge EV",
        },
      ],
      gallery: [
        "/img/TATANEXONEVV.jpg",
        "/img/TATANEXONEVV.jpg",
        "/img/TATANEXONEVV.jpg",
      ],
      faqs: [
        {
          q: "What is the driving range of Tata Nexon EV on a full charge?",
          a: "The claimed range is 312 km (ARAI). In real-world mixed usage, owners typically see 230-260 km per charge.",
        },
      ],
    },
    {
      id: 2,
      name: "MG Windsor EV",
      brand: "MG",
      badge: "Spacious Aero EV",
      price: "₹13.50 – 15.50 Lakh",
      baseExShowroomLakhs: 13.5,
      rating: 4.7,
      reviewCount: 178,
      image: "/img/mgwinderwebp",
      mileage: "331 km/charge",
      engine: "38 kWh Battery",
      chargingOrFuel: "55 min (DC Fast)",
      power: "136 PS / 200 Nm",
      transmission: "Automatic",
      seating: "5 Seater",
      segment: "Electric CUV",
      pros: ["Reclining Rear Seats", "Quiet & Smooth Cabin"],
      cons: ["Touchscreen Reliance", "Subtle Exterior Styling"],
      colors: ["White", "Black", "Grey"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.65,
        othersLakhs: 0.2,
      },
      keySpecs: [
        { label: "Battery", value: "38 kWh" },
        { label: "Range", value: "331 km (ARAI)" },
        { label: "Charging", value: "10-80% in 55 min" },
        { label: "Power", value: "136 PS" },
        { label: "Torque", value: "200 Nm" },
        { label: "Drive Type", value: "FWD" },
      ],
      latestUpdate: "Popular family EV with generous rear space.",
      expertSummary: "Comfort-first electric car for urban and weekend use.",
      userReviewSummary: {
        rating: 4.7,
        count: 178,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 66 },
          { label: "4 Star", percent: 24 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Excite",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "331 km/charge",
          price: "₹13.50 Lakh",
          exShowroomLakhs: 13.5,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [
        {
          name: "Tata Nexon.ev",
          price: "₹14.49 – 19.99 Lakh",
          image: "/img/tatanexon.jpg",
          tag: "Electric SUV",
        },
      ],
      gallery: ["/img/mgwinder.webp", "/img/mgwinder.webp"],
      faqs: [],
    },
    {
      id: 3,
      name: "Maruti e Vitara",
      brand: "Maruti Suzuki",
      badge: "New Electric SUV",
      price: "₹15.99 – 20.01 Lakh",
      baseExShowroomLakhs: 15.99,
      rating: 4.7,
      reviewCount: 132,
      image: "/img/EVITARA.jpg",
      mileage: "500 km/charge",
      engine: "49 / 61 kWh Battery",
      chargingOrFuel: "DC Fast Charge",
      power: "144 PS / 189 Nm",
      transmission: "Automatic",
      seating: "5 Seater",
      segment: "Electric SUV",
      pros: ["Strong Claimed Range", "Modern SUV Stance"],
      cons: ["Higher Top-Trim Pricing", "Charging Network Expanding"],
      colors: ["Blue", "White", "Grey"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.78,
        othersLakhs: 0.22,
      },
      keySpecs: [
        { label: "Battery", value: "49 / 61 kWh" },
        { label: "Range", value: "Up to 500 km" },
        { label: "Charging", value: "DC Fast Supported" },
        { label: "Power", value: "144 PS" },
        { label: "Torque", value: "189 Nm" },
        { label: "Drive Type", value: "FWD" },
      ],
      latestUpdate: "Key EV launch with competitive range and connected tech.",
      expertSummary: "Strong addition to the mid-size electric SUV lineup.",
      userReviewSummary: {
        rating: 4.7,
        count: 132,
        recommendPercent: 90,
        breakdown: [
          { label: "5 Star", percent: 65 },
          { label: "4 Star", percent: 25 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Delta 49 kWh",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "350+ km/charge",
          price: "₹15.99 Lakh",
          exShowroomLakhs: 15.99,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/EVITARA.jpg"],
      faqs: [],
    },
    {
      id: 4,
      name: "Ather 450X",
      brand: "Ather",
      badge: "Smart Performance Scooter",
      price: "₹1.26 – 1.55 Lakh",
      baseExShowroomLakhs: 1.26,
      rating: 4.7,
      reviewCount: 340,
      image: "/img/ather450.jpg",
      mileage: "150 km/charge",
      engine: "3.7 kWh Battery",
      chargingOrFuel: "Fast Charge",
      power: "6.4 kW / 26 Nm",
      transmission: "Automatic",
      seating: "2 Seater",
      segment: "Electric Scooter",
      pros: ["Crisp Handling & Smart Display", "Quick City Acceleration"],
      cons: ["Firm Ride Over Rough Patches", "Higher Cost Than Petrol Scooters"],
      colors: ["Grey", "White", "Black"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.08,
        othersLakhs: 0.02,
      },
      keySpecs: [
        { label: "Battery", value: "3.7 kWh" },
        { label: "Range", value: "150 km (IDC)" },
        { label: "Charging", value: "Home & Fast Grid" },
        { label: "Power", value: "6.4 kW" },
        { label: "Top Speed", value: "90 km/h" },
        { label: "Drive Type", value: "Belt Drive" },
      ],
      latestUpdate: "Popular smart e-scooter for daily urban commuting.",
      expertSummary: "Engaging to ride in traffic with connected features.",
      userReviewSummary: {
        rating: 4.7,
        count: 340,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 67 },
          { label: "4 Star", percent: 23 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "450X 3.7 kWh",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "150 km/charge",
          price: "₹1.46 Lakh",
          exShowroomLakhs: 1.46,
          tags: ["Most Popular", "Long Range"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/ather450.jpg", "/img/ahter450.jpg"],
      faqs: [],
    },
    {
      id: 5,
      name: "Ola S1 Pro",
      brand: "Ola Electric",
      badge: "High-Range E-Scooter",
      price: "₹1.15 – 1.35 Lakh",
      baseExShowroomLakhs: 1.15,
      rating: 4.4,
      reviewCount: 280,
      image: "/img/ola.jpg",
      mileage: "195 km/charge",
      engine: "4 kWh Battery",
      chargingOrFuel: "Home Charger",
      power: "11 kW Peak",
      transmission: "Automatic",
      seating: "2 Seater",
      segment: "Electric Scooter",
      pros: ["Strong Claimed Range", "Generous Underseat Storage"],
      cons: ["Service Experience Varies by City", "Touchscreen Ergonomics"],
      colors: ["Blue", "Black", "White"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.075,
        othersLakhs: 0.02,
      },
      keySpecs: [
        { label: "Battery", value: "4 kWh" },
        { label: "Range", value: "195 km (IDC)" },
        { label: "Charging", value: "Portable Charger" },
        { label: "Power", value: "11 kW" },
        { label: "Top Speed", value: "120 km/h" },
        { label: "Drive Type", value: "Mid-Drive" },
      ],
      latestUpdate: "Competitive range and feature set for budget-conscious EV riders.",
      expertSummary: "High-range commuter scooter with strong straight-line pace.",
      userReviewSummary: {
        rating: 4.4,
        count: 280,
        recommendPercent: 84,
        breakdown: [
          { label: "5 Star", percent: 55 },
          { label: "4 Star", percent: 27 },
          { label: "3 Star", percent: 11 },
          { label: "2 Star", percent: 4 },
          { label: "1 Star", percent: 3 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "S1 Pro 4 kWh",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "195 km/charge",
          price: "₹1.35 Lakh",
          exShowroomLakhs: 1.35,
          tags: ["Long Range"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/ola.jpg", "/img/ola.jpg"],
      faqs: [],
    },
    {
      id: 6,
      name: "Hyundai Creta Electric",
      brand: "Hyundai",
      badge: "Family Electric SUV",
      price: "₹17.99 – 23.50 Lakh",
      baseExShowroomLakhs: 17.99,
      rating: 4.7,
      reviewCount: 164,
      image: "/img/CRETAEV.jpg",
      mileage: "473 km/charge",
      engine: "51.4 kWh Battery",
      chargingOrFuel: "58 min (DC Fast)",
      power: "171 PS / 253 Nm",
      transmission: "Automatic",
      seating: "5 Seater",
      segment: "Electric SUV",
      pros: ["Familiar & Comfortable Cabin", "Strong Power & Range"],
      cons: ["Premium Pricing in Top Trims", "Subtle EV Distinction"],
      colors: ["White", "Blue", "Black"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        rtoLakhs: 0.0,
        insuranceLakhs: 0.85,
        othersLakhs: 0.25,
      },
      keySpecs: [
        { label: "Battery", value: "51.4 kWh" },
        { label: "Range", value: "473 km (ARAI)" },
        { label: "Charging", value: "10-80% in 58 min" },
        { label: "Power", value: "171 PS" },
        { label: "Torque", value: "253 Nm" },
        { label: "Drive Type", value: "FWD" },
      ],
      latestUpdate: "Brings familiar SUV comfort with electric powertrains.",
      expertSummary: "Practical family electric SUV with strong performance.",
      userReviewSummary: {
        rating: 4.7,
        count: 164,
        recommendPercent: 91,
        breakdown: [
          { label: "5 Star", percent: 67 },
          { label: "4 Star", percent: 23 },
          { label: "3 Star", percent: 7 },
          { label: "2 Star", percent: 2 },
          { label: "1 Star", percent: 1 },
        ],
      },
      reviews: [],
      versions: [
        {
          name: "Executive 42 kWh",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "390 km/charge",
          price: "₹17.99 Lakh",
          exShowroomLakhs: 17.99,
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/CREATAEV.jpg", "/img/CREATAEV.jpg"],
      faqs: [],
    },
  ],
};

const CATEGORIES = ["Car", "Bike", "Tractor", "EV"];

const CATEGORY_LABELS = {
  Car: "Cars",
  Bike: "Bikes",
  Tractor: "Tractors",
  EV: "EVs",
};

const DETAIL_TABS = [
  { id: "specs", label: "Key Specifications" },
  { id: "variants", label: "Variants & Pricing" },
  { id: "reviews", label: "User Reviews" },
  { id: "verdict", label: "Expert Verdict" },
];

export default function PopularVehicles() {
  const [active, setActive] = useState("Car");
  const [selectedModelIdx, setSelectedModelIdx] = useState(0);

  const categoryModels = DATA[active] || [];
  const vehicle = categoryModels[selectedModelIdx] || categoryModels[0];
  const activeLabel = CATEGORY_LABELS[active] || active;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(vehicle.colors?.[0] || "");
  const [selectedCity, setSelectedCity] = useState(
    vehicle.onRoadPrice?.baseCity || ""
  );
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [activeDetailTab, setActiveDetailTab] = useState("specs");
  const [variantFilter, setVariantFilter] = useState("All");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [relatedIndex, setRelatedIndex] = useState(0);

  const [loanAmountLakhs, setLoanAmountLakhs] = useState(
    Math.max(0.5, Number((vehicle.baseExShowroomLakhs * 0.8).toFixed(2)))
  );
  const [tenureYears, setTenureYears] = useState(5);
  const [interestRate, setInterestRate] = useState(8.75);

  const galleryImages =
    vehicle.gallery && vehicle.gallery.length > 0
      ? vehicle.gallery
      : [vehicle.image];

  const relatedVehicles = vehicle.similarVehicles || [];
  const hasRelated = relatedVehicles.length > 0;

  useEffect(() => {
    setSelectedModelIdx(0);
  }, [active]);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColor(vehicle.colors?.[0] || "");
    setSelectedCity(vehicle.onRoadPrice?.baseCity || "");
    setSelectedVariantIdx(0);
    setVariantFilter("All");
    setOpenFaqIndex(0);
    setRelatedIndex(0);
    setLoanAmountLakhs(
      Math.max(0.5, Number((vehicle.baseExShowroomLakhs * 0.8).toFixed(2)))
    );
  }, [active, selectedModelIdx, vehicle]);

  const onRoadBreakup = useMemo(() => {
    const activeVersion =
      vehicle.versions?.[selectedVariantIdx] || vehicle.versions?.[0];
    const exShowroom =
      activeVersion?.exShowroomLakhs ?? vehicle.baseExShowroomLakhs;
    const mult = CITY_MULTIPLIERS[selectedCity] || 1.0;

    const rto = Number(((vehicle.onRoadPrice?.rtoLakhs || 0) * mult).toFixed(2));
    const insurance = Number(
      ((vehicle.onRoadPrice?.insuranceLakhs || 0) * mult).toFixed(2)
    );
    const others = Number((vehicle.onRoadPrice?.othersLakhs || 0).toFixed(2));
    const total = Number((exShowroom + rto + insurance + others).toFixed(2));

    const formatVal = (valInLakhs) => {
      if (valInLakhs === 0) return "₹0";
      if (valInLakhs < 1) {
        return `₹${Math.round(valInLakhs * 100)}k`;
      }
      return `₹${valInLakhs.toFixed(2)} L`;
    };

    return {
      exShowroom: formatVal(exShowroom),
      rto: formatVal(rto),
      insurance: formatVal(insurance),
      others: formatVal(others),
      total: `₹${total.toFixed(2)} Lakh`,
    };
  }, [vehicle, selectedCity, selectedVariantIdx]);

  const monthlyEmi = useMemo(() => {
    const principal = loanAmountLakhs * 100000;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) return Math.round(principal / months);
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  }, [loanAmountLakhs, tenureYears, interestRate]);

  const versionFilters = [
    "All",
    ...Array.from(
      new Set((vehicle.versions || []).flatMap((v) => v.tags || []))
    ),
  ];

  const filteredVersions =
    variantFilter === "All"
      ? vehicle.versions || []
      : (vehicle.versions || []).filter((v) =>
        (v.tags || []).includes(variantFilter)
      );

  const maxLoanSlider = Math.max(
    1,
    Math.ceil(vehicle.baseExShowroomLakhs * 1.1)
  );

  return (
    <div className="bg-white min-h-screen text-[#0f172a]">
      <Header />

      <main className="container mx-auto px-4 py-6 md:py-10 max-w-[1400px]">


        {/* PAGE HEADING & CATEGORY FILTER PILLS */}
        <section
          className="mb-6 rounded-2xl p-5 sm:p-6 border border-[#0F294A] shadow-sm text-white"
          style={{
            background:
              "linear-gradient(125deg, #091B33 0%, #0F294A 55%, #1E7FB0 100%)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5"
                style={{ backgroundColor: "rgba(255,255,255,0.16)", color: "#E6F3FA" }}
              >
                Auto Bazar • Popular Picks
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                Popular {activeLabel} in India
              </h1>
              <p className="mt-1 text-xs md:text-sm text-sky-100">
                Explore India&apos;s most popular {activeLabel.toLowerCase()}, compare
                prices, specs, and on-road calculations.
              </p>
            </div>

            <div
              className="self-start md:self-auto px-3.5 py-2 rounded-xl border border-white/15 text-xs font-bold"
              style={{ backgroundColor: "rgba(255,255,255,0.10)" }}
            >
              {active === "EV" ? "Electric (EVs)" : CATEGORY_LABELS[active]}
            </div>
          </div>

          {/* CATEGORY FILTER PILLS */}
          <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-white/15 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const Icon =
                cat === "Car"
                  ? FaCarSide
                  : cat === "Bike"
                    ? FaMotorcycle
                    : cat === "Tractor"
                      ? FaTractor
                      : FaBolt;
              const isSelected = active === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm font-bold border transition-all whitespace-nowrap ${isSelected
                    ? "bg-white border-white shadow-xs"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                    }`}
                  style={isSelected ? { color: "#0F294A" } : undefined}
                >
                  <Icon className="text-xs" />
                  <span>
                    {cat === "EV" ? "Electric (EVs)" : CATEGORY_LABELS[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6 MODELS SWITCHER STRIP FOR ACTIVE CATEGORY (NAVY BLUE) */}
        <div className="flex items-center gap-2 mb-7 overflow-x-auto pb-1">
          {categoryModels.map((item, idx) => {
            const activeModel = idx === selectedModelIdx;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setSelectedModelIdx(idx)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition whitespace-nowrap ${activeModel
                  ? "bg-[#172554] text-white border-[#172554]"
                  : "bg-[#172554]/5 text-[#1E7FB0] border-[#1E7FB0]/30 hover:bg-[#172554] hover:text-white hover:border-[#172554]"
                  }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* HERO VEHICLE SHOWCASE CARD */}
        <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 relative rounded-xl bg-white border border-slate-200/70 h-[270px] md:h-[330px] flex flex-col items-center justify-center p-4 overflow-hidden">
            <div className="absolute top-3.5 left-3.5 bg-[#172554] text-white px-3 py-1 rounded-lg shadow-xs">
              <span className="text-xs font-bold tracking-wider uppercase">
                {vehicle.brand}
              </span>
            </div>

            {vehicle.badge && (
              <div className="absolute top-3.5 right-3.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                <FaStar className="text-emerald-500 text-[11px]" />
                <span>{vehicle.badge}</span>
              </div>
            )}

            <SafeImage
              src={galleryImages[activeImageIdx] || vehicle.image}
              alt={vehicle.name}
              className="max-h-[200px] md:max-h-[235px] w-auto object-contain transition-transform duration-300 hover:scale-105"
            />

            {galleryImages.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-2.5 py-1.5 rounded-lg border border-slate-200 shadow-xs flex items-center gap-2">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-6 h-4 rounded overflow-hidden border transition ${activeImageIdx === idx
                      ? "border-[#172554] ring-2 ring-[#1E7FB0]/30"
                      : "border-slate-300 opacity-60 hover:opacity-100"
                      }`}
                    title={`View ${idx + 1}`}
                  >
                    <SafeImage
                      src={imgSrc}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl md:text-3xl font-bold text-[#0f172a]">
                  {vehicle.name}
                </h2>
                <div className="flex items-center gap-1.5 text-sm">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-xs" />
                    ))}
                  </div>
                  <span className="font-bold text-slate-800">
                    {vehicle.rating.toFixed(1)}
                  </span>
                  <span className="text-[#1E7FB0] text-xs font-semibold">
                    ({vehicle.reviewCount} Reviews)
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-2xl font-bold text-red-600">
                  {vehicle.price}
                </p>
                <p className="text-xs text-slate-400">Ex-Showroom Price</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-4">
                <MiniSpecTile
                  icon={active === "EV" ? FaBolt : FaGasPump}
                  iconColor="text-emerald-600"
                  label={active === "EV" ? "Range" : "Mileage"}
                  value={vehicle.mileage}
                />
                <MiniSpecTile
                  icon={FaCog}
                  iconColor="text-[#1E7FB0]"
                  label={active === "EV" ? "Battery" : "Engine"}
                  value={vehicle.engine}
                />
                <MiniSpecTile
                  icon={FaBolt}
                  iconColor="text-amber-500"
                  label={active === "EV" ? "Charging" : "Fuel Type"}
                  value={vehicle.chargingOrFuel}
                />
                <MiniSpecTile
                  icon={FaSlidersH}
                  iconColor="text-rose-600"
                  label="Power"
                  value={vehicle.power}
                />
                <MiniSpecTile
                  icon={FaCog}
                  iconColor="text-[#0f172a]"
                  label="Transmission"
                  value={vehicle.transmission}
                />
                <MiniSpecTile
                  icon={FaUsers}
                  iconColor="text-[#1E7FB0]"
                  label="Category"
                  value={vehicle.seating}
                />
              </div>

              {vehicle.colors && vehicle.colors.length > 0 && (
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">
                    Colors:
                  </span>
                  <div className="flex items-center gap-2">
                    {vehicle.colors.map((color) => (
                      <button
                        type="button"
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        title={color}
                        className={`w-5 h-5 rounded-full border transition ${selectedColor === color
                          ? "ring-2 ring-offset-1 ring-[#0f172a] border-white scale-110"
                          : "border-slate-300"
                          }`}
                        style={{
                          backgroundColor: COLOR_HEX[color] || "#94a3b8",
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-600 font-medium">
                    {selectedColor}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-slate-100">
              <button
                type="button"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-xs transition"
              >
                View Offers
              </button>
              <a
                href="#calculators"
                className="bg-[#172554] hover:bg-[#1E7FB0] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition"
              >
                Calculate On-Road Price
              </a>
            </div>
          </div>
        </section>

        {/* ON-ROAD PRICE CALCULATOR & INTERACTIVE EMI SLIDERS */}
        <section
          id="calculators"
          className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-white border-b border-slate-200 px-6 py-3.5">
                <h3 className="text-base font-bold text-[#1E7FB0]">On-Road Price Calculator</h3>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Select State / City:
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E7FB0]"
                    >
                      {(vehicle.onRoadPrice?.cities || ["New Delhi"]).map(
                        (city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5">
                      Variant:
                    </label>
                    <select
                      value={selectedVariantIdx}
                      onChange={(e) =>
                        setSelectedVariantIdx(Number(e.target.value))
                      }
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E7FB0]"
                    >
                      {(vehicle.versions || []).map((ver, idx) => (
                        <option key={ver.name} value={idx}>
                          {ver.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 px-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Ex-Showroom</span>
                    <p className="font-bold text-slate-900 sm:mt-0.5">
                      {onRoadBreakup.exShowroom}
                    </p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">RTO</span>
                    <p className="font-bold text-slate-900 sm:mt-0.5">
                      {onRoadBreakup.rto}
                    </p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Insurance</span>
                    <p className="font-bold text-slate-900 sm:mt-0.5">
                      {onRoadBreakup.insurance}
                    </p>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Fastag &amp; Others</span>
                    <p className="font-bold text-slate-900 sm:mt-0.5">
                      {onRoadBreakup.others}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">
                  Est. On-Road Price in {selectedCity}:
                </span>
                <span className="text-xl font-bold text-red-600">
                  {onRoadBreakup.total}
                </span>
              </div>
              <button
                type="button"
                className="w-full bg-[#172554] hover:bg-[#1E7FB0] text-white py-2.5 rounded-lg text-sm font-semibold transition"
              >
                Get Dealer Quotes
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-white border-b border-slate-200 px-6 py-3.5">
                <h3 className="text-base font-bold text-[#1E7FB0]">EMI &amp; Loan Calculator</h3>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500 font-medium">
                      Loan Amount
                    </span>
                    <span className="font-bold text-slate-900">
                      ₹{loanAmountLakhs} Lakh
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={maxLoanSlider}
                    step={0.1}
                    value={loanAmountLakhs}
                    onChange={(e) => setLoanAmountLakhs(Number(e.target.value))}
                    className="w-full accent-[#0f172a] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-500">Tenure</span>
                      <span className="font-bold text-slate-900">
                        {tenureYears} Years
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={7}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-[#0f172a] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-500">Interest Rate</span>
                      <span className="font-bold text-slate-900">
                        {interestRate}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={7}
                      max={15}
                      step={0.25}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#0f172a] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <div className="flex items-center justify-between mb-3 pt-3 border-t border-slate-100">
                <span className="text-sm font-semibold text-slate-700">
                  Estimated EMI:
                </span>
                <span className="text-xl font-bold text-red-600">
                  ₹{monthlyEmi.toLocaleString("en-IN")}/mo
                </span>
              </div>
              <button
                type="button"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg text-sm font-semibold transition"
              >
                Check Loan Eligibility
              </button>
            </div>
          </div>
        </section>

        {/* TABBED DETAILS SECTION */}
        <section className="mt-8">
          {/* Pill Tabs matching Navy + Sea Blue theme */}
          <div className="bg-white rounded-2xl border border-slate-200 p-2 flex gap-2 overflow-x-auto shadow-xs">
            {DETAIL_TABS.map((tab) => {
              const isTabActive = activeDetailTab === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveDetailTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap ${isTabActive
                    ? "text-white shadow-xs"
                    : "text-slate-600 hover:bg-[#E6F3FA] hover:text-[#1E7FB0]"
                    }`}
                  style={isTabActive ? { backgroundColor: "#1E7FB0" } : undefined}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 1. SPECS TAB */}
          {activeDetailTab === "specs" && (
            <div className="mt-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="mb-5">
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1"
                  style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                >
                  Technical Sheet
                </span>
                <h3
                  className="text-base sm:text-lg font-extrabold"
                  style={{ color: "#0F294A" }}
                >
                  Key Specifications of {vehicle.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {(vehicle.keySpecs || []).map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-slate-200 bg-[#F4F9FD]/70 hover:border-[#1E7FB0] hover:bg-[#E6F3FA]/50 transition-all duration-200 px-4 py-3.5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {spec.label}
                    </p>
                    <p
                      className="text-sm sm:text-base font-extrabold mt-1"
                      style={{ color: "#0F294A" }}
                    >
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. VARIANTS TAB */}
          {activeDetailTab === "variants" && (
            <div className="mt-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1"
                    style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                  >
                    Available Trims
                  </span>
                  <h3
                    className="text-base sm:text-lg font-extrabold"
                    style={{ color: "#0F294A" }}
                  >
                    {vehicle.name} Variants &amp; Price List
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {versionFilters.map((tag) => {
                    const isFilterActive = variantFilter === tag;
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => setVariantFilter(tag)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${isFilterActive
                          ? "text-white border-transparent shadow-2xs"
                          : "bg-[#F4F9FD] text-slate-700 border-slate-200 hover:border-[#1E7FB0] hover:text-[#1E7FB0]"
                          }`}
                        style={isFilterActive ? { backgroundColor: "#0F294A" } : undefined}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr
                      className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider"
                      style={{ backgroundColor: "#F4F9FD", color: "#0F294A" }}
                    >
                      <th className="py-3 px-4">Variant</th>
                      <th className="py-3 px-4">Fuel &amp; Transmission</th>
                      <th className="py-3 px-4">Mileage / Range</th>
                      <th className="py-3 px-4">Ex-Showroom Price</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredVersions.map((ver) => (
                      <tr
                        key={ver.name}
                        className="hover:bg-[#E6F3FA]/40 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-bold" style={{ color: "#0F294A" }}>
                          <div className="flex flex-wrap items-center gap-2">
                            <span>{ver.name}</span>
                            {ver.tags?.[0] && (
                              <span
                                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                              >
                                {ver.tags[0]}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {ver.fuel} • {ver.transmission}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-medium">
                          {ver.mileage}
                        </td>
                        <td className="py-3.5 px-4 font-extrabold" style={{ color: "#0F294A" }}>
                          {ver.price}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-white hover:brightness-95 transition"
                            style={{ backgroundColor: "#1E7FB0" }}
                          >
                            Get Offers
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. REVIEWS TAB */}
          {activeDetailTab === "reviews" && (
            <div className="mt-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
              <div className="grid md:grid-cols-3 gap-6 items-center pb-6 border-b border-slate-200/80">
                <div
                  className="p-4 rounded-2xl border"
                  style={{ backgroundColor: "#F4F9FD", borderColor: "#CBE3F3" }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-4xl font-extrabold"
                      style={{ color: "#0F294A" }}
                    >
                      {vehicle.userReviewSummary?.rating}
                    </span>
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                      style={{ backgroundColor: "#1E7FB0" }}
                    >
                      <FaStar className="text-base" />
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600 mt-2">
                    Based on {vehicle.userReviewSummary?.count} verified owners
                  </p>
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mt-2"
                    style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                  >
                    {vehicle.userReviewSummary?.recommendPercent}% recommend
                  </span>
                </div>

                <div className="md:col-span-2 space-y-2">
                  {(vehicle.userReviewSummary?.breakdown || []).map((row) => (
                    <div key={row.label} className="flex items-center gap-3 text-xs">
                      <span className="w-12 font-semibold text-slate-600">
                        {row.label}
                      </span>
                      <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${row.percent}%`,
                            backgroundColor: "#1E7FB0",
                          }}
                        />
                      </div>
                      <span className="w-10 text-right font-bold text-slate-600">
                        {row.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {vehicle.reviews && vehicle.reviews.length > 0 ? (
                <div className="mt-5 grid md:grid-cols-2 gap-4">
                  {vehicle.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#F4F9FD]/60 hover:border-[#1E7FB0] transition-colors"
                    >
                      <div className="flex justify-between items-center gap-2 mb-1.5">
                        <span
                          className="font-bold text-xs sm:text-sm"
                          style={{ color: "#0F294A" }}
                        >
                          {rev.title}
                        </span>
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white shrink-0"
                          style={{ backgroundColor: "#1E7FB0" }}
                        >
                          {rev.rating} ★
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {rev.comment}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-2.5">
                        {rev.user} • {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500">
                  No written owner reviews yet for this model.
                </p>
              )}
            </div>
          )}

          {/* 4. VERDICT TAB */}
          {activeDetailTab === "verdict" && (
            <div className="mt-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 grid md:grid-cols-2 gap-6">
                <div
                  className="p-4 rounded-xl border"
                  style={{ backgroundColor: "#F4F9FD", borderColor: "#CBE3F3" }}
                >
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5"
                    style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                  >
                    2026 Highlights
                  </span>
                  <h4
                    className="text-sm font-extrabold mb-1.5"
                    style={{ color: "#0F294A" }}
                  >
                    Latest Update
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {vehicle.latestUpdate}
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl border"
                  style={{ backgroundColor: "#F4F9FD", borderColor: "#CBE3F3" }}
                >
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5"
                    style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                  >
                    Road Test Note
                  </span>
                  <h4
                    className="text-sm font-extrabold mb-1.5"
                    style={{ color: "#0F294A" }}
                  >
                    Expert Review Summary
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {vehicle.expertSummary}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h4
                    className="font-extrabold mb-3 flex items-center gap-2 text-sm"
                    style={{ color: "#0F294A" }}
                  >
                    <FaCheckCircle style={{ color: "#1E7FB0" }} /> Pros
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {vehicle.pros.map((p, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <FaCheckCircle
                          className="mt-0.5 shrink-0"
                          style={{ color: "#1E7FB0" }}
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <h4
                    className="font-extrabold mb-3 flex items-center gap-2 text-sm"
                    style={{ color: "#0F294A" }}
                  >
                    <FaTimesCircle className="text-slate-400" /> Cons
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {vehicle.cons.map((c, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <FaTimesCircle className="text-slate-400 mt-0.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
        {/* NAVY KEY HIGHLIGHTS BANNER + COMPACT VARIANTS PREVIEW */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Navy Blue Key Highlights Banner */}
          <div
            className="lg:col-span-6 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0F294A 0%, #163E6C 60%, #1E7FB0 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-5">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-sky-200 mb-1">
                  Quick Snapshot
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  Key Highlights
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-sky-200 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                {vehicle.brand}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-xs hover:bg-white/15 transition-colors">
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#1E7FB0]/40 flex items-center justify-center">
                  <FaStar className="text-sky-300 text-sm" />
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white">
                  {vehicle.rating.toFixed(1)} / 5
                </div>
                <div className="text-[11px] text-sky-200/90 mt-0.5">
                  {vehicle.reviewCount}+ Owners
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-xs hover:bg-white/15 transition-colors">
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#1E7FB0]/40 flex items-center justify-center">
                  <FaShieldAlt className="text-sky-300 text-sm" />
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white">
                  5-Star Rated
                </div>
                <div className="text-[11px] text-sky-200/90 mt-0.5">
                  Safety Build
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-xs hover:bg-white/15 transition-colors">
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#1E7FB0]/40 flex items-center justify-center">
                  <FaBolt className="text-sky-300 text-sm" />
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white">
                  {vehicle.mileage.split(" ")[0]}
                </div>
                <div className="text-[11px] text-sky-200/90 mt-0.5">
                  {active === "EV" ? "Range / Charge" : "Claimed Mileage"}
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-xs hover:bg-white/15 transition-colors">
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#1E7FB0]/40 flex items-center justify-center">
                  <FaGasPump className="text-sky-300 text-sm" />
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white">
                  {vehicle.price.split("–")[0].trim()}
                </div>
                <div className="text-[11px] text-sky-200/90 mt-0.5">
                  Starting Price
                </div>
              </div>
            </div>
          </div>

          {/* Right: Compact Variants Preview Card */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1"
                  style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                >
                  Trim Lineup
                </span>
                <h3
                  className="text-base sm:text-lg font-extrabold"
                  style={{ color: "#0F294A" }}
                >
                  Variants
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveDetailTab("variants")}
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors hover:bg-[#1E7FB0] hover:text-white"
                style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
              >
                Compare All ({vehicle.versions?.length || 0})
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {(vehicle.versions || []).slice(0, 3).map((ver) => (
                <div
                  key={ver.name}
                  onClick={() => setActiveDetailTab("variants")}
                  className="p-3 rounded-xl border border-slate-200/90 bg-[#F4F9FD]/60 hover:border-[#1E7FB0] hover:bg-[#E6F3FA]/60 transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="min-w-0">
                    <p
                      className="font-extrabold text-sm group-hover:text-[#1E7FB0] transition-colors truncate"
                      style={{ color: "#0F294A" }}
                    >
                      {ver.name}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {ver.transmission} • {ver.mileage}
                    </p>
                  </div>
                  <span
                    className="font-extrabold text-xs sm:text-sm px-2.5 py-1 rounded-lg bg-white border border-slate-200 shrink-0"
                    style={{ color: "#1E7FB0" }}
                  >
                    {ver.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SIMILAR VEHICLES */}
        {hasRelated && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1"
                  style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                >
                  Recommended Alternatives
                </span>
                <h3
                  className="text-lg sm:text-xl font-extrabold font-display"
                  style={{ color: "#0F294A" }}
                >
                  Similar {activeLabel} to Consider
                </h3>
              </div>

              {relatedVehicles.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous similar vehicle"
                    onClick={() =>
                      setRelatedIndex(
                        (prev) =>
                          (prev - 1 + relatedVehicles.length) % relatedVehicles.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:border-[#1E7FB0] hover:bg-[#1E7FB0] hover:text-white transition-all duration-200 shadow-2xs"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next similar vehicle"
                    onClick={() =>
                      setRelatedIndex((prev) => (prev + 1) % relatedVehicles.length)
                    }
                    className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:border-[#1E7FB0] hover:bg-[#1E7FB0] hover:text-white transition-all duration-200 shadow-2xs"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {relatedVehicles.map((item, idx) => (
                <div
                  key={item.name}
                  onClick={() => setRelatedIndex(idx)}
                  className="group relative rounded-2xl border border-slate-200 hover:border-[#1E7FB0] bg-white p-4 transition-all duration-300 ease-out cursor-pointer hover:-translate-y-1 hover:shadow-md overflow-hidden"
                >
                  {/* Sabhi cards par uniform top line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{
                      background: "linear-gradient(90deg, #0F294A 0%, #1E7FB0 100%)",
                    }}
                  />

                  <div className="h-32 bg-transparent flex items-center justify-center p-2 mb-3.5">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="max-h-28 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: "#E6F3FA", color: "#1E7FB0" }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <h4
                    className="font-extrabold text-sm sm:text-base mt-2 group-hover:text-[#1E7FB0] transition-colors line-clamp-1"
                    style={{ color: "#0F294A" }}
                  >
                    {item.name}
                  </h4>

                  <div className="mt-2 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <p
                      className="text-sm font-extrabold"
                      style={{ color: "#1E7FB0" }}
                    >
                      {item.price}
                    </p>
                    <span
                      className="inline-flex items-center gap-1 text-[11px] font-bold group-hover:translate-x-0.5 transition-transform"
                      style={{ color: "#0F294A" }}
                    >
                      View <FaChevronRight className="text-[9px]" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {/* FAQs DROPDOWN */}
        {vehicle.faqs && vehicle.faqs.length > 0 && (
          <section className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <h3
              className="text-lg sm:text-xl font-extrabold mb-4"
              style={{ color: "#0F294A" }}
            >
              Frequently Asked Questions about {vehicle.name}
            </h3>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {vehicle.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left transition-colors group"
                    >
                      <span
                        className="text-xs sm:text-sm font-bold leading-snug transition-colors"
                        style={{ color: isOpen ? "#1E7FB0" : "#0F294A" }}
                      >
                        {faq.q}
                      </span>

                      <FaChevronDown
                        className={`text-xs shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                          }`}
                        style={{ color: isOpen ? "#1E7FB0" : "#0F294A" }}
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
          </section>
        )}


      </main>

      <Footer />
    </div>
  );
}

function MiniSpecTile({ icon: Icon, iconColor, label, value }) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70">
      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200/70 flex items-center justify-center shrink-0">
        <Icon className={`text-sm ${iconColor}`} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-slate-400 leading-none">{label}</p>
        <p className="text-xs font-bold text-slate-800 truncate mt-1">
          {value}
        </p>
      </div>
    </div>
  );
}