export type TravelType = 
  | 'One Way'
  | 'Round Trip'
  | 'Airport Transfer'
  | 'Local Rental'
  | 'Outstation Trip'
  | 'Tour Package'
  | 'Corporate Travel'
  | 'Tempo Traveller';

export interface Vehicle {
  id: string;
  category: string;
  name: string;
  models: string;
  image: string;
  passengers: number;
  luggage: number;
  ac: boolean;
  idealFor: string;
  fuelType: string;
  features: string[];
  startingRate?: string;
  isPopular?: boolean;
}

export interface TravelService {
  id: string;
  title: string;
  slug: string;
  iconName: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  popularFor: string;
  bookingTip: string;
}

export interface Destination {
  id: string;
  route: string;
  fromCity: string;
  toCity: string;
  category: 'Hill Station' | 'Pilgrimage' | 'Beach & Coastal' | 'Metro & Airport' | 'Heritage & Nature';
  distanceKm: number;
  durationHours: string;
  image: string;
  shortDescription: string;
  longDescription: string;
  popularPlaces: string[];
  recommendedVehicles: string[];
  approxStartingFare?: string;
  routeHighlights: string[];
  faqs: { question: string; answer: string }[];
  isPopular?: boolean;
}

export interface TourPackage {
  id: string;
  title: string;
  category: 'Maharashtra' | 'Religious & Pilgrimage' | 'Family & Leisure' | 'Weekend Getaway' | 'Customized';
  duration: string;
  image: string;
  shortSummary: string;
  placesCovered: string[];
  highlights: string[];
  itinerary: { day: number; title: string; activities: string[] }[];
  inclusions: string[];
  exclusions: string[];
  idealFor: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  trip: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Cab Booking' | 'Outstation & Airport' | 'Vehicles & Tempo Traveller' | 'Pricing & Payment';
  question: string;
  answer: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  travelType: TravelType;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  returnDate?: string;
  passengers: number;
  vehiclePreference: string;
  additionalRequirements?: string;
}
