import { useState, useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FaCheckCircle,
  FaSearch,
  FaChevronDown,
  FaChevronUp,
  FaPlus,
  FaTimes,
} from 'react-icons/fa'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SafeImage from '../components/ui/SafeImage'
import { useCategory } from '../context/CategoryContext'

const THEME = {
  navy: '#0F294A',
  navyDeep: '#091B33',
  navyMid: '#193D6B',
  sea: '#1E7FB0',
}

const CATEGORIES = ['Bike', 'Car', 'Tractor', 'EV']

// Apni local images ke paths yahan add karein (example: 'Hunter 350': '/hunter.jpg')
const CUSTOM_VEHICLE_IMAGES = {
  'Hunter 350': '',
  'XSR 155': '',
  CB350: '',
  'Dominar 400': '',
  'Raider 125': '',
  'Splendor Plus': '',
  Swift: '',
  i20: '',
  Nexon: '',
  XUV300: '',
  City: '',
  Verna: '',
  '575 DI': '',
  '5105': '',
  'DI 60': '',
  'Farmtrac 60': '',
  '265 DI': '',
  'Sikander 745 DI': '',
  'Nexon EV': '',
  'Comet EV': '',
  '450X': '',
  'S1 Pro': '',
  iQube: '',
  'Electric Flash': '',
}

const COMPARE_DATA = {
  Car: [
    {
      brand: 'Maruti',
      name: 'Swift',
      variant: 'ZXI Plus AMT',
      price: 573000,
      onRoadPrice: '₹ 6,62,000',
      emi: '₹ 12,850/month',
      insurance: '₹ 34,200',
      rating: 4.5,
      reviews: 412,
      mileage: 24.8,
      engine: '1197 cc',
      fuel: 'Petrol',
      transmission: 'Manual / AMT',
      gearbox: '5-Speed',
      driveType: 'FWD',
      topSpeed: '165 km/h',
      seating: 5,
      bootSpace: '268 Litres',
      fuelTank: '37 Litres',
      length: '3860 mm',
      width: '1735 mm',
      wheelbase: '2450 mm',
      airbags: '6 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '9-inch Touchscreen',
      sunroof: 'No',
      cruiseControl: 'No',
      headlamps: 'LED Projector',
      alloys: 'Yes (15-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg?tr=w-300',
    },
    {
      brand: 'Hyundai',
      name: 'i20',
      variant: 'Asta (O) IVT',
      price: 704000,
      onRoadPrice: '₹ 8,15,000',
      emi: '₹ 15,600/month',
      insurance: '₹ 41,500',
      rating: 4.4,
      reviews: 328,
      mileage: 20.3,
      engine: '1197 cc',
      fuel: 'Petrol',
      transmission: 'Manual / CVT',
      gearbox: 'IVT / 5-Speed',
      driveType: 'FWD',
      topSpeed: '175 km/h',
      seating: 5,
      bootSpace: '311 Litres',
      fuelTank: '37 Litres',
      length: '3995 mm',
      width: '1775 mm',
      wheelbase: '2580 mm',
      airbags: '6 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '10.25-inch Touchscreen',
      sunroof: 'Electric Sunroof',
      cruiseControl: 'Yes',
      headlamps: 'LED Projector',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/i20/11092/1755774177956/front-left-side-47.jpg?tr=w-664',
    },
    {
      brand: 'Tata',
      name: 'Nexon',
      variant: 'Fearless DCA',
      price: 732000,
      onRoadPrice: '₹ 8,48,000',
      emi: '₹ 16,200/month',
      insurance: '₹ 43,800',
      rating: 4.6,
      reviews: 590,
      mileage: 17.4,
      engine: '1199 cc',
      fuel: 'Petrol',
      transmission: 'Manual / AMT',
      gearbox: '6-Speed',
      driveType: 'FWD',
      topSpeed: '180 km/h',
      seating: 5,
      bootSpace: '382 Litres',
      fuelTank: '44 Litres',
      length: '3995 mm',
      width: '1804 mm',
      wheelbase: '2498 mm',
      airbags: '6 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '10.25-inch Touchscreen',
      sunroof: 'Voice-Assisted Sunroof',
      cruiseControl: 'Yes',
      headlamps: 'Bi-Function LED',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Sierra/12271/1765181428462/front-left-side-47.jpg?tr=w-300',
    },
    {
      brand: 'Mahindra',
      name: 'XUV300',
      variant: 'W8 Option',
      price: 799000,
      onRoadPrice: '₹ 9,24,000',
      emi: '₹ 17,700/month',
      insurance: '₹ 46,900',
      rating: 4.3,
      reviews: 275,
      mileage: 20.1,
      engine: '1197 cc',
      fuel: 'Petrol',
      transmission: 'Manual / AMT',
      gearbox: '6-Speed',
      driveType: 'FWD',
      topSpeed: '175 km/h',
      seating: 5,
      bootSpace: '257 Litres',
      fuelTank: '42 Litres',
      length: '3995 mm',
      width: '1821 mm',
      wheelbase: '2600 mm',
      airbags: '7 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '7-inch Touchscreen',
      sunroof: 'Electric Sunroof',
      cruiseControl: 'Yes',
      headlamps: 'LED Projector',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Bolero/10754/1761635045988/front-left-side-47.jpg?tr=w-300',
    },
    {
      brand: 'Honda',
      name: 'City',
      variant: 'ZX CVT',
      price: 1171000,
      onRoadPrice: '₹ 13,55,000',
      emi: '₹ 25,900/month',
      insurance: '₹ 58,000',
      rating: 4.5,
      reviews: 364,
      mileage: 17.8,
      engine: '1498 cc',
      fuel: 'Petrol',
      transmission: 'Manual / CVT',
      gearbox: '7-Step CVT',
      driveType: 'FWD',
      topSpeed: '190 km/h',
      seating: 5,
      bootSpace: '506 Litres',
      fuelTank: '40 Litres',
      length: '4583 mm',
      width: '1748 mm',
      wheelbase: '2600 mm',
      airbags: '6 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '8-inch Touchscreen',
      sunroof: 'Electric Sunroof',
      cruiseControl: 'Yes (ADAS)',
      headlamps: 'Full LED',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/11810/1762938173534/front-left-side-47.jpg?tr=w-300',
    },
    {
      brand: 'Hyundai',
      name: 'Verna',
      variant: 'SX (O) Turbo DCT',
      price: 1069000,
      onRoadPrice: '₹ 12,40,000',
      emi: '₹ 23,650/month',
      insurance: '₹ 54,200',
      rating: 4.4,
      reviews: 298,
      mileage: 18.6,
      engine: '1497 cc',
      fuel: 'Petrol',
      transmission: 'Manual / CVT',
      gearbox: '6-Speed / IVT',
      driveType: 'FWD',
      topSpeed: '195 km/h',
      seating: 5,
      bootSpace: '528 Litres',
      fuelTank: '45 Litres',
      length: '4535 mm',
      width: '1765 mm',
      wheelbase: '2670 mm',
      airbags: '6 Airbags',
      abs: 'Yes (ABS + EBD)',
      infotainment: '10.25-inch Dual Screen',
      sunroof: 'Electric Sunroof',
      cruiseControl: 'Yes',
      headlamps: 'Horizon LED',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna/8703/1755774556647/front-left-side-47.jpg?tr=w-300',
    },
  ],
  Bike: [
    {
      brand: 'Royal Enfield',
      name: 'Hunter 350',
      variant: 'Metro Rebel',
      price: 100000,
      onRoadPrice: '₹ 1,18,500',
      emi: '₹ 2,250/month',
      insurance: '₹ 8,400',
      rating: 4.4,
      reviews: 510,
      mileage: 36,
      engine: '349 cc',
      fuel: 'Petrol',
      transmission: '5-speed Manual',
      gearbox: '5-Speed Constant Mesh',
      driveType: 'Chain Drive',
      topSpeed: '114 km/h',
      seating: 2,
      fuelTank: '13 Litres',
      headlamps: 'Halogen / LED',
      alloys: 'Yes (17-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg?tr=w-360',
    },
    {
      brand: 'Yamaha',
      name: 'XSR 155',
      variant: 'Standard VVA',
      price: 105000,
      onRoadPrice: '₹ 1,24,000',
      emi: '₹ 2,380/month',
      insurance: '₹ 8,900',
      rating: 4.3,
      reviews: 215,
      mileage: 45,
      engine: '155 cc',
      fuel: 'Petrol',
      transmission: '6-speed Manual',
      gearbox: '6-Speed Assist & Slipper',
      driveType: 'Chain Drive',
      topSpeed: '130 km/h',
      seating: 2,
      fuelTank: '10 Litres',
      headlamps: 'Full LED',
      alloys: 'Yes (17-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/yamaha/mt-15-v2/source/mt-15-v26911d208c13e4.jpg?tr=w-360',
    },
    {
      brand: 'Honda',
      name: 'CB350',
      variant: 'DLX Pro',
      price: 190000,
      onRoadPrice: '₹ 2,21,000',
      emi: '₹ 4,250/month',
      insurance: '₹ 12,500',
      rating: 4.5,
      reviews: 340,
      mileage: 35,
      engine: '348 cc',
      fuel: 'Petrol',
      transmission: '5-speed Manual',
      gearbox: '5-Speed Slipper Clutch',
      driveType: 'Chain Drive',
      topSpeed: '120 km/h',
      seating: 2,
      fuelTank: '15.2 Litres',
      headlamps: 'Full LED',
      alloys: 'Yes',
      image: 'https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g68a6fb7b20bd3.jpg?tr=w-360',
    },
    {
      brand: 'Bajaj',
      name: 'Dominar 400',
      variant: 'Touring Edition',
      price: 220000,
      onRoadPrice: '₹ 2,54,000',
      emi: '₹ 4,900/month',
      insurance: '₹ 13,800',
      rating: 4.4,
      reviews: 280,
      mileage: 27,
      engine: '373 cc',
      fuel: 'Petrol',
      transmission: '6-speed Manual',
      gearbox: '6-Speed Slipper Clutch',
      driveType: 'Chain Drive',
      topSpeed: '148 km/h',
      seating: 2,
      fuelTank: '13 Litres',
      headlamps: 'Full LED Auto',
      alloys: 'Yes (17-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/bajaj/pulsar-n160/source/pulsar-n16068d236047cb91.jpg?tr=w-360',
    },
    {
      brand: 'TVS',
      name: 'Raider 125',
      variant: 'SmartXonnect',
      price: 95000,
      onRoadPrice: '₹ 1,12,000',
      emi: '₹ 2,120/month',
      insurance: '₹ 7,800',
      rating: 4.4,
      reviews: 620,
      mileage: 56,
      engine: '124.8 cc',
      fuel: 'Petrol',
      transmission: '5-speed Manual',
      gearbox: '5-Speed',
      driveType: 'Chain Drive',
      topSpeed: '112 km/h',
      seating: 2,
      fuelTank: '10 Litres',
      headlamps: 'LED Headlamp',
      alloys: 'Yes (17-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/tvs/raider/source/raider68b7fd149e32c.jpg?tr=w-360',
    },
    {
      brand: 'Hero',
      name: 'Splendor Plus',
      variant: 'XTEC i3S',
      price: 75000,
      onRoadPrice: '₹ 89,500',
      emi: '₹ 1,680/month',
      insurance: '₹ 6,400',
      rating: 4.5,
      reviews: 940,
      mileage: 70,
      engine: '97.2 cc',
      fuel: 'Petrol',
      transmission: '4-speed Manual',
      gearbox: '4-Speed Constant Mesh',
      driveType: 'Chain Drive',
      topSpeed: '87 km/h',
      seating: 2,
      fuelTank: '9.8 Litres',
      headlamps: 'LED High Intensity',
      alloys: 'Yes (18-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/hero-motocorp/hero-motocorp-splendor/source/hero-motocorp-splendor68a6fbffe9b01.jpg?tr=w-360',
    },
  ],
  Tractor: [
    {
      brand: 'Mahindra',
      name: '575 DI',
      variant: 'XP Plus',
      price: 850000,
      onRoadPrice: '₹ 8,85,000',
      emi: '₹ 18,900/month',
      insurance: '₹ 16,500',
      rating: 4.5,
      reviews: 310,
      power: 45,
      cylinders: '3 Cylinders',
      lift: 1700,
      gearbox: '8 Forward + 2 Reverse',
      fuel: 'Diesel',
      driveType: '2WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
    },
    {
      brand: 'John Deere',
      name: '5105',
      variant: '4WD GearPro',
      price: 1250000,
      onRoadPrice: '₹ 13,05,000',
      emi: '₹ 27,800/month',
      insurance: '₹ 22,000',
      rating: 4.4,
      reviews: 195,
      power: 40,
      cylinders: '3 Cylinders',
      lift: 2000,
      gearbox: '8 Forward + 4 Reverse',
      fuel: 'Diesel',
      driveType: '4WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/5310-4wd-1632222789.webp?width=347&height=202',
    },
    {
      brand: 'Sonalika',
      name: 'DI 60',
      variant: 'MM Super',
      price: 780000,
      onRoadPrice: '₹ 8,15,000',
      emi: '₹ 17,400/month',
      insurance: '₹ 15,200',
      rating: 4.3,
      reviews: 240,
      power: 60,
      cylinders: '4 Cylinders',
      lift: 2000,
      gearbox: '12 Forward + 3 Reverse',
      fuel: 'Diesel',
      driveType: '2WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202',
    },
    {
      brand: 'Escorts',
      name: 'Farmtrac 60',
      variant: 'PowerMaxx',
      price: 920000,
      onRoadPrice: '₹ 9,60,000',
      emi: '₹ 20,500/month',
      insurance: '₹ 17,800',
      rating: 4.3,
      reviews: 165,
      power: 50,
      cylinders: '3 Cylinders',
      lift: 2000,
      gearbox: '8 Forward + 2 Reverse',
      fuel: 'Diesel',
      driveType: '2WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
    },
    {
      brand: 'Mahindra',
      name: '265 DI',
      variant: 'Power Plus',
      price: 650000,
      onRoadPrice: '₹ 6,80,000',
      emi: '₹ 14,500/month',
      insurance: '₹ 13,400',
      rating: 4.2,
      reviews: 290,
      power: 30,
      cylinders: '2 Cylinders',
      lift: 1000,
      gearbox: '8 Forward + 2 Reverse',
      fuel: 'Diesel',
      driveType: '2WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/241-di-maha-shakti-1632209992.webp?width=694&height=404',
    },
    {
      brand: 'Sonalika',
      name: 'Sikander 745 DI',
      variant: 'DLX',
      price: 820000,
      onRoadPrice: '₹ 8,55,000',
      emi: '₹ 18,200/month',
      insurance: '₹ 16,000',
      rating: 4.4,
      reviews: 185,
      power: 50,
      cylinders: '3 Cylinders',
      lift: 1800,
      gearbox: '8 Forward + 2 Reverse',
      fuel: 'Diesel',
      driveType: '2WD',
      seating: 1,
      image: 'https://assets.tractorjunction.com/tractor-junction/assets/images/upload/745-di-iii-sikander-1631526194.webp?width=347&height=202',
    },
  ],
  EV: [
    {
      brand: 'Tata',
      name: 'Nexon EV',
      variant: 'Empowered LR',
      price: 1449000,
      onRoadPrice: '₹ 15,25,000',
      emi: '₹ 31,500/month',
      insurance: '₹ 62,000',
      rating: 4.4,
      reviews: 430,
      range: 312,
      battery: 30.2,
      topSpeed: 120,
      charging: 8.5,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 5,
      bootSpace: '350 Litres',
      headlamps: 'LED Projector',
      alloys: 'Yes (16-inch)',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier-EV/9564/1759821423250/front-left-side-47.jpg?tr=w-664',
    },
    {
      brand: 'MG',
      name: 'Comet EV',
      variant: 'Exclusive FC',
      price: 798000,
      onRoadPrice: '₹ 8,45,000',
      emi: '₹ 17,400/month',
      insurance: '₹ 36,500',
      rating: 4.2,
      reviews: 210,
      range: 230,
      battery: 17.3,
      topSpeed: 100,
      charging: 7,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 4,
      bootSpace: '169 Litres',
      headlamps: 'LED Strip',
      alloys: 'Wheel Covers',
      image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Comet-EV/11556/1755844102300/front-left-side-47.jpg?tr=w-664',
    },
    {
      brand: 'Ather',
      name: '450X',
      variant: 'Pro Pack (3.7 kWh)',
      price: 138000,
      onRoadPrice: '₹ 1,52,000',
      emi: '₹ 3,050/month',
      insurance: '₹ 9,200',
      rating: 4.5,
      reviews: 540,
      range: 111,
      battery: 3.7,
      topSpeed: 90,
      charging: 5.5,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 2,
      headlamps: 'Full LED',
      alloys: 'Yes (12-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/honda/activa-electric/source/activa-electric68ce3ab3c7624.jpg',
    },
    {
      brand: 'Ola',
      name: 'S1 Pro',
      variant: 'Gen 2 (4 kWh)',
      price: 130000,
      onRoadPrice: '₹ 1,43,000',
      emi: '₹ 2,890/month',
      insurance: '₹ 8,700',
      rating: 4.3,
      reviews: 780,
      range: 195,
      battery: 4,
      topSpeed: 116,
      charging: 6.5,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 2,
      headlamps: 'LED Projector',
      alloys: 'Yes (12-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/vida/vx2/source/vx268d1139c16533.jpg',
    },
    {
      brand: 'TVS',
      name: 'iQube',
      variant: 'S (3.4 kWh)',
      price: 117000,
      onRoadPrice: '₹ 1,29,500',
      emi: '₹ 2,600/month',
      insurance: '₹ 8,100',
      rating: 4.3,
      reviews: 490,
      range: 100,
      battery: 3.4,
      topSpeed: 78,
      charging: 4.5,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 2,
      headlamps: 'Full LED',
      alloys: 'Yes (12-inch)',
      image: 'https://cdn.bikedekho.com/processedimages/tvs/iqube-electric/source/iqube-electric68a806fdb536c.jpg',
    },
    {
      brand: 'Hero',
      name: 'Electric Flash',
      variant: 'LX',
      price: 85000,
      onRoadPrice: '₹ 94,000',
      emi: '₹ 1,920/month',
      insurance: '₹ 6,500',
      rating: 3.9,
      reviews: 145,
      range: 85,
      battery: 1.5,
      topSpeed: 25,
      charging: 5,
      fuel: 'Electric',
      transmission: 'Automatic',
      seating: 2,
      headlamps: 'LED Headlamp',
      alloys: 'Yes',
      image: 'https://imgd.aeplcdn.net/1360x720/n/cw/ec/46124/hero-flash-lx-right-side-view.webp?isig=0&q=80',
    },
  ],
}

const SPEC_SECTIONS = [
  {
    id: 'basic',
    title: 'Basic Information',
    rows: [
      { label: 'Variant', key: 'variant' },
      { label: 'Ex-Showroom Price', key: 'price', better: 'low', format: 'price' },
      { label: 'On-Road Price', key: 'onRoadPrice' },
      { label: 'Finance Available (EMI)', key: 'emi' },
      { label: 'Insurance', key: 'insurance' },
      { label: 'User Rating', key: 'rating', better: 'high', format: 'rating' },
    ],
  },
  {
    id: 'engine',
    title: 'Engine & Transmission',
    rows: [
      { label: 'Engine Displacement', key: 'engine' },
      { label: 'Engine Power', key: 'power', better: 'high', unit: 'HP' },
      { label: 'Cylinders', key: 'cylinders' },
      { label: 'Battery Capacity', key: 'battery', better: 'high', unit: 'kWh' },
      { label: 'Transmission', key: 'transmission' },
      { label: 'Gearbox', key: 'gearbox' },
      { label: 'Drive Type', key: 'driveType' },
      { label: 'Charging Time', key: 'charging', better: 'low', unit: 'hrs' },
    ],
  },
  {
    id: 'performance',
    title: 'Fuel & Performance',
    rows: [
      { label: 'Fuel / Energy Type', key: 'fuel' },
      { label: 'Mileage', key: 'mileage', better: 'high', unit: 'kmpl' },
      { label: 'Driving Range', key: 'range', better: 'high', unit: 'km' },
      { label: 'Top Speed', key: 'topSpeed', better: 'high', unit: 'km/h' },
    ],
  },
  {
    id: 'dimensions',
    title: 'Dimensions & Capacity',
    rows: [
      { label: 'Seating Capacity', key: 'seating', unit: 'Seater' },
      { label: 'Lifting Capacity', key: 'lift', better: 'high', unit: 'kg' },
      { label: 'Boot Space', key: 'bootSpace' },
      { label: 'Fuel Tank Capacity', key: 'fuelTank' },
      { label: 'Length', key: 'length' },
      { label: 'Width', key: 'width' },
      { label: 'Wheelbase', key: 'wheelbase' },
    ],
  },
  {
    id: 'comfort',
    title: 'Comfort & Safety',
    rows: [
      { label: 'Airbags', key: 'airbags' },
      { label: 'ABS & Braking', key: 'abs' },
      { label: 'Infotainment', key: 'infotainment' },
      { label: 'Sunroof', key: 'sunroof' },
      { label: 'Cruise Control', key: 'cruiseControl' },
    ],
  },
  {
    id: 'exterior',
    title: 'Exterior',
    rows: [
      { label: 'Headlamps', key: 'headlamps' },
      { label: 'Alloy Wheels', key: 'alloys' },
    ],
  },
]

const getVehicleImage = (vehicle) =>
  vehicle.image ||
  (CUSTOM_VEHICLE_IMAGES[vehicle.name] && CUSTOM_VEHICLE_IMAGES[vehicle.name].trim()) ||
  ''

const formatPrice = (n) => `₹ ${Number(n).toLocaleString('en-IN')}`

const formatCellValue = (row, vehicle) => {
  const value = vehicle[row.key]
  if (value === undefined || value === null || value === '') return '—'
  if (row.format === 'price') return formatPrice(value)
  if (row.format === 'rating') {
    return `${value} ★ (${vehicle.reviews || 120} reviews)`
  }
  return row.unit ? `${value} ${row.unit}` : String(value)
}

const getRowWinnerIndex = (row, vehicles) => {
  if (!row.better) return -1
  let bestIdx = -1
  let bestVal = null

  vehicles.forEach((v, idx) => {
    const raw = v?.[row.key]
    if (raw === undefined || raw === null || raw === '') return
    const num = Number(raw)
    if (Number.isNaN(num)) return
    if (bestVal === null) {
      bestVal = num
      bestIdx = idx
    } else if (row.better === 'high' && num > bestVal) {
      bestVal = num
      bestIdx = idx
    } else if (row.better === 'low' && num < bestVal) {
      bestVal = num
      bestIdx = idx
    } else if (num === bestVal) {
      bestIdx = -1
    }
  })

  return bestIdx
}

const isRowCommon = (row, vehicles) => {
  const vals = vehicles.map((v) => String(v?.[row.key] ?? '—'))
  return vals.every((val) => val === vals[0])
}

const selectCls =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-[#1E7FB0] focus:outline-none'

export default function Compare() {
  const { selectedCategory, setSelectedCategory } = useCategory()
  const [searchParams] = useSearchParams()
  const tableRef = useRef(null)

  const category = COMPARE_DATA[selectedCategory] ? selectedCategory : 'Car'
  const list = COMPARE_DATA[category]

  const typeParam = searchParams.get('type')
  const v1Param = searchParams.get('v1')
  const v2Param = searchParams.get('v2')

  // Shuru mein sirf 2 vehicles; 3rd aur 4th tabhi aayenge jab user add karega
  const [firstName, setFirstName] = useState(list[0].name)
  const [secondName, setSecondName] = useState(list[1].name)
  const [extraVehicles, setExtraVehicles] = useState([]) // max 2 extra (total up to 4)
  const [addingSlot, setAddingSlot] = useState(false) // true jab "+ Add" box ka dropdown khula ho

  const [hideCommon, setHideCommon] = useState(false)
  const [highlightDiff, setHighlightDiff] = useState(false)
  const [specSearch, setSpecSearch] = useState('')

  // 'all' = sab sections dikhenge; kisi tab pe click karne par baaki hide ho jayenge aur sirf wahi dikhega (no scroll)
  const [activeTab, setActiveTab] = useState('all')
  const [openSections, setOpenSections] = useState({
    basic: true,
    engine: true,
    performance: false,
    dimensions: false,
    comfort: false,
    exterior: false,
  })

  useEffect(() => {
    if (typeParam && COMPARE_DATA[typeParam] && typeParam !== selectedCategory) {
      setSelectedCategory(typeParam)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeParam])

  useEffect(() => {
    const a = list.find((v) => v.name === v1Param)
    const b = list.find((v) => v.name === v2Param)
    const firstVal = a ? a.name : list[0].name
    const secondVal = b && b.name !== firstVal ? b.name : list[1].name
    setFirstName(firstVal)
    setSecondName(secondVal)
    setExtraVehicles([])
    setAddingSlot(false)
  }, [category, v1Param, v2Param]) // eslint-disable-line react-hooks/exhaustive-deps

  const selectedVehicles = useMemo(() => {
    const v1 = list.find((v) => v.name === firstName) || list[0]
    const v2 = list.find((v) => v.name === secondName) || list[1]
    const used = new Set([v1.name, v2.name])
    const validExtras = []
    for (const name of extraVehicles) {
      if (validExtras.length >= 2) break
      const found = list.find((item) => item.name === name && !used.has(item.name))
      if (found) {
        used.add(found.name)
        validExtras.push(found)
      }
    }
    return [v1, v2, ...validExtras]
  }, [list, firstName, secondName, extraVehicles])

  const availableToAdd = useMemo(() => {
    const used = new Set(selectedVehicles.map((v) => v.name))
    return list.filter((item) => !used.has(item.name))
  }, [list, selectedVehicles])

  const handleSelectExtra = (name) => {
    if (!name) return
    setExtraVehicles((prev) => [...prev, name].slice(0, 2))
    setAddingSlot(false)
  }

  const handleRemoveExtra = (indexInSelected) => {
    const extraIdx = indexInSelected - 2
    if (extraIdx < 0) return
    setExtraVehicles((prev) => prev.filter((_, i) => i !== extraIdx))
  }

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  // Click karne par scroll nahi hoga; sirf wahi tab/section dikhega aur baaki hide ho jayenge
  const handleTabClick = (id) => {
    setActiveTab(id)
    if (id !== 'all') {
      setOpenSections((prev) => ({ ...prev, [id]: true }))
    }
  }

  const detailLink = (v) =>
    `/vehicle/${category.toLowerCase()}/${`${v.brand} ${v.name}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}`

  const similarComparisons = useMemo(() => {
    const pairs = []
    for (let i = 1; i < Math.min(list.length, 4); i++) {
      pairs.push([list[0], list[i]])
    }
    return pairs
  }, [list])

  const visibleSections = useMemo(() => {
    if (specSearch.trim()) return SPEC_SECTIONS
    if (activeTab === 'all') return SPEC_SECTIONS
    return SPEC_SECTIONS.filter((sec) => sec.id === activeTab)
  }, [activeTab, specSearch])

  const colCount = selectedVehicles.length
  const tableGridStyle = {
    gridTemplateColumns:
      colCount === 4
        ? 'minmax(125px, 1.1fr) repeat(4, minmax(0, 1fr))'
        : colCount === 3
          ? 'minmax(135px, 1.15fr) repeat(3, minmax(0, 1fr))'
          : 'minmax(135px, 1.25fr) repeat(2, minmax(0, 1fr))',
  }

  return (
    <div className="min-h-screen pb-20 bg-white text-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-6  max-w-[1320px]">
        {/* Hero Banner */}
        {/* Hero Banner — BrandStores jaisi size aur dark navy styling */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-md mb-6 text-white"
          style={{
            background: `radial-gradient(circle at 85% 20%, ${THEME.navyMid} 0%, ${THEME.navy} 48%, ${THEME.navyDeep} 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: THEME.sea }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10"
          />

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-wider text-white">
                COMPARE VEHICLES
              </span>
              <h1 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Compare side by side
              </h1>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed">
                Pick vehicles to compare prices, mileage, engine specs, and features side by side.
              </p>
            </div>
          </div>
        </motion.section>
        {/* Title & Category Tabs */}
        <div className="mb-5 flex items-center justify-between gap-3 flex-wrap">
          <p
            className="text-base sm:text-lg font-extrabold"
            style={{ color: THEME.navy }}
          >
            {selectedVehicles.map((v) => `${v.brand} ${v.name}`).join(' vs ')} comparison
          </p>

          <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-bold border transition ${active
                      ? 'text-white border-[#1E7FB0]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  style={active ? { backgroundColor: THEME.sea } : undefined}
                  role="tab"
                  aria-selected={active}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Comparison Card */}
        <section
          ref={tableRef}
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs"
        >
          {/* Left Checkboxes + Right Cards Grid (Shuru mein 2 cards + 1 Add box; add karne par 3rd aur 4th aayenge) */}
          <div className="grid grid-cols-1 lg:grid-cols-[175px_1fr] gap-5 items-start">
            <div className="flex lg:flex-col flex-wrap gap-4 lg:pt-8">
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={hideCommon}
                  onChange={(e) => setHideCommon(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1E7FB0] focus:ring-0"
                />
                <span>Hide Common Features</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={highlightDiff}
                  onChange={(e) => setHighlightDiff(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1E7FB0] focus:ring-0"
                />
                <span>Highlight Differences</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
              {selectedVehicles.map((v, idx) => {
                const usedByOthers = selectedVehicles
                  .filter((_, i) => i !== idx)
                  .map((item) => item.name)
                const isExtra = idx >= 2

                return (
                  <div
                    key={`${v.name}-${idx}`}
                    className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 transition hover:border-slate-300"
                  >
                    {isExtra && (
                      <button
                        type="button"
                        onClick={() => handleRemoveExtra(idx)}
                        aria-label="Remove vehicle"
                        className="absolute top-2 right-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-white/90 border border-slate-200 text-slate-500 hover:text-red-600"
                      >
                        <FaTimes className="text-[10px]" />
                      </button>
                    )}

                    <div className="h-28 w-full overflow-hidden rounded-lg bg-slate-50">
                      <SafeImage
                        src={getVehicleImage(v)}
                        alt={`${v.brand} ${v.name}`}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="mt-2.5">
                      <select
                        aria-label={`Select ${category} ${idx + 1}`}
                        value={v.name}
                        onChange={(e) => {
                          const val = e.target.value
                          if (idx === 0) setFirstName(val)
                          else if (idx === 1) setSecondName(val)
                          else {
                            const extraIdx = idx - 2
                            setExtraVehicles((prev) =>
                              prev.map((item, i) => (i === extraIdx ? val : item))
                            )
                          }
                        }}
                        className={selectCls}
                      >
                        {list
                          .filter((item) => !usedByOthers.includes(item.name))
                          .map((item) => (
                            <option key={item.name} value={item.name}>
                              {item.brand} {item.name}
                            </option>
                          ))}
                      </select>

                      <p className="mt-1.5 text-[11px] text-slate-500 truncate">
                        {v.variant || 'Standard'}
                      </p>
                      <p
                        className="mt-0.5 text-sm font-extrabold"
                        style={{ color: THEME.navy }}
                      >
                        {formatPrice(v.price)}
                      </p>
                    </div>

                    <Link
                      to={detailLink(v)}
                      state={{
                        vehicleFromCompare: {
                          ...v,
                          category,
                          image: getVehicleImage(v),
                        },
                      }}
                      className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-[#1E7FB0] bg-white py-1.5 text-xs font-bold transition hover:bg-[#FFFFFF] hover:text-white"
                      style={{ color: THEME.sea }}
                    >
                      View Details
                    </Link>
                  </div>
                )
              })}

              {/* Add Slot Box with Dropdown Options (Jab tak 4 vehicles na hon) */}
              {selectedVehicles.length < 4 && availableToAdd.length > 0 && (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-center min-h-[220px] hover:border-[#1E7FB0] transition">
                  {!addingSlot ? (
                    <button
                      type="button"
                      onClick={() => setAddingSlot(true)}
                      className="flex flex-col items-center justify-center w-full h-full"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 bg-white text-slate-600">
                        <FaPlus className="text-xs" />
                      </span>
                      <span className="mt-2.5 text-xs font-bold text-slate-700">
                        Add {category}
                      </span>
                    </button>
                  ) : (
                    <div className="w-full space-y-2">
                      <p className="text-xs font-bold text-slate-700">
                        Select {category} to add
                      </p>
                      <select
                        aria-label={`Add another ${category}`}
                        defaultValue=""
                        onChange={(e) => handleSelectExtra(e.target.value)}
                        className={selectCls}
                      >
                        <option value="" disabled>
                          -- Choose {category} --
                        </option>
                        {availableToAdd.map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.brand} {item.name} ({formatPrice(item.price)})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setAddingSlot(false)}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Section Filter Tabs (Click karne par scroll nahi hoga; baaki hide ho jayenge) + Search Input */}
          <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-4 overflow-x-auto">
              <button
                type="button"
                onClick={() => handleTabClick('all')}
                className={`shrink-0 pb-2 text-xs font-bold border-b-2 transition ${activeTab === 'all'
                    ? 'border-[#1E7FB0] text-[#1E7FB0]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
              >
                All Specs
              </button>

              {SPEC_SECTIONS.map((sec) => {
                const isActive = activeTab === sec.id
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleTabClick(sec.id)}
                    className={`shrink-0 pb-2 text-xs font-bold border-b-2 transition ${isActive
                        ? 'border-[#1E7FB0] text-[#1E7FB0]'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                  >
                    {sec.title}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400" />
              <input
                type="text"
                value={specSearch}
                onChange={(e) => setSpecSearch(e.target.value)}
                placeholder="Search a spec e.g. Mileage"
                className="w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:border-[#1E7FB0] focus:outline-none"
              />
            </div>
          </div>

          {/* Light Specification Tables */}
          <div className="mt-5 space-y-4">
            {visibleSections.map((sec) => {
              const filteredRows = sec.rows.filter((row) => {
                const matchesSearch =
                  !specSearch.trim() ||
                  row.label.toLowerCase().includes(specSearch.toLowerCase())
                if (!matchesSearch) return false
                if (hideCommon && isRowCommon(row, selectedVehicles)) return false

                return selectedVehicles.some((v) => {
                  const val = v?.[row.key]
                  return val !== undefined && val !== null && val !== ''
                })
              })

              if (filteredRows.length === 0) return null
              const isOpen =
                activeTab !== 'all' || specSearch.trim()
                  ? true
                  : Boolean(openSections[sec.id])

              return (
                <div
                  key={sec.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(sec.id)}
                    className="flex w-full items-center justify-between bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-100/80 transition"
                  >
                    <span>{sec.title}</span>
                    {isOpen ? (
                      <FaChevronUp className="text-[10px] text-slate-500" />
                    ) : (
                      <FaChevronDown className="text-[10px] text-slate-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-slate-100">
                      {filteredRows.map((row) => {
                        const winIdx = getRowWinnerIndex(row, selectedVehicles)
                        const isDiff = !isRowCommon(row, selectedVehicles)
                        const diffCls =
                          highlightDiff && isDiff ? 'bg-sky-50/50' : ''

                        return (
                          <div
                            key={row.key}
                            style={tableGridStyle}
                            className={`grid items-center text-xs ${diffCls}`}
                          >
                            <div className="px-4 py-2.5 font-semibold text-slate-500">
                              {row.label}
                            </div>

                            {selectedVehicles.map((v, vIdx) => {
                              const isCellWinner = winIdx === vIdx
                              return (
                                <div
                                  key={`${v.name}-${row.key}`}
                                  className={`px-3 py-2.5 border-l border-slate-100 text-center flex items-center justify-center gap-1 ${isCellWinner
                                      ? 'font-bold text-emerald-700 bg-emerald-50/50'
                                      : 'font-medium text-slate-800'
                                    }`}
                                >
                                  {isCellWinner && (
                                    <FaCheckCircle className="shrink-0 text-emerald-600 text-[11px]" />
                                  )}
                                  <span>{formatCellValue(row, v)}</span>
                                </div>
                              )
                            })}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Similar Comparisons */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs">
          <h2
            className="text-base sm:text-lg font-extrabold mb-4"
            style={{ color: THEME.navy }}
          >
            {list[0].name} comparison with similar {category.toLowerCase()}s
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {similarComparisons.map(([a, b]) => (
              <div
                key={`${a.name}-${b.name}`}
                className="rounded-xl border border-slate-200 p-3.5 flex flex-col justify-between"
              >
                <div className="grid grid-cols-2 gap-2 items-center">
                  <div className="h-20 rounded-lg bg-slate-50 p-1.5 flex items-center justify-center">
                    <SafeImage
                      src={getVehicleImage(a)}
                      alt={a.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="h-20 rounded-lg bg-slate-50 p-1.5 flex items-center justify-center">
                    <SafeImage
                      src={getVehicleImage(b)}
                      alt={b.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2 text-center">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {a.brand} {a.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{formatPrice(a.price)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {b.brand} {b.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{formatPrice(b.price)}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFirstName(a.name)
                    setSecondName(b.name)
                    setExtraVehicles([])
                    setAddingSlot(false)
                    tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-xs font-bold text-slate-700 hover:border-[#1E7FB0] hover:text-[#1E7FB0] transition"
                >
                  {a.name} vs {b.name}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}