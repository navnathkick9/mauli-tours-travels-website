import React, { useState } from 'react';
import { 
  Car, 
  MapPin, 
  Calendar, 
  Users, 
  User, 
  Phone, 
  FileText, 
  MessageCircle, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { TravelType, BookingFormData } from '../types';
import { VEHICLE_FLEET } from '../data/travelData';
import { generateBookingWhatsAppMessage } from '../utils/whatsapp';

interface QuickBookingWidgetProps {
  onShowQuoteSummary: (data: BookingFormData) => void;
}

export const QuickBookingWidget: React.FC<QuickBookingWidgetProps> = ({ onShowQuoteSummary }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    travelType: 'One Way',
    pickupLocation: '',
    destination: '',
    travelDate: new Date().toISOString().split('T')[0],
    returnDate: '',
    passengers: 4,
    vehiclePreference: 'Sedan (Swift Dzire / Etios)',
    additionalRequirements: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const travelTypes: TravelType[] = [
    'One Way',
    'Round Trip',
    'Airport Transfer',
    'Local Rental',
    'Outstation Trip',
    'Tour Package',
    'Corporate Travel',
    'Tempo Traveller'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleTravelTypeChange = (type: TravelType) => {
    setFormData(prev => {
      let defaultVehicle = prev.vehiclePreference;
      if (type === 'Tempo Traveller') {
        defaultVehicle = 'Tempo Traveller (12 / 17 / 20 / 26 Seater)';
      }
      return {
        ...prev,
        travelType: type,
        vehiclePreference: defaultVehicle
      };
    });
  };

  const handleGetQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Please provide your name and mobile number for the quote.');
      return;
    }
    if (!formData.pickupLocation.trim() || !formData.destination.trim()) {
      setErrorMessage('Please specify pickup and destination locations.');
      return;
    }

    setErrorMessage('');
    onShowQuoteSummary(formData);
  };

  const handleWhatsAppBooking = () => {
    if (!formData.pickupLocation.trim() || !formData.destination.trim()) {
      setErrorMessage('Please enter your pickup location and destination to generate pre-filled WhatsApp message.');
      return;
    }
    const message = generateBookingWhatsAppMessage(formData);
    const url = `https://wa.me/919822485555?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const popularPickupSuggestions = [
    'Pimpri-Chinchwad (PCMC)',
    'Hinjewadi Phase 1/2/3',
    'Wakad',
    'Pimple Saudagar',
    'Baner / Balewadi',
    'Pune Airport (Lohegaon)',
    'Pune Railway Station',
    'Kothrud',
    'Viman Nagar'
  ];

  const popularDestinationSuggestions = [
    'Mumbai Airport (T1 / T2)',
    'Mumbai City (Dadar/Andheri/BKC)',
    'Mahabaleshwar & Panchgani',
    'Lonavala & Khandala',
    'Shirdi Sai Temple',
    'Ashtavinayak Ganpati Tour',
    'Nashik / Trimbakeshwar',
    'Goa',
    'Alibaug Beach',
    'Kolhapur'
  ];

  return (
    <section id="booking-widget-section" className="relative -mt-8 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-200/80 overflow-hidden">
        
        {/* Widget Header & Type Navigation Tabs */}
        <div className="bg-slate-900 text-white p-4 sm:p-6 pb-2 sm:pb-3 border-b border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Cab & Tour Estimation</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
                Plan Your Journey
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Clear rates • No hidden charges • 24/7 Pune & PCMC Pickup
            </p>
          </div>

          {/* Travel Type Tabs (Scrollable on mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {travelTypes.map((type) => {
              const isActive = formData.travelType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleTravelTypeChange(type)}
                  id={`booking-tab-${type.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 scale-102'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Booking Form Body */}
        <form onSubmit={handleGetQuote} className="p-4 sm:p-6 lg:p-8 bg-slate-50/50 space-y-6">
          
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="booking-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Your Name <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  id="booking-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Patil"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label htmlFor="booking-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Mobile Number <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  id="booking-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 98224 85555"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Pickup Location */}
            <div className="space-y-1.5">
              <label htmlFor="booking-pickup" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Pickup Location <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-amber-500 absolute left-3 top-3" />
                <input
                  type="text"
                  id="booking-pickup"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleInputChange}
                  placeholder="e.g. Wakad / Hinjewadi / Pimpri"
                  list="pickup-suggestions"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
                <datalist id="pickup-suggestions">
                  {popularPickupSuggestions.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Destination */}
            <div className="space-y-1.5">
              <label htmlFor="booking-destination" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Destination <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-orange-500 absolute left-3 top-3" />
                <input
                  type="text"
                  id="booking-destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleInputChange}
                  placeholder="e.g. Mumbai Airport / Mahabaleshwar"
                  list="destination-suggestions"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
                <datalist id="destination-suggestions">
                  {popularDestinationSuggestions.map((dest) => (
                    <option key={dest} value={dest} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Travel Date */}
            <div className="space-y-1.5">
              <label htmlFor="booking-date" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Travel Date <span className="text-amber-600">*</span>
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="date"
                  id="booking-date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Return Date (Shows for Round Trip & Multi-day tours) */}
            {(formData.travelType === 'Round Trip' || formData.travelType === 'Tour Package' || formData.travelType === 'Tempo Traveller') && (
              <div className="space-y-1.5">
                <label htmlFor="booking-return-date" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Return Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="date"
                    id="booking-return-date"
                    name="returnDate"
                    value={formData.returnDate || ''}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  />
                </div>
              </div>
            )}

            {/* Passengers */}
            <div className="space-y-1.5">
              <label htmlFor="booking-passengers" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Passengers
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  id="booking-passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition cursor-pointer"
                >
                  <option value={1}>1-3 Passengers (Sedan)</option>
                  <option value={4}>4 Passengers (Sedan / SUV)</option>
                  <option value={6}>5-6 Passengers (Ertiga / SUV)</option>
                  <option value={7}>7 Passengers (Innova Crysta)</option>
                  <option value={12}>8-12 Passengers (12 Seater Tempo)</option>
                  <option value={17}>13-17 Passengers (17 Seater Tempo)</option>
                  <option value={20}>18-20 Passengers (20 Seater Tempo)</option>
                  <option value={26}>21-26 Passengers (26 Seater Tempo)</option>
                </select>
              </div>
            </div>

            {/* Vehicle Preference */}
            <div className="space-y-1.5">
              <label htmlFor="booking-vehicle" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Vehicle Preference
              </label>
              <div className="relative">
                <Car className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  id="booking-vehicle"
                  name="vehiclePreference"
                  value={formData.vehiclePreference}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition cursor-pointer"
                >
                  <option value="Sedan (Swift Dzire / Etios)">Sedan (Swift Dzire / Etios - 4 Seater)</option>
                  <option value="SUV (Maruti Ertiga / Rumion)">SUV (Maruti Ertiga / Rumion - 6 Seater)</option>
                  <option value="Premium SUV (Toyota Innova Crysta)">Premium SUV (Toyota Innova Crysta - 7 Seater)</option>
                  <option value="Tempo Traveller (12 / 17 / 20 / 26 Seater)">Tempo Traveller (12 / 17 / 20 / 26 Seater)</option>
                </select>
              </div>
            </div>

            {/* Additional Requirement (Spans 2 columns on larger screens) */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="booking-requirements" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Special Requirement (Optional)
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  id="booking-requirements"
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleInputChange}
                  placeholder="e.g. Flight timing, elderly passengers, child seat, carrier luggage"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                />
              </div>
            </div>

          </div>

          {/* Action Buttons: GET QUOTE & BOOK VIA WHATSAPP */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center sm:text-left">
              🔒 Your contact information is kept private. We only use it to send your travel itinerary.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
              
              {/* WhatsApp Quick Trigger */}
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                id="booking-whatsapp-trigger"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md shadow-emerald-700/20 transition-all hover:scale-102 active:scale-98 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>BOOK VIA WHATSAPP</span>
              </button>

              {/* Primary Form CTA: GET QUOTE */}
              <button
                type="submit"
                id="booking-get-quote-submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm shadow-md shadow-orange-500/25 transition-all hover:scale-102 active:scale-98 cursor-pointer"
              >
                <span>GET QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

        </form>

      </div>
    </section>
  );
};
