import { Vehicle, TravelService, Destination, TourPackage, CustomerReview, FaqItem } from '../types';

export const VEHICLE_FLEET: Vehicle[] = [
  {
    id: 'sedan',
    category: 'Sedan',
    name: 'Sedan (Swift Dzire / Etios / Aura)',
    models: 'Maruti Suzuki Dzire, Toyota Etios, Hyundai Aura',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    passengers: 4,
    luggage: 2,
    ac: true,
    idealFor: 'Solo travellers, couples, small families, airport transfers & quick business trips',
    fuelType: 'CNG / Diesel / Petrol',
    features: ['High Fuel Efficiency', 'Spacious Boot Space', 'Smooth AC & Music System', 'Neat & Clean Interiors'],
    startingRate: 'Starting from ₹11/km (Outstation) or ₹1,600 (Local 8hr/80km)',
    isPopular: true
  },
  {
    id: 'suv',
    category: 'SUV',
    name: 'SUV (Maruti Ertiga / Toyota Rumion / Kia Carens)',
    models: 'Maruti Suzuki Ertiga, Toyota Rumion, Kia Carens',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    passengers: 6,
    luggage: 3,
    ac: true,
    idealFor: 'Family weekend outings, pilgrimage tours, 5-6 passenger groups with luggage',
    fuelType: 'Diesel / CNG',
    features: ['Dual AC Vents for all rows', 'Comfortable Reclining Seats', 'Generous Legroom', 'USB Charging Points'],
    startingRate: 'Starting from ₹14/km (Outstation) or ₹2,200 (Local 8hr/80km)',
    isPopular: true
  },
  {
    id: 'premium-suv',
    category: 'Premium SUV',
    name: 'Premium SUV (Toyota Innova Crysta / Hycross)',
    models: 'Toyota Innova Crysta, Toyota Hycross',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    passengers: 7,
    luggage: 4,
    ac: true,
    idealFor: 'Long outstation tours, VIP corporate travel, hill station journeys (Mahabaleshwar, Goa), maximum ride comfort',
    fuelType: 'Diesel / Hybrid',
    features: ['Plush Captain Seats', 'Superior Suspension & Safety', 'Individual AC Climate Control', 'Ultra Quiet & Smooth Highway Drive'],
    startingRate: 'Starting from ₹17/km (Outstation) or ₹3,000 (Local 8hr/80km)',
    isPopular: true
  },
  {
    id: 'tempo-traveller',
    category: 'Tempo Traveller',
    name: 'Tempo Traveller (12 / 17 / 20 / 26 Seater)',
    models: 'Force Urbania, Force Traveller Luxury 2x1 & 2x2',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    passengers: 20,
    luggage: 12,
    ac: true,
    idealFor: 'Large joint families, wedding transport, Ashtavinayak darshan tours, office team offsites, school/college trips',
    fuelType: 'Diesel',
    features: ['Pushback Reclining Seats', 'Overhead AC Louvers', 'LED TV & Audio Entertainment System', 'Huge Separate Luggage Boot'],
    startingRate: 'Starting from ₹24/km (Outstation) or customized package rates',
    isPopular: false
  }
];

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: 'one-way-cab',
    title: 'One Way Cab',
    slug: 'one-way-cab',
    iconName: 'ArrowRightCircle',
    tagline: 'Pay only for one-way drop with zero return fare burden',
    description: 'Comfortable point-to-point travel with flexible doorstep pickup anywhere in Pune/PCMC and drop at your chosen destination.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    highlights: ['Door-to-door pickup & drop', 'No return fare charge', 'All-inclusive toll & tax clarity', 'Available 24/7 on short notice'],
    popularFor: 'Pune to Mumbai, Pune to Nashik, Pune to Shirdi, Pune to Kolhapur',
    bookingTip: 'Book at least 2-4 hours in advance for guaranteed best car assignment.'
  },
  {
    id: 'round-trip-cab',
    title: 'Round Trip Cab',
    slug: 'round-trip-cab',
    iconName: 'Repeat',
    tagline: 'Convenient return travel for family, business and leisure vacations',
    description: 'Enjoy a dedicated vehicle with an experienced driver for your entire multi-stop or weekend holiday trip with full itinerary flexibility.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    highlights: ['Car & driver stay with you', 'Flexible sightseeing stops', 'Transparent per-km or day rate', 'Comfortable AC rides'],
    popularFor: 'Mahabaleshwar, Lonavala, Alibaug, Goa, Panchgani, Konkan tours',
    bookingTip: 'Ideal for 2 to 5 days weekend holidays and family pilgrimage trips.'
  },
  {
    id: 'airport-transfer',
    title: 'Airport Transfer',
    slug: 'airport-transfer',
    iconName: 'Plane',
    tagline: 'On-time pickup and drop for Pune and Mumbai International Airport',
    description: 'Reliable, punctual airport cab transfers ensuring you reach Pune Airport (PNQ) or Mumbai Chhatrapati Shivaji International Airport (BOM) without travel anxiety.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    highlights: ['Flight tracking & on-time pickup', 'Spacious boot for heavy suitcases', 'Late night & early morning support', 'Expressway toll included options'],
    popularFor: 'Pune to Mumbai Airport (T1 & T2), Pune Lohegaon Airport pickups',
    bookingTip: 'We recommend starting 4.5 hours before Mumbai international departures.'
  },
  {
    id: 'outstation-cab',
    title: 'Outstation Cab',
    slug: 'outstation-cab',
    iconName: 'Compass',
    tagline: 'Comfortable long-distance travel across Maharashtra and interstate destinations',
    description: 'Travel stress-free on highways with seasoned drivers who know Maharashtra routes, ghats, food stops, and scenic points inside out.',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80',
    highlights: ['Well-maintained highway-tested fleet', 'Courteous & verified drivers', 'Safe night driving standards', 'Clear billing with no hidden extras'],
    popularFor: 'Shirdi, Kolhapur, Goa, Ratnagiri, Aurangabad / Sambhajinagar, Surat',
    bookingTip: 'Get our customized outstation package for multi-day itineraries.'
  },
  {
    id: 'local-car-rental',
    title: 'Local Car Rental',
    slug: 'local-car-rental',
    iconName: 'Clock',
    tagline: 'Hourly, half-day (4hr/40km) and full-day (8hr/80km) vehicle hire in Pune & PCMC',
    description: 'Hire a comfortable chauffeur-driven car for city errands, medical visits, shopping sprees, family events, or client visits across Pune.',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
    highlights: ['Flexible hourly packages', 'No parking hassle in busy areas', 'Chauffeur with local route knowledge', 'Ideal for wedding and festive guest movement'],
    popularFor: 'Pune City Tour, PCMC industrial visits, Hinjewadi IT parks, shopping at Phoenix/Camp',
    bookingTip: 'Extensions are calculated transparently per extra hour and kilometer.'
  },
  {
    id: 'corporate-travel',
    title: 'Corporate Travel',
    slug: 'corporate-travel',
    iconName: 'Briefcase',
    tagline: 'Professional transportation solutions for companies and business executives',
    description: 'Punctual, spotless, executive fleet service for business delegates, client airport pickups, daily office shuttles, and industrial park transfers in Bhosari & Chakan.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    highlights: ['GST invoice billing support', 'Uniformed, polite drivers', 'Premium sedans & Crysta SUVs', 'Dedicated account coordinator'],
    popularFor: 'Hinjewadi Phase 1-3, Chakan MIDC, Bhosari MIDC, Talawade IT Park, Magarpatta',
    bookingTip: 'Monthly and regular corporate contract packages available.'
  },
  {
    id: 'family-tours',
    title: 'Family Tours',
    slug: 'family-tours',
    iconName: 'Users',
    tagline: 'Comfortable and safe travel arrangements for families and kids',
    description: 'Plan unforgettable family holidays to hill stations, temples, and coastal beaches with comfortable seating, gentle driving, and kid-friendly stops.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
    highlights: ['Elderly-friendly vehicle boarding', 'Customized halt times for food & rest', 'Spacious Ertiga and Innova seating', 'Safety first priority'],
    popularFor: 'Mahabaleshwar-Panchgani, Lonavala-Khandala, Shirdi-Shani Shingnapur, Konkan',
    bookingTip: 'Mention elderly family members or child luggage for the most comfortable seating setup.'
  },
  {
    id: 'tempo-traveller',
    title: 'Tempo Traveller',
    slug: 'tempo-traveller',
    iconName: 'Bus',
    tagline: 'Group transportation for larger families, corporate teams, and pilgrim yatra',
    description: 'Spacious 12 to 26-seater luxury Tempo Travellers with individual push-back seats, powerful AC, music systems, and ample luggage boot for group journeys.',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    highlights: ['12, 17, 20 & 26 seater options', 'Push-back luxury bucket seats', 'High-roof interior for easy walking', 'Experienced heavy vehicle driver'],
    popularFor: 'Ashtavinayak Darshan 8 Ganpati, Goa Group Tour, Wedding Guest Shuttles',
    bookingTip: 'Book 3-7 days in advance during wedding & festive holiday seasons.'
  }
];

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'pune-to-mumbai',
    route: 'Pune → Mumbai / Mumbai Airport',
    fromCity: 'Pune & PCMC',
    toCity: 'Mumbai (City / T1 / T2 Airport / Navi Mumbai)',
    category: 'Metro & Airport',
    distanceKm: 155,
    durationHours: '3.5 - 4 Hours',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Expressway point-to-point drop and pickup for South Mumbai, Western Suburbs, and Chhatrapati Shivaji Maharaj International Airport.',
    longDescription: 'Our Pune to Mumbai cab service offers the smoothest expressway travel with experienced drivers accustomed to Mumbai traffic patterns and airport terminals. Whether you need an early morning flight drop at Terminal 2, a business trip to BKC, or a family visit to Dadar/Thane, we provide door-to-door service with zero stress.',
    popularPlaces: ['Mumbai T2 International Airport', 'Bandra Kurla Complex (BKC)', 'Marine Drive & Gateway of India', 'Dadar / Thane / Navi Mumbai', 'Siddhi Vinayak Temple'],
    recommendedVehicles: ['Sedan (Dzire)', 'SUV (Ertiga)', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹2,200 (One Way Sedan) / ₹4,200 (Round Trip)',
    routeHighlights: ['Mumbai-Pune Expressway', 'Expressway food malls halt', 'Khandala Ghat scenic view', 'FASTag automated tolls'],
    faqs: [
      { question: 'What is the travel time from Pune/PCMC to Mumbai Airport?', answer: 'It generally takes around 3.5 to 4 hours via the Mumbai-Pune Expressway depending on traffic.' },
      { question: 'Are toll charges included in the quote?', answer: 'Yes, we provide transparent billing where you can choose all-inclusive tolls or actuals.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-mahabaleshwar',
    route: 'Pune → Mahabaleshwar & Panchgani',
    fromCity: 'Pune & PCMC',
    toCity: 'Mahabaleshwar / Panchgani',
    category: 'Hill Station',
    distanceKm: 120,
    durationHours: '3.0 - 3.5 Hours',
    image: 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Escape to the strawberry capital and Sahyadri viewpoints with smooth hill-driving experienced chauffeurs.',
    longDescription: 'Enjoy a refreshing mountain drive to Mahabaleshwar and Panchgani. Famous for strawberry farms, Arthur’s Seat, Venna Lake, and Mapro Garden, this is Maharashtra’s favorite hill station. Our drivers are trained for Pasarni Ghat ascent, ensuring your family enjoys scenic vistas with total safety.',
    popularPlaces: ['Mapro Garden Panchgani', 'Venna Lake Boating', 'Arthur Seat & Elephant Point', 'Old Mahabaleshwar Temple', 'Table Land Panchgani', 'Pratapgad Fort'],
    recommendedVehicles: ['SUV Ertiga', 'Innova Crysta', 'Sedan Dzire'],
    approxStartingFare: 'Starting ₹2,400 (One Way) / ₹4,500 (1-Day Round Trip)',
    routeHighlights: ['NH48 Highway & Pasarni Ghat', 'Panchgani view points', 'Strawberry farm stops', 'Pleasant year-round climate'],
    faqs: [
      { question: 'Can the cab do local sightseeing in Mahabaleshwar?', answer: 'Yes! Round-trip and package bookings include local sightseeing covering all main points.' },
      { question: 'Are child and elder breaks permitted along the ghat?', answer: 'Absolutely. You can request tea or photo breaks at scenic roadside points at your convenience.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-lonavala',
    route: 'Pune → Lonavala & Khandala',
    fromCity: 'Pune & PCMC',
    toCity: 'Lonavala / Khandala',
    category: 'Hill Station',
    distanceKm: 65,
    durationHours: '1.5 Hours',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Quick weekend getaway for waterfalls, Bhushi Dam, Tiger Point, wax museums, and fresh chikki.',
    longDescription: 'Lonavala is just a quick 65 km drive from Pune. Perfect for same-day family picnics, romantic drives, or weekend resort stays. Enjoy Karla Caves, Lion’s Point, Tiger Leap, and Bhushi Dam with our reliable day cabs.',
    popularPlaces: ['Tiger Point & Lion Point', 'Bhushi Dam', 'Karla & Bhaja Caves', 'Lonavala Chikki Bazaars', 'Pawna Lake Boating & Camping', 'Wax Museum'],
    recommendedVehicles: ['Sedan (Dzire)', 'SUV (Ertiga)', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹1,600 (One Way) / ₹2,800 (Same Day Round Trip)',
    routeHighlights: ['Old Pune-Mumbai Highway or Expressway', 'Lonavala Ghat views', 'Quick 90 mins transit', 'Pawna lake detour option'],
    faqs: [
      { question: 'Can we book a same-day 8 to 10 hour return trip?', answer: 'Yes, our same-day Lonavala package includes pickup, sightseeing, and evening drop back to Pune.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-shirdi',
    route: 'Pune → Shirdi Sai Baba Darshan',
    fromCity: 'Pune & PCMC',
    toCity: 'Shirdi (Ahmednagar District)',
    category: 'Pilgrimage',
    distanceKm: 185,
    durationHours: '4.0 - 4.5 Hours',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Peaceful, devoted travel for Sai Baba Samadhi Temple darshan and optional Shani Shingnapur visit.',
    longDescription: 'Undertake your holy pilgrimage to the sacred abode of Shri Sai Baba with complete peace of mind. We offer early morning pickups so you can attend Kakad Aarti, Madhyan Aarti, or afternoon Darshan with ease. Combine Shirdi with Shani Shingnapur in a seamless 1 or 2-day tour.',
    popularPlaces: ['Shri Sai Baba Samadhi Mandir', 'Gurusthan & Dwarkamai', 'Chavadi & Lendi Baug', 'Shani Shingnapur (Optional 70km)', 'Sai Teerth Spiritual Theme Park'],
    recommendedVehicles: ['SUV Ertiga (Ideal for family)', 'Innova Crysta', '17-Seater Tempo Traveller'],
    approxStartingFare: 'Starting ₹2,800 (One Way) / ₹5,200 (Same Day / 2-Day Round Trip)',
    routeHighlights: ['Pune-Narayangaon-Sangamner-Shirdi route', 'Comfortable family highway restaurants', 'Darshan assistance & flexible waiting'],
    faqs: [
      { question: 'Can we add Shani Shingnapur to our Shirdi trip?', answer: 'Yes, our popular 1-day or 2-day Shirdi package easily covers both Shirdi and Shani Shingnapur.' },
      { question: 'Will the driver wait while we attend temple Aarti?', answer: 'Yes, our round-trip packages include driver waiting during your darshan rituals.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-ashtavinayak',
    route: 'Pune → Ashtavinayak 8 Ganpati Yatra',
    fromCity: 'Pune & PCMC',
    toCity: '8 Sacred Ganpati Temples (Maharashtra)',
    category: 'Pilgrimage',
    distanceKm: 650,
    durationHours: '2 Days / 3 Days Complete Tour',
    image: 'https://images.unsplash.com/photo-1567591414240-e71de72ff991?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Complete 8 Ganesh temple pilgrimage package in proper scriptural order with experienced pilgrim drivers.',
    longDescription: 'Experience the divine blessings of Lord Ganesha by visiting all eight self-manifested (Swayambhu) temples: Mayureshwar (Morgaon), Siddhivinayak (Siddhatek), Ballaleshwar (Pali), Varadvinayak (Mahad), Chintamani (Theur), Girijatmaj (Lenyadri), Vighneshwar (Ozar), and Mahaganpati (Ranjangaon).',
    popularPlaces: ['Morgaon Mayureshwar', 'Siddhatek Siddhivinayak', 'Pali Ballaleshwar', 'Mahad Varadvinayak', 'Theur Chintamani', 'Lenyadri Girijatmaj', 'Ozar Vighneshwar', 'Ranjangaon Mahaganpati'],
    recommendedVehicles: ['SUV Ertiga', 'Innova Crysta', '17 / 20 Seater Tempo Traveller'],
    approxStartingFare: 'Customized 2-Day / 3-Day Pilgrimage Package',
    routeHighlights: ['Full 8 Ganpati covered', 'Night halt guidance at Pali or Ozar', 'Experienced drivers familiar with temple timings and pooja hours'],
    faqs: [
      { question: 'How many days are needed for full Ashtavinayak Darshan?', answer: 'A standard complete yatra takes 2 Days (1 Night) or a relaxed 3 Days for senior citizens.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-nashik',
    route: 'Pune → Nashik & Trimbakeshwar',
    fromCity: 'Pune & PCMC',
    toCity: 'Nashik / Trimbakeshwar / Sula Vineyards',
    category: 'Heritage & Nature',
    distanceKm: 210,
    durationHours: '4.5 - 5 Hours',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Trimbakeshwar Jyotirlinga, Panchavati temples, Godavari Ghat, and famous vineyard tours.',
    longDescription: 'Nashik combines sacred heritage at Trimbakeshwar Jyotirlinga and Panchavati with lush wine tourism at Sula Vineyards. Our Pune to Nashik cab service provides a relaxing journey along NH60 with reliable drivers.',
    popularPlaces: ['Trimbakeshwar Shiva Temple', 'Panchavati & Sita Gufa', 'Sula Vineyards & Tasting Tour', 'Kalaram Mandir & Godavari Ghat', 'Muktidham'],
    recommendedVehicles: ['Sedan Dzire', 'SUV Ertiga', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹3,200 (One Way) / ₹5,800 (Round Trip)',
    routeHighlights: ['Pune-Nashik Highway (NH60)', 'Chakan-Alephata route', 'Pilgrimage & Leisure combo'],
    faqs: [
      { question: 'Can we visit both Trimbakeshwar and Sula Vineyards in a 2-day trip?', answer: 'Yes! We can tailor a 2-day itinerary balancing morning temple darshan and afternoon vineyard tours.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-goa',
    route: 'Pune → Goa (North & South Goa)',
    fromCity: 'Pune & PCMC',
    toCity: 'Goa (Panaji, Calangute, Baga, Margao)',
    category: 'Beach & Coastal',
    distanceKm: 440,
    durationHours: '8.5 - 9.5 Hours',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Scenic Western Ghats road trip to sun-kissed beaches, Portuguese villas, and coastal nightlife.',
    longDescription: 'Embark on the ultimate coastal road trip from Pune to Goa via Satara, Kolhapur, and scenic Anmod or Chorla Ghats. Travel in the sheer comfort of Innova Crysta or luxury SUV with experienced highway drivers.',
    popularPlaces: ['Calangute & Baga Beach', 'Fort Aguada & Chapora Fort', 'Dudhsagar Waterfalls', 'Old Goa Churches & Basílica', 'Palolem & Colva Beach'],
    recommendedVehicles: ['Innova Crysta (Top recommendation for Goa)', 'Ertiga SUV', 'Tempo Traveller for groups'],
    approxStartingFare: 'Starting ₹6,800 (One Way) / Customized Multi-Day Tour Package',
    routeHighlights: ['Smooth 6-lane NH48 till Kolhapur', 'Scenic Western Ghats descent', 'Flexible restaurant and spice plantation stops'],
    faqs: [
      { question: 'Is Innova Crysta recommended for a Pune to Goa road trip?', answer: 'Yes, Innova Crysta provides unmatched suspension comfort and safety over ghat stretches.' }
    ],
    isPopular: true
  },
  {
    id: 'pune-to-alibaug',
    route: 'Pune → Alibaug & Kashid Beach',
    fromCity: 'Pune & PCMC',
    toCity: 'Alibaug / Kashid / Murud Janjira',
    category: 'Beach & Coastal',
    distanceKm: 140,
    durationHours: '3.5 - 4 Hours',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Idyllic coastal getaway with sandy beaches, water sports, coconut groves, and sea forts.',
    longDescription: 'Head to Alibaug and Kashid for a rejuvenating beach vacation. Explore Kolaba Fort, water sports at Varsoli Beach, pristine white sand at Kashid, and the impregnable Murud Janjira marine fort with our reliable holiday cabs.',
    popularPlaces: ['Alibaug Beach & Kolaba Fort', 'Kashid White Sand Beach', 'Murud Janjira Sea Fort', 'Nagaon Beach Water Sports', 'Kanakeshwar Temple'],
    recommendedVehicles: ['Sedan Dzire', 'SUV Ertiga', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹2,600 (One Way) / ₹4,800 (Round Trip)',
    routeHighlights: ['Expressway till Khopoli/Khalapur', 'Scenic coastal Konkan road', 'Fresh seafood and coconut water stalls'],
    faqs: [
      { question: 'Do you cover Kashid and Murud Janjira from Alibaug?', answer: 'Yes, our 2-day and 3-day beach tour packages cover all major beaches and Janjira Fort.' }
    ]
  },
  {
    id: 'pune-to-kolhapur',
    route: 'Pune → Kolhapur Mahalaxmi Darshan',
    fromCity: 'Pune & PCMC',
    toCity: 'Kolhapur',
    category: 'Pilgrimage',
    distanceKm: 235,
    durationHours: '4.5 Hours',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Visit the divine Shri Ambabai Mahalaxmi Temple, Rankala Lake, and Panhala Fort.',
    longDescription: 'Travel along the smooth NH48 corridor to Kolhapur for the blessings of Goddess Mahalaxmi. Savor authentic Kolhapuri cuisine (Tambda-Pandhra Rassa), visit Rankala Lake, and explore historical Panhala Fort.',
    popularPlaces: ['Shri Mahalaxmi Mandir (Ambabai)', 'Rankala Lake', 'Panhala Fort (20km from city)', 'New Palace Chhatrapati Shahu Museum', 'Kaneri Math'],
    recommendedVehicles: ['Sedan Dzire', 'SUV Ertiga', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹3,400 (One Way) / ₹6,200 (Round Trip)',
    routeHighlights: ['Super smooth NH48 6-lane highway', 'Shirwal, Satara, Karad stops', 'Famous highway food joints'],
    faqs: [
      { question: 'Can we also visit Panhala Fort during our Kolhapur tour?', answer: 'Yes, Panhala is just 20km from the city and easily included in round-trip itineraries.' }
    ]
  },
  {
    id: 'pune-to-ratnagiri',
    route: 'Pune → Ratnagiri & Ganpatipule',
    fromCity: 'Pune & PCMC',
    toCity: 'Ratnagiri / Ganpatipule (Konkan)',
    category: 'Beach & Coastal',
    distanceKm: 320,
    durationHours: '6.5 - 7 Hours',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Seaside Ganpati temple on the beach, Alphonso mango orchards, and picturesque Konkan coastline.',
    longDescription: 'Ganpatipule and Ratnagiri offer the quintessential Konkan charm: the 400-year-old Swayambhu Ganpati temple right by the Arabian Sea waves, pristine clean beaches, Thibaw Palace, and Jaigad Lighthouse.',
    popularPlaces: ['Ganpatipule Beach & Mandir', 'Aare Ware Beach Road', 'Jaigad Fort & Lighthouse', 'Ratnagiri Marine Aquarium & Thibaw Palace', 'Prachin Konkan Museum'],
    recommendedVehicles: ['Innova Crysta', 'Ertiga SUV', 'Tempo Traveller'],
    approxStartingFare: 'Customized 2-3 Day Konkan Tour Package',
    routeHighlights: ['Kumbharli Ghat / Amba Ghat scenic routes', 'Authentic Konkani hospitality & food', 'Coastal drive along Aare-Ware'],
    faqs: [
      { question: 'Is the Aare Ware coastal road included in the Ganpatipule tour?', answer: 'Yes! It is one of the most scenic coastal roads in India and part of our Konkan tour.' }
    ]
  },
  {
    id: 'pune-to-satara',
    route: 'Pune → Satara & Kaas Pathar (Valley of Flowers)',
    fromCity: 'Pune & PCMC',
    toCity: 'Satara / Kaas Plateau / Thoseghar',
    category: 'Heritage & Nature',
    distanceKm: 115,
    durationHours: '2.5 Hours',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'UNESCO World Heritage Kaas Valley of Flowers, Thoseghar Waterfalls, and Ajinkyatara Fort.',
    longDescription: 'Satara is a treasure trove of natural wonders. Visit the world-renowned Kaas Plateau (best in monsoon/autumn when millions of wild blossoms bloom), roaring Thoseghar Waterfalls, and historic Sajjangad Fort.',
    popularPlaces: ['Kaas Pathar (Valley of Flowers)', 'Thoseghar Waterfalls', 'Sajjangad Fort (Swami Ramdas Samadhi)', 'Chalkewadi Windmill Farm', 'Ajinkyatara Fort'],
    recommendedVehicles: ['Sedan Dzire', 'SUV Ertiga', 'Innova Crysta'],
    approxStartingFare: 'Starting ₹2,200 (One Way) / ₹3,800 (Same Day Round Trip)',
    routeHighlights: ['Fast NH48 highway drive', 'Scenic Kaas lake & plateau ghats', 'Windmill farms on hills'],
    faqs: [
      { question: 'When is the best season to visit Kaas Pathar?', answer: 'August to October is the peak flowering season with breathtaking multicolor floral carpets.' }
    ]
  },
  {
    id: 'pune-to-pandharpur',
    route: 'Pune → Pandharpur Vitthal Darshan',
    fromCity: 'Pune & PCMC',
    toCity: 'Pandharpur (Solapur District)',
    category: 'Pilgrimage',
    distanceKm: 215,
    durationHours: '4.5 Hours',
    image: 'https://images.unsplash.com/photo-1567591414240-e71de72ff991?auto=format&fit=crop&w=800&q=80',
    shortDescription: 'Sacred pilgrimage to Shri Vitthal-Rukmini Mandir and holy Chandrabhaga River.',
    longDescription: 'Seek the blessings of Lord Vitthal (Pandurang) and Mata Rukmini at Maharashtra’s most revered devotional shrine in Pandharpur. We provide comfortable, well-cared travel for senior citizen families and devotee groups.',
    popularPlaces: ['Shri Vitthal Rukmini Mandir', 'Chandrabhaga River Ghats', 'Pundalik Temple', 'Gopalpur Temple', 'Kaikeyi Temple'],
    recommendedVehicles: ['SUV Ertiga', 'Innova Crysta', '17 / 20 Seater Tempo Traveller'],
    approxStartingFare: 'Starting ₹3,200 (One Way) / ₹5,600 (Round Trip)',
    routeHighlights: ['Pune-Hadapsar-Saswad-Phaltan-Pandharpur route', 'Elderly-friendly vehicle stops', 'Darshan timing coordination'],
    faqs: [
      { question: 'Do you arrange Tempo Travellers for Pandharpur family yatra?', answer: 'Yes! We have 12, 17, and 20 seater AC Tempo Travellers ideal for large pilgrim groups.' }
    ]
  }
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'ashtavinayak-tour',
    title: 'Ashtavinayak Darshan 8 Ganpati Tour',
    category: 'Religious & Pilgrimage',
    duration: '2 Days / 1 Night or 3 Days',
    image: 'https://images.unsplash.com/photo-1567591414240-e71de72ff991?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Divine circuit tour covering all 8 Swayambhu Ganpati temples across Pune, Raigad, and Ahmednagar districts.',
    placesCovered: ['Theur', 'Morgaon', 'Siddhatek', 'Ranjangaon', 'Ozar', 'Lenyadri', 'Mahad', 'Pali'],
    highlights: ['Traditional scriptural route followed', 'Comfortable AC vehicle throughout', 'Night halt assistance at Pali or Ozar', 'Driver familiar with temple schedules'],
    itinerary: [
      { day: 1, title: 'Day 1: Pune → Morgaon → Siddhatek → Theur → Ranjangaon', activities: ['Early morning 6:00 AM pickup from your home in Pune/PCMC', 'Darshan at Mayureshwar (Morgaon) and Siddhivinayak (Siddhatek)', 'Afternoon Chintamani (Theur) & Mahaganpati (Ranjangaon)', 'Evening transfer to Ozar/Lenyadri for night stay'] },
      { day: 2, title: 'Day 2: Lenyadri → Ozar → Mahad → Pali → Pune Drop', activities: ['Morning Girijatmaj (Lenyadri step climb) and Vighneshwar (Ozar)', 'Afternoon Varadvinayak (Mahad) and Ballaleshwar (Pali)', 'Evening return drive and doorstep drop in Pune'] }
    ],
    inclusions: ['Dedicated AC cab with driver', 'Driver allowance, fuel, tolls & state taxes', 'Doorstep pickup & drop in Pune/PCMC'],
    exclusions: ['Temple pooja & VIP pass charges', 'Hotel stay & meals (we provide recommendations)', 'Personal shopping/expenses'],
    idealFor: 'Families, devotees, senior citizen groups'
  },
  {
    id: 'mahabaleshwar-panchgani-tour',
    title: 'Mahabaleshwar & Panchgani Hill Station Weekend',
    category: 'Maharashtra',
    duration: '2 Days / 1 Night or 3 Days',
    image: 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Lush greenery, scenic viewpoints, strawberry farm visits, Venna Lake boating, and Pratapgad Fort exploration.',
    placesCovered: ['Panchgani Table Land', 'Mapro Garden', 'Venna Lake', 'Arthur Seat', 'Old Mahabaleshwar', 'Pratapgad Fort'],
    highlights: ['Comprehensive sightseeing of all viewpoints', 'Flexible time for boating and shopping', 'Comfortable hill driving by expert chauffeurs'],
    itinerary: [
      { day: 1, title: 'Day 1: Pune → Wai Ghat → Panchgani → Mahabaleshwar', activities: ['Pickup from Pune/PCMC, scenic Pasarni Ghat drive', 'Visit Table Land, Sydney Point & Parsi Point in Panchgani', 'Stop at Mapro Garden for strawberry treats & lunch', 'Evening Venna Lake boating & local market shopping, hotel check-in'] },
      { day: 2, title: 'Day 2: Sightseeing Points → Pratapgad Fort → Pune Return', activities: ['Visit Arthur’s Seat, Kate’s Point & Old Mahabaleshwar Mandir', 'Excursion to historic Pratapgad Fort (Bhavani Mata Temple & Afzal Khan Tomb)', 'Evening return journey back to Pune'] }
    ],
    inclusions: ['Exclusive AC Vehicle (Dzire/Ertiga/Innova)', 'Fuel, toll taxes, parking fees, driver allowance', 'Local sightseeing coverage'],
    exclusions: ['Hotel room stay', 'Entry tickets, boating fees & meals'],
    idealFor: 'Couples, families with children, weekend relaxers'
  },
  {
    id: 'shirdi-shani-tour',
    title: 'Shirdi Sai Baba & Shani Shingnapur Darshan',
    category: 'Religious & Pilgrimage',
    duration: 'Same Day or 2 Days / 1 Night',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Spiritual bliss at Shirdi Sai Samadhi Temple, Dwarkamai, Chavadi, and the swayambhu Shani Dev at Shingnapur.',
    placesCovered: ['Shirdi Sai Baba Samadhi Mandir', 'Gurusthan & Dwarkamai', 'Lendi Baug', 'Shani Shingnapur Mandir'],
    highlights: ['Early morning pickup for Aarti participation', 'Adequate waiting time during long darshan queues', 'Clean and peaceful AC travel'],
    itinerary: [
      { day: 1, title: 'Full Circuit Itinerary', activities: ['Early morning 5:00 AM pickup from home in Pune', 'Drive via Sangamner with breakfast stop', 'Reach Shirdi by 10:00 AM, assistance with luggage & darshan line', 'Afternoon visit to Dwarkamai, Chavadi and Gurusthan', 'Drive to Shani Shingnapur (70km) for evening oil abhishek', 'Return drive back to Pune with night drop'] }
    ],
    inclusions: ['AC Cab & dedicated driver for full duration', 'Tolls, parking and driver charges included'],
    exclusions: ['Special darshan pass', 'Food and personal prasad'],
    idealFor: 'Devotees, joint families, elder pilgrims'
  },
  {
    id: 'konkan-alibaug-kashid',
    title: 'Alibaug & Kashid Coastal Beach Tour',
    category: 'Weekend Getaway',
    duration: '2 Days / 1 Night',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Pristine beaches, water sports at Varsoli & Nagaon, Kashid white sands, and Murud Janjira sea fort.',
    placesCovered: ['Alibaug Beach', 'Kolaba Sea Fort', 'Varsoli Water Sports', 'Kashid Beach', 'Murud Janjira Marine Fort'],
    highlights: ['Scenic coastal drive along coconut palms', 'Time for beach adventure sports', 'Visit to majestic sea-locked fort'],
    itinerary: [
      { day: 1, title: 'Day 1: Pune → Alibaug → Kolaba Fort → Nagaon Beach', activities: ['Morning departure via Mumbai-Pune Expressway & Khopoli', 'Reach Alibaug, walk to Kolaba Fort during low tide', 'Afternoon beach water sports at Nagaon or Varsoli Beach', 'Sunset views and beachside seafood dinner'] },
      { day: 2, title: 'Day 2: Kashid White Sands → Murud Janjira Fort → Pune', activities: ['Morning visit to Kashid Beach for relaxing beach walks', 'Proceed to Murud, take sailboat to invincible Janjira Fort', 'Afternoon departure and evening drop back to Pune'] }
    ],
    inclusions: ['Round-trip AC Cab with driver', 'All toll taxes and parking fees'],
    exclusions: ['Sailboat tickets to Janjira fort', 'Water sports charges & meals'],
    idealFor: 'Friends groups, couples, beach lovers'
  },
  {
    id: 'trimbakeshwar-sula-tour',
    title: 'Nashik, Trimbakeshwar Jyotirlinga & Sula Tour',
    category: 'Maharashtra',
    duration: '2 Days / 1 Night',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Sacred Jyotirlinga darshan at Trimbakeshwar combined with Godavari ghats and wine tasting at Sula Vineyards.',
    placesCovered: ['Trimbakeshwar Shiva Mandir', 'Panchavati & Sita Gufa', 'Kalaram Mandir', 'Sula Vineyards & Tasting Room'],
    highlights: ['Spiritual temple blessing & luxury winery experience', 'Smooth drive on Pune-Nashik highway', 'Flexible timing for rituals'],
    itinerary: [
      { day: 1, title: 'Day 1: Pune → Trimbakeshwar → Nashik City', activities: ['Pickup from Pune and drive to Trimbakeshwar via Sangamner', 'Perform holy Abhishek and Darshan at Trimbakeshwar Jyotirlinga', 'Afternoon visit to Panchavati, Sita Gufa and Godavari Ramkund', 'Hotel check-in and leisure evening in Nashik'] },
      { day: 2, title: 'Day 2: Sula Vineyards Tour → Pune Return', activities: ['Morning visit to Sula Vineyards for winery tour & grape estate walk', 'Lunch with scenic vineyard views', 'Return drive back to Pune by evening'] }
    ],
    inclusions: ['Complete transport with toll/tax/driver charges'],
    exclusions: ['Winery entrance/tasting fee', 'Hotel stay & pooja dakshina'],
    idealFor: 'Families, culture enthusiasts, leisure groups'
  },
  {
    id: 'customized-tour-planner',
    title: 'Customized Maharashtra & Pan-India Tour',
    category: 'Customized',
    duration: 'Flexible (1 to 10+ Days)',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    shortSummary: 'Tailor-made itineraries crafted around your specific dates, group size, and preferred sightseeing destinations.',
    placesCovered: ['Goa', 'Konkan', 'Mahabaleshwar', 'Ajanta Ellora', 'Kolhapur', 'Statue of Unity', 'Custom Routes'],
    highlights: ['100% customized schedule & pace', 'Choice of Sedan, Ertiga, Innova Crysta or Tempo Traveller', 'Transparent per-day or package quote with no hidden extras'],
    itinerary: [
      { day: 1, title: 'Customized Planning', activities: ['Tell us your starting point and dream destinations', 'Our travel coordinator prepares the best route with travel times', 'Enjoy hassle-free vehicle with a seasoned chauffeur'] }
    ],
    inclusions: ['Dedicated cab & chauffeur', 'All tolls, state taxes, parking, driver allowance'],
    exclusions: ['Custom to your package requirements'],
    idealFor: 'Weddings, corporate offsites, multi-generational family vacations'
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'comfortable-journeys',
    iconName: 'ShieldCheck',
    title: 'Comfortable & Clean Journeys',
    description: 'Travel in thoroughly cleaned, air-conditioned, and well-maintained sedans, SUVs, and luxury Tempo Travellers with plush seating.'
  },
  {
    id: 'professional-drivers',
    iconName: 'UserCheck',
    title: 'Experienced Highway Drivers',
    description: 'Our chauffeurs are courteous, punctual, and highly skilled in navigating Maharashtra highways, ghat roads, and city traffic safely.'
  },
  {
    id: 'transparent-communication',
    iconName: 'Receipt',
    title: 'Transparent Pricing',
    description: 'Zero hidden surprises or unexpected extra charges. Clear breakdown of per-km rates, toll inclusions, and driver allowances upfront.'
  },
  {
    id: 'flexible-travel',
    iconName: 'Route',
    title: 'Flexible Travel Options',
    description: 'One-way drops, round-trip vacations, airport shuttles, local hourly rentals, and multi-day packages tailored to your schedule.'
  },
  {
    id: 'easy-booking',
    iconName: 'Smartphone',
    title: 'Easy & Fast Booking',
    description: 'Confirm your cab in minutes via instant WhatsApp chat, direct phone call, or simple online quote request.'
  },
  {
    id: 'customer-support',
    iconName: 'Headphones',
    title: '24/7 Dedicated Assistance',
    description: 'Prompt support from our travel desk before, during, and after your trip to ensure completely worry-free journey.'
  }
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Tell Us Your Travel Plan',
    description: 'Select your pickup location in Pune/PCMC, destination, travel dates, and number of passengers via our form or WhatsApp.'
  },
  {
    step: '02',
    title: 'Choose Your Vehicle',
    description: 'Pick the right ride for your group — budget sedan (Dzire), family SUV (Ertiga), premium Innova Crysta, or group Tempo Traveller.'
  },
  {
    step: '03',
    title: 'Get Your Quotation',
    description: 'Receive an instant transparent quotation with clear inclusions, driver details, and flexible payment options.'
  },
  {
    step: '04',
    title: 'Start Your Journey',
    description: 'Your sanitized cab arrives on time at your doorstep with a polite chauffeur. Sit back, relax, and enjoy your trip.'
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Suresh Patil',
    location: 'Pimple Saudagar, Pune',
    trip: 'Pune to Mahabaleshwar (2 Days)',
    vehicle: 'Toyota Innova Crysta',
    rating: 5,
    date: 'February 2026',
    comment: 'Booked an Innova Crysta for a family trip to Mahabaleshwar and Panchgani. The car was spotless and the driver drove very safely through the Pasarni ghat. Highly recommend Mauli Tours & Travels for family travel!'
  },
  {
    id: 'rev-2',
    name: 'Pooja Kulkarni',
    location: 'Hinjewadi Phase 2, Pune',
    trip: 'Pune to Mumbai Airport (T2 Drop)',
    vehicle: 'Maruti Suzuki Dzire',
    rating: 5,
    date: 'January 2026',
    comment: 'Had an early morning 4 AM pickup from Hinjewadi for an international flight. The driver reached 15 minutes before time, was very polite and drove smoothly on the Expressway. Seamless experience!'
  },
  {
    id: 'rev-3',
    name: 'Mahesh Deshmukh',
    location: 'Nigdi, PCMC',
    trip: 'Ashtavinayak 8 Ganpati Tour (3 Days)',
    vehicle: '17-Seater Tempo Traveller',
    rating: 5,
    date: 'December 2025',
    comment: 'We hired a 17-seater Tempo Traveller for our extended family Ashtavinayak yatra. Clean pushback seats, great AC, and the driver knew the best temple visiting hours to avoid heavy rush. Everyone was very pleased.'
  },
  {
    id: 'rev-4',
    name: 'Amitabh Sharma',
    location: 'Wakad, Pune',
    trip: 'Pune to Shirdi & Shani Shingnapur',
    vehicle: 'Maruti Ertiga SUV',
    rating: 5,
    date: 'February 2026',
    comment: 'Clear and transparent pricing with no hidden charges. The driver was very patient during our Shirdi darshan queues. Mauli Tours is our go-to cab rental for all outstation trips now.'
  },
  {
    id: 'rev-5',
    name: 'Vikram Joshi',
    location: 'Chinchwad, Pune',
    trip: 'Pune to Goa Road Trip (4 Days)',
    vehicle: 'Toyota Innova Crysta',
    rating: 5,
    date: 'January 2026',
    comment: 'Fantastic road trip to Goa with Mauli Travels. Clean vehicle, comfortable seating for 6 of us, and courteous driver who suggested great food stops along Kolhapur. 10/10 service!'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Cab Booking',
    question: 'How can I book a cab with Mauli Tours & Travels?',
    answer: 'Booking is quick and effortless! You can submit the booking form on this website, send us a direct message on WhatsApp with your travel details, or call our 24/7 helpline at +91 98224 85555. We confirm your booking promptly with complete vehicle and driver details.'
  },
  {
    id: 'faq-2',
    category: 'Cab Booking',
    question: 'Can I book through WhatsApp?',
    answer: 'Yes! WhatsApp is one of our fastest channels. Simply click any "Book via WhatsApp" button on this website to send a pre-filled travel enquiry. Our travel coordinator will instantly reply with rates and vehicle options.'
  },
  {
    id: 'faq-3',
    category: 'Outstation & Airport',
    question: 'Do you provide one-way trips from Pune?',
    answer: 'Yes, we provide dedicated one-way cab drops from Pune/PCMC to Mumbai, Mumbai Airport, Nashik, Shirdi, Kolhapur, Satara, and other Maharashtra cities. You only pay for the one-way journey without any return fare burden.'
  },
  {
    id: 'faq-4',
    category: 'Outstation & Airport',
    question: 'Do you provide round trips and multi-day vacations?',
    answer: 'Yes, our round-trip services include a dedicated vehicle and driver that stay with your group for your entire vacation, including local sightseeing, temple visits, and multiple destination stops.'
  },
  {
    id: 'faq-5',
    category: 'Outstation & Airport',
    question: 'How reliable are your Mumbai Airport transfers?',
    answer: 'Extremely reliable. We monitor traffic conditions on the Mumbai-Pune Expressway and schedule pickups to ensure you reach Terminal 1 or Terminal 2 well ahead of your reporting time. Late night and early morning pickups are guaranteed.'
  },
  {
    id: 'faq-6',
    category: 'Vehicles & Tempo Traveller',
    question: 'Which vehicles are available in your fleet?',
    answer: 'We offer clean, well-maintained Sedan cars (Maruti Dzire, Toyota Etios), 6-7 seater Family SUVs (Maruti Ertiga, Toyota Rumion), Premium SUVs (Toyota Innova Crysta / Hycross), and Luxury 12, 17, 20 & 26 Seater Tempo Travellers.'
  },
  {
    id: 'faq-7',
    category: 'Vehicles & Tempo Traveller',
    question: 'Can I book a Tempo Traveller for group or wedding travel?',
    answer: 'Yes! We provide 12, 17, 20, and 26-seater luxury Tempo Travellers equipped with push-back seats, high-roof comfort, powerful AC, sound systems, and dedicated luggage space for Ashtavinayak yatras, wedding guests, corporate offsites, and group road trips.'
  },
  {
    id: 'faq-8',
    category: 'General',
    question: 'Can I hire a vehicle for multiple days or custom tour itineraries?',
    answer: 'Absolutely. We specialize in customized multi-day Maharashtra tour packages (Hill stations, Konkan coast, Jyotirlinga pilgrimage, Goa, etc.) where you set the pace and itinerary.'
  },
  {
    id: 'faq-9',
    category: 'Pricing & Payment',
    question: 'How is the quotation calculated and are there any hidden fees?',
    answer: 'Our pricing is 100% transparent. Quotes clearly specify base fare, per-km rate, estimated toll taxes, state border permits (if applicable), and driver night allowances so there are never any unexpected surprises.'
  },
  {
    id: 'faq-10',
    category: 'General',
    question: 'Which areas in Pune and PCMC do you provide doorstep pickup from?',
    answer: 'We provide doorstep pickup across all areas of Pune & PCMC including Pimpri, Chinchwad, Nigdi, Akurdi, Hinjewadi (Phase 1, 2, 3), Wakad, Pimple Saudagar, Ravet, Baner, Balewadi, Aundh, Kothrud, Viman Nagar, Kharadi, Hadapsar, Magarpatta, Bhosari, Chakan, Talawade, Pune Station, and Lohegaon.'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    category: 'Vehicles',
    title: 'Toyota Innova Crysta Luxury Fleet',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Premium long-distance comfort'
  },
  {
    id: 'g-2',
    category: 'Tours',
    title: 'Mahabaleshwar Strawberry Gardens & Hills',
    image: 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Refreshing weekend getaways'
  },
  {
    id: 'g-3',
    category: 'Road Trips',
    title: 'Mumbai - Pune Expressway Scenic Drive',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Smooth and timely highway transit'
  },
  {
    id: 'g-4',
    category: 'Vehicles',
    title: 'Maruti Ertiga Family SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Ideal for 5-6 passenger family outings'
  },
  {
    id: 'g-5',
    category: 'Destinations',
    title: 'Konkan Beach Road & Coastal Charms',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Alibaug, Kashid & Ganpatipule tours'
  },
  {
    id: 'g-6',
    category: 'Tours',
    title: 'Spiritual Ashtavinayak & Shirdi Journeys',
    image: 'https://images.unsplash.com/photo-1567591414240-e71de72ff991?auto=format&fit=crop&w=800&q=80',
    subtitle: 'Peaceful pilgrim travel for families'
  }
];

export const SERVICE_AREAS_PUNE = [
  'Pimpri-Chinchwad (PCMC)',
  'Hinjewadi IT Park (Phase 1, 2, 3)',
  'Wakad & Pimple Saudagar',
  'Ravet & Kiwale',
  'Nigdi, Akurdi & Pradhikaran',
  'Baner & Balewadi',
  'Aundh & Pashan',
  'Bhosari MIDC & Moshi',
  'Chakan & Talegaon Industrial Hubs',
  'Talawade IT Park',
  'Kothrud, Karve Nagar & Bavdhan',
  'Viman Nagar & Kharadi',
  'Hadapsar & Magarpatta City',
  'Shivajinagar & Pune Railway Station',
  'Pune International Airport (Lohegaon)',
  'Kalyani Nagar & Koregaon Park'
];
