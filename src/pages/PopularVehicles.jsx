import { useState, useEffect } from "react";
import {
  FaStar,
  FaCheckCircle,
  FaTimesCircle,
  FaGasPump,
  FaBolt,
  FaCog,
  FaShieldAlt,
  FaRupeeSign,
  FaChevronRight,
  FaChevronLeft,
  FaChevronDown,
  FaPlay,
  FaCarSide,
  FaMotorcycle,
  FaTractor,
  FaQuestionCircle,
  FaPhoneAlt,
  FaCalculator,
  FaExchangeAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SafeImage from "../components/ui/SafeImage";

const DATA = {
  Car: [
    {
      id: 1,
      name: "Tata Punch",
      brand: "Tata",
      price: "₹6.13 – 10.20 Lakh",
      rating: 4.8,
      // Local car hero image
      image: "/img/tata.avif",
      mileage: "20.09 kmpl",
      engine: "1.2L Petrol / CNG",
      transmission: "Manual / AMT",
      segment: "Micro SUV",
      pros: ["5-Star Safety", "High Ground Clearance", "Good Build Quality"],
      cons: ["Rear Seat Space", "Average Performance in Highway Overtakes"],
      colors: ["Red", "White", "Blue", "Grey"],
      variants: ["Pure", "Adventure", "Accomplished", "Creative"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore", "Pune", "Hyderabad"],
        range: "₹6.13 – 10.20 Lakh",
        breakup: [
          { label: "Ex-showroom Price", value: "₹6.13 Lakh" },
          { label: "RTO", value: "₹55,000" },
          { label: "Insurance", value: "₹35,000" },
          { label: "Other Charges", value: "₹10,000" },
        ],
        total: "₹7.13 Lakh",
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
          usage: "Daily office + weekend trips",
          date: "Jan 2026",
        },
        {
          id: 2,
          user: "Sneha, Pune",
          rating: 4.5,
          title: "City friendly and comfortable",
          comment:
            "Easy to drive in traffic, light controls and compact size. Rear seat space could have been slightly better.",
          usage: "City commute",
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
          safety: "5 Star",
          tags: ["Base Model", "Value For Money"],
        },
        {
          name: "Adventure MT",
          fuel: "Petrol",
          transmission: "Manual",
          mileage: "20.09 kmpl",
          price: "₹6.99 Lakh",
          safety: "5 Star",
          tags: ["Most Popular"],
        },
        {
          name: "Accomplished AMT",
          fuel: "Petrol",
          transmission: "AMT",
          mileage: "19.0 kmpl",
          price: "₹8.25 Lakh",
          safety: "5 Star",
          tags: ["Automatic"],
        },
        {
          name: "Creative iCNG",
          fuel: "CNG",
          transmission: "Manual",
          mileage: "26.99 km/kg",
          price: "₹9.10 Lakh",
          safety: "5 Star",
          tags: ["Best Mileage", "CNG"],
        },
      ],
      similarVehicles: [
        {
          name: "Hyundai Exter",
          price: "₹6.13 – 10.28 Lakh",
          image: "/img/hyundai.avif",
          tag: "Popular in segment",
        },
        {
          name: "Maruti Ignis",
          price: "₹5.99 – 8.16 Lakh",
          image: "/img/maruti.avif",
          tag: "Compact hatchback",
        },
        {
          name: "Nissan Magnite",
          price: "₹6.00 – 11.02 Lakh",
          image: "/img/mg.png",
          tag: "Spacious SUV",
        },
      ],
      gallery: [
        "/img/tata.avif",
        "/img/kia.png",
        "/img/mg.png",
      ],
      news: [
        {
          id: 1,
          title: "Tata Punch 2026 facelift launched with new features",
          date: "Feb 2026",
          image: "/img/tata.avif",
        },
        {
          id: 2,
          title: "5 reasons to buy Tata Punch in 2026",
          date: "Jan 2026",
          image: "/img/tata.avif",
        },
      ],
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
  ],
  Bike: [
    {
      id: 1,
      name: "Hero Splendor Plus",
      brand: "Hero",
      price: "₹75,000 – 90,000",
      rating: 4.7,
      // Local bike hero image
      image: "/img/hero.avif",
      mileage: "65 kmpl",
      engine: "97.2cc",
      transmission: "4-Speed",
      segment: "Commuter",
      pros: ["Excellent Mileage", "Low Maintenance"],
      cons: ["Basic Features", "Design feels dated"],
      colors: ["Red", "Blue", "Black", "Silver"],
      onRoadPrice: {
        baseCity: "New Delhi",
        cities: ["New Delhi", "Mumbai", "Bangalore"],
        range: "₹75,000 – 90,000",
        breakup: [
          { label: "Ex-showroom Price", value: "₹75,000" },
          { label: "RTO", value: "₹6,000" },
          { label: "Insurance", value: "₹4,500" },
          { label: "Other Charges", value: "₹1,500" },
        ],
        total: "₹87,000",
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
          usage: "Daily commute 40+ km",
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
          safety: "CBS",
          tags: ["Most Popular"],
        },
        {
          name: "Splendor Plus i3s",
          fuel: "Petrol",
          transmission: "4-Speed",
          mileage: "68 kmpl",
          price: "₹82,000",
          safety: "CBS",
          tags: ["Best Mileage"],
        },
      ],
      similarVehicles: [
        {
          name: "Honda Shine",
          price: "₹79,000 – 95,000",
          image: "/img/honda.avif",
          tag: "125cc commuter",
        },
      ],
      gallery: [
        "/img/hero.avif",
        "/img/yamaha.avif",
        "/img/royal-enfield.avif",
      ],
      news: [],
      faqs: [
        {
          q: "What is the real-world mileage of Hero Splendor Plus?",
          a: "Owners typically report between 60-70 kmpl in mixed city and highway riding conditions.",
        },
        {
          q: "Is Hero Splendor Plus good for daily office commute?",
          a: "Yes, it is one of the most reliable and fuel efficient bikes for daily commuting with very low maintenance costs.",
        },
      ],
    },
  ],
  Tractor: [
    {
      id: 1,
      name: "Mahindra 575 DI",
      brand: "Mahindra",
      price: "₹8.50 – 9.50 Lakh",
      rating: 4.6,
      // Local tractor hero image
      image: "/img/Mahindra-Logo.png",
      mileage: "Fuel Efficient",
      engine: "45 HP",
      transmission: "Manual",
      segment: "Utility Tractor",
      pros: ["Powerful Engine", "Strong Build"],
      cons: ["No Modern Features", "Basic Cabin Comfort"],
      onRoadPrice: {
        baseCity: "Jaipur",
        cities: ["Jaipur", "Lucknow", "Nagpur"],
        range: "₹8.50 – 9.50 Lakh",
        breakup: [
          { label: "Ex-showroom Price", value: "₹8.50 Lakh" },
          { label: "RTO", value: "₹40,000" },
          { label: "Insurance", value: "₹25,000" },
          { label: "Other Charges", value: "₹10,000" },
        ],
        total: "₹9.25 Lakh",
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
          name: "575 DI Mahindra",
          fuel: "Diesel",
          transmission: "Manual",
          mileage: "Fuel Efficient",
          price: "₹8.50 – 9.50 Lakh",
          safety: "Robust Build",
          tags: ["Popular Tractor"],
        },
      ],
      similarVehicles: [],
      gallery: ["/img/Mahindra-Logo.png"],
      news: [],
      faqs: [
        {
          q: "Is Mahindra 575 DI suitable for farming as well as haulage?",
          a: "Yes, it is designed as a multi-purpose tractor and works well for both farm operations and trolley/haulage duties.",
        },
        {
          q: "What is the lifting capacity of Mahindra 575 DI?",
          a: "It offers a lifting capacity of around 1600 kg, suitable for most farming implements.",
        },
      ],
    },
  ],
  EV: [
    {
      id: 1,
      name: "Tata Nexon EV",
      brand: "Tata",
      price: "₹14.49 – 19.99 Lakh",
      rating: 4.6,
      // Local EV hero image
      image: "/img/tata.avif",
      mileage: "312 km/charge",
      engine: "Electric",
      transmission: "Automatic",
      segment: "Electric SUV",
      pros: ["Long Range", "5-Star Safety"],
      cons: ["Charging Time", "Limited Charging Infra in Small Towns"],
      colors: ["Prussian Blue", "Empowered Oxide", "White"],
      onRoadPrice: {
        baseCity: "Mumbai",
        cities: ["Mumbai", "Pune", "Hyderabad", "Bangalore"],
        range: "₹14.49 – 19.99 Lakh",
        breakup: [
          { label: "Ex-showroom Price", value: "₹14.49 Lakh" },
          { label: "State EV Subsidy", value: "-₹1.50 Lakh" },
          { label: "RTO", value: "₹1.10 Lakh" },
          { label: "Insurance", value: "₹60,000" },
        ],
        total: "₹14.80 Lakh (approx.)",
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
        count: 210,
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
          name: "Nexon EV Medium Range",
          fuel: "Electric",
          transmission: "Automatic",
          mileage: "312 km/charge",
          price: "₹14.49 Lakh",
          safety: "5 Star",
          tags: ["Most Popular"],
        },
      ],
      similarVehicles: [],
      gallery: [
        "/img/ola-electric.avif",
        "/img/ather-energy.avif",
        "/img/oben.avif",
      ],
      news: [],
      faqs: [
        {
          q: "What is the driving range of Tata Nexon EV on a full charge?",
          a: "The claimed range is 312 km (ARAI). In real-world mixed usage, owners typically see 230-260 km per charge.",
        },
        {
          q: "How long does it take to fast charge Nexon EV?",
          a: "Using a DC fast charger, the battery can be charged from 10% to 80% in about 56 minutes.",
        },
      ],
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

export default function PopularVehicles() {
  const [active, setActive] = useState("Car");
  const vehicle = DATA[active][0];
  const activeLabel = CATEGORY_LABELS[active] || active;

  const [selectedCity, setSelectedCity] = useState(
    vehicle.onRoadPrice?.baseCity || ""
  );
  const [variantFilter, setVariantFilter] = useState("All");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [relatedIndex, setRelatedIndex] = useState(0);

  const relatedVehicles = vehicle.similarVehicles || [];
  const hasRelated = relatedVehicles.length > 0;
  const visibleRelatedCount = hasRelated
    ? Math.min(3, relatedVehicles.length)
    : 0;

  useEffect(() => {
    setSelectedCity(vehicle.onRoadPrice?.baseCity || "");
    setVariantFilter("All");
    setOpenFaqIndex(0);
    setRelatedIndex(0);
  }, [active, vehicle.onRoadPrice]);

  useEffect(() => {
    if (!hasRelated) return;

    const timer = setInterval(() => {
      setRelatedIndex((prev) => (prev + 1) % relatedVehicles.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [hasRelated, relatedVehicles.length]);

  const handleNextRelated = () => {
    if (!hasRelated) return;
    setRelatedIndex((prev) => (prev + 1) % relatedVehicles.length);
  };

  const handlePrevRelated = () => {
    if (!hasRelated) return;
    setRelatedIndex((prev) =>
      (prev - 1 + relatedVehicles.length) % relatedVehicles.length
    );
  };

  const versionFilters = [
    "All",
    ...Array.from(
      new Set(
        (vehicle.versions || []).flatMap((v) => v.tags || [])
      )
    ),
  ];

  const filteredVersions =
    variantFilter === "All"
      ? vehicle.versions || []
      : (vehicle.versions || []).filter((v) =>
        (v.tags || []).includes(variantFilter)
      );

  const hasFaqs = vehicle.faqs && vehicle.faqs.length > 0;

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* PAGE HEADING */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Popular {activeLabel} in India
          </h1>
          <p className="mt-1 text-sm md:text-base text-gray-500">
            Explore detailed price, specs, images, reviews and more for top{" "}
            {activeLabel.toLowerCase()}.
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const Icon =
              cat === "Car"
                ? FaCarSide
                : cat === "Bike"
                  ? FaMotorcycle
                  : cat === "Tractor"
                    ? FaTractor
                    : FaBolt;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`flex items-center gap-2 px-4 md:px-5 py-2 rounded-full font-semibold border transition-all text-sm md:text-base ${active === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                  }`}
              >
                <Icon className="text-base md:text-lg" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* HERO SECTION */}
        <section className="bg-white rounded-2xl shadow-md p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex items-center justify-center">
            <div className="w-full h-[260px] md:h-[320px] rounded-xl bg-gradient-to-br from-gray-100 via-white to-gray-100 flex items-center justify-center overflow-hidden shadow-inner">
              <SafeImage
                src={vehicle.image}
                alt={vehicle.name}
                className="max-h-full w-auto object-contain"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {vehicle.name}
                </h1>
                <p className="text-gray-500 mt-1">{vehicle.brand}</p>
              </div>
              <div className="flex items-center bg-green-100 px-3 py-1 rounded-full">
                <FaStar className="text-green-600 mr-1" />
                <span className="font-semibold">
                  {vehicle.rating.toFixed ? vehicle.rating.toFixed(1) : vehicle.rating}
                </span>
              </div>
            </div>

            <p className="text-2xl text-red-600 font-bold mt-4">
              {vehicle.price}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              *Ex-showroom price, will vary with city &amp; offers.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <Spec
                label={
                  active === "EV" ? "Range (Full Charge)" : "Mileage / Range"
                }
                value={vehicle.mileage}
                icon={active === "EV" ? FaBolt : FaGasPump}
              />
              <Spec label="Engine" value={vehicle.engine} icon={FaCog} />
              <Spec
                label="Transmission"
                value={vehicle.transmission}
                icon={FaCog}
              />
              <Spec label="Segment" value={vehicle.segment} icon={FaShieldAlt} />
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition">
                View Offers
              </button>
              <button className="border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 px-6 py-2 rounded-lg font-semibold transition">
                Calculate EMI
              </button>
            </div>
          </div>
        </section>

        {/* ON-ROAD PRICE & EMI */}
        <section className="mt-8 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
            <div className="flex items-center justify-between mb-4 gap-4">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <FaRupeeSign className="text-green-600" />
                On-road price in{" "}
                <span className="text-blue-600">
                  {selectedCity || vehicle.onRoadPrice?.baseCity}
                </span>
              </h2>

              {vehicle.onRoadPrice?.cities && (
                <select
                  className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  value={selectedCity || vehicle.onRoadPrice.baseCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  {vehicle.onRoadPrice.cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {vehicle.onRoadPrice && (
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                <div className="grid grid-cols-2 md:grid-cols-4 bg-gray-50 text-xs md:text-sm text-gray-500 font-medium">
                  <div className="px-3 py-2">Ex-showroom</div>
                  <div className="px-3 py-2">RTO</div>
                  <div className="px-3 py-2">Insurance</div>
                  <div className="px-3 py-2">Others</div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 text-xs md:text-sm">
                  {vehicle.onRoadPrice.breakup.map((row) => (
                    <div
                      key={row.label}
                      className="px-3 py-3 border-t border-gray-100 flex flex-col gap-1"
                    >
                      <span className="text-[11px] text-gray-500 md:hidden">
                        {row.label}
                      </span>
                      <span className="font-semibold text-gray-900">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center px-3 py-3 bg-gray-50 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-700">
                    Approx on-road price
                  </span>
                  <span className="text-lg font-bold text-green-700">
                    {vehicle.onRoadPrice.total}
                  </span>
                </div>
              </div>
            )}

            <p className="mt-2 text-xs text-gray-500">
              * On-road price includes RTO, insurance and basic accessories.
              Prices may vary based on offers and city taxes.
            </p>
          </div>

          {/* EMI SUMMARY */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                EMI Calculator
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Check estimated EMIs for different tenures and down payment.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Loan Amount</span>
                  <span className="font-semibold text-gray-900">
                    {vehicle.price?.split("–")[0] || "₹6.00 Lakh"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tenure</span>
                  <span className="font-semibold text-gray-900">5 Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Interest Rate</span>
                  <span className="font-semibold text-gray-900">
                    9.5% p.a.
                  </span>
                </div>
                <div className="border-t pt-2 mt-2 flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">
                    Estimated EMI
                  </span>
                  <span className="text-xl font-bold text-red-600">
                    ₹14,500*
                  </span>
                </div>
              </div>
            </div>
            <button className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg text-sm font-semibold transition">
              Customize EMI
            </button>
          </div>
        </section>

        {/* KEY SPECS */}
        {vehicle.keySpecs && (
          <section className="mt-8 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Key Specifications of {vehicle.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {vehicle.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="border border-gray-100 rounded-lg px-4 py-3 hover:border-blue-500 hover:shadow-sm transition"
                >
                  <p className="text-xs text-gray-500">{spec.label}</p>
                  <p className="font-semibold text-gray-900">{spec.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LATEST UPDATE & EXPERT SUMMARY */}
        {(vehicle.latestUpdate || vehicle.expertSummary) && (
          <section className="mt-8 grid md:grid-cols-2 gap-6">
            {vehicle.latestUpdate && (
              <div className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Latest Update
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {vehicle.latestUpdate}
                </p>
              </div>
            )}

            {vehicle.expertSummary && (
              <div className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Expert Review Summary
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {vehicle.expertSummary}
                </p>
              </div>
            )}
          </section>
        )}

        {/* PROS & CONS */}
        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-green-600 mb-3 flex items-center">
              <FaCheckCircle className="mr-2" /> Pros
            </h3>
            <ul className="space-y-2">
              {vehicle.pros.map((p, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  <FaCheckCircle className="text-green-500 mr-2" /> {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-red-600 mb-3 flex items-center">
              <FaTimesCircle className="mr-2" /> Cons
            </h3>
            <ul className="space-y-2">
              {vehicle.cons.map((c, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  <FaTimesCircle className="text-red-500 mr-2" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* COLORS & VARIANTS (simple) */}
        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-gray-900 mb-4">
              Available Colors
            </h3>
            <div className="flex flex-wrap gap-2">
              {vehicle.colors?.map((color, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-2 border-gray-200 cursor-pointer hover:border-blue-400 transition"
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-gray-900 mb-4">Variants</h3>
            <div className="space-y-2">
              {vehicle.variants?.map((variant, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                >
                  <span>{variant}</span>
                  <span className="text-sm text-green-600 font-semibold">
                    View
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KEY HIGHLIGHTS - gradient banner */}
        <section className="mt-8">
          <div className="bg-gradient-to-r from-primary-blue to-primary-blue-end text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-4">Key Highlights</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {vehicle.rating.toFixed ? vehicle.rating.toFixed(1) : vehicle.rating}
                </div>
                <div>User Rating</div>
              </div>
              <div className="text-center">
                <FaShieldAlt className="mx-auto text-2xl mb-1" />
                <div>5-Star Safety (selected variants)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {vehicle.mileage.split(" ")[0]}
                </div>
                <div>
                  {active === "EV" ? "Range / charge" : "Mileage (ARAI)"}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {vehicle.price.split("–")[0].trim()}
                </div>
                <div>Starting Price</div>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILED VERSIONS WITH FILTERS */}
        {vehicle.versions && vehicle.versions.length > 0 && (
          <section className="mt-8 bg-white rounded-2xl shadow p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Versions of {vehicle.name}
              </h3>
              <div className="flex flex-wrap gap-2 text-xs">
                {versionFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setVariantFilter(f)}
                    className={`px-3 py-1 rounded-full border transition ${variantFilter === f
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-white"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500">
                    <th className="text-left px-4 py-2 font-medium">Variant</th>
                    <th className="text-left px-4 py-2 font-medium">Fuel</th>
                    <th className="text-left px-4 py-2 font-medium">
                      Transmission
                    </th>
                    <th className="text-left px-4 py-2 font-medium">
                      Mileage / Range
                    </th>
                    <th className="text-left px-4 py-2 font-medium">Price</th>
                    <th className="text-left px-4 py-2 font-medium">Tags</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVersions.map((v) => (
                    <tr
                      key={v.name}
                      className="border-t border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-4 py-2 font-semibold text-gray-900">
                        {v.name}
                      </td>
                      <td className="px-4 py-2">{v.fuel}</td>
                      <td className="px-4 py-2">{v.transmission}</td>
                      <td className="px-4 py-2">{v.mileage}</td>
                      <td className="px-4 py-2 font-semibold text-gray-900">
                        {v.price}
                      </td>
                      <td className="px-4 py-2 space-x-1">
                        {(v.tags || []).map((tag) => (
                          <span
                            key={tag}
                            className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* SIMILAR VEHICLES - AUTO SLIDER */}
        {hasRelated && (
          <section className="mt-8 bg-white rounded-2xl shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                {activeLabel} similar to {vehicle.name}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevRelated}
                  className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-600"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={handleNextRelated}
                  className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-100 text-gray-600"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: visibleRelatedCount }).map((_, idx) => {
                const item =
                  relatedVehicles[
                  (relatedIndex + idx) % relatedVehicles.length
                  ];
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition bg-white"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="h-32 w-full object-cover"
                    />
                    <div className="p-3 space-y-1">
                      <p className="font-semibold text-gray-900 text-sm">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">{item.price}</p>
                      {item.tag && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-primary-light text-primary-blue text-[11px] font-medium">
                          {item.tag}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* OWNER REVIEWS */}
        {vehicle.userReviewSummary && (
          <section className="mt-8 bg-white rounded-2xl shadow p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 border-r border-gray-100 pr-0 md:pr-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {vehicle.name} User Reviews
                </h3>
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-3xl font-bold text-gray-900">
                    {vehicle.userReviewSummary.rating.toFixed(1)}
                  </div>
                  <div>
                    <div className="flex items-center text-yellow-500 text-sm">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar
                          key={i}
                          className={
                            i < Math.round(vehicle.userReviewSummary.rating)
                              ? ""
                              : "opacity-30"
                          }
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">
                      {vehicle.userReviewSummary.count} Ratings &amp; Reviews
                    </p>
                  </div>
                </div>
                <p className="text-xs text-green-700 font-medium mt-1">
                  {vehicle.userReviewSummary.recommendPercent}% users recommend
                  this {active.toLowerCase()}.
                </p>

                <div className="mt-4 space-y-1.5">
                  {vehicle.userReviewSummary.breakdown.map((b) => (
                    <RatingBar
                      key={b.label}
                      label={b.label}
                      percent={b.percent}
                    />
                  ))}
                </div>
              </div>

              <div className="md:flex-1 space-y-4">
                {(vehicle.reviews || []).map((r) => (
                  <div
                    key={r.id}
                    className="border border-gray-100 rounded-xl p-4 hover:shadow-sm transition"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
                          <FaStar className="text-[10px]" />
                          {r.rating}
                        </span>
                        <p className="text-sm font-semibold text-gray-900">
                          {r.title}
                        </p>
                      </div>
                      <span className="text-[11px] text-gray-400">
                        {r.date}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{r.user}</p>
                    <p className="text-sm text-gray-700 mb-2">{r.comment}</p>
                    {r.usage && (
                      <p className="text-xs text-gray-500">
                        Usage: <span className="font-medium">{r.usage}</span>
                      </p>
                    )}
                  </div>
                ))}
                {(!vehicle.reviews || vehicle.reviews.length === 0) && (
                  <p className="text-sm text-gray-500">
                    User reviews for this {active.toLowerCase()} will be
                    updated soon.
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* NEWS / VIDEO SECTION */}
        <section className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-white rounded-2xl shadow p-4 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {vehicle.name} Video
              </h3>
              <div className="relative rounded-xl overflow-hidden h-40 bg-black">
                <SafeImage
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-full w-full object-cover opacity-80"
                />
                <button className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <FaPlay className="text-red-600 ml-1" />
                  </span>
                </button>
              </div>
            </div>
            <button className="mt-4 text-xs text-blue-600 font-semibold flex items-center gap-1">
              Watch more videos <FaChevronRight />
            </button>
          </div>

          <div className="md:col-span-2 bg-white rounded-2xl shadow p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Latest News on {vehicle.name}
              </h3>
              <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold">
                View all <FaChevronRight />
              </button>
            </div>
            {vehicle.news && vehicle.news.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {vehicle.news.map((n) => (
                  <div
                    key={n.id}
                    className="flex gap-3 border border-gray-100 rounded-xl overflow-hidden hover:shadow-sm transition"
                  >
                    <SafeImage
                      src={n.image}
                      alt={n.title}
                      className="h-24 w-28 shrink-0 object-cover"
                    />
                    <div className="p-2 flex flex-col justify-between">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2">
                        {n.title}
                      </p>
                      <span className="text-[11px] text-gray-400">
                        {n.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                News for this {active.toLowerCase()} will be added soon.
              </p>
            )}
          </div>
        </section>

        {/* IMAGE GALLERY */}
        {vehicle.gallery && vehicle.gallery.length > 0 && (
          <section className="mt-8 bg-white rounded-2xl shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                {vehicle.name} Images
              </h3>
              <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold">
                View all photos <FaChevronRight />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {vehicle.gallery.map((img, idx) => (
                <div
                  key={idx}
                  className="rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition"
                >
                  <SafeImage
                    src={img}
                    alt={`${vehicle.name} ${idx + 1}`}
                    className="h-28 w-full object-cover md:h-32"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ SECTION */}
        <section className="mt-8 bg-white rounded-2xl shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                FAQs about {vehicle.name}
              </h3>
              <p className="text-xs text-gray-500">
                Answers to common questions asked by buyers of this {active.toLowerCase()}.
              </p>
            </div>
          </div>
          {hasFaqs ? (
            <div className="divide-y divide-gray-100">
              {vehicle.faqs.map((faq, index) => {
                const open = openFaqIndex === index;
                return (
                  <button
                    key={faq.q}
                    type="button"
                    onClick={() => setOpenFaqIndex(open ? -1 : index)}
                    className="w-full text-left py-3 flex justify-between items-start gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-1 text-blue-500">
                        <FaQuestionCircle />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {faq.q}
                        </p>
                        {open && (
                          <p className="mt-1 text-sm text-gray-600">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className={`mt-1 text-gray-400 transition-transform ${open ? "rotate-180" : ""
                        }`}
                    >
                      <FaChevronDown />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Frequently asked questions for this {active.toLowerCase()} will be updated soon.
            </p>
          )}
        </section>

        {/* QUICK LINKS */}
        <section className="mt-8 bg-white rounded-xl shadow p-6 mb-4">
          <h3 className="font-semibold text-gray-900 mb-6">
            Quick Links
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickLink icon={FaPhoneAlt} label="Get Best Price" />
            <QuickLink icon={FaCalculator} label="EMI Calculator" />
            <QuickLink icon={FaExchangeAlt} label="Exchange Offer" />
            <QuickLink icon={FaMapMarkerAlt} label="Find Dealer" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const Spec = ({ label, value, icon: Icon }) => (
  <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition">
    {Icon && <Icon className="text-blue-500 mb-2" />}
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-semibold text-gray-900">{value}</p>
  </div>
);

const QuickLink = ({ icon: Icon, label }) => (
  <div className="text-center p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition group">
    <div className="text-2xl mb-2 group-hover:scale-110 transition text-primary-blue flex items-center justify-center">
      {Icon ? <Icon /> : null}
    </div>
    <p className="font-medium text-gray-700">{label}</p>
  </div>
);

const RatingBar = ({ label, percent }) => (
  <div className="flex items-center gap-2 text-xs text-gray-600">
    <span className="w-10">{label}</span>
    <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
      <div
        className="h-full bg-green-500"
        style={{ width: `${percent}%` }}
      />
    </div>
    <span className="w-8 text-right">{percent}%</span>
  </div>
);