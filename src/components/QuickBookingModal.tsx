import React, { useState, useEffect } from 'react';
import { 
  X, 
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
  PhoneCall
} from 'lucide-react';
import { TravelType, BookingFormData } from '../types';
import { COMPANY_CONTACT, generateBookingWhatsAppMessage } from '../utils/whatsapp';

interface QuickBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    travelType?: string;
    vehiclePreference?: string;
    destination?: string;
  };
  onSubmitQuote: (data: BookingFormData) => void;
}

export const QuickBookingModal: React.FC<QuickBookingModalProps> = ({
  isOpen,
  onClose,
  initialData,
  onSubmitQuote
}) => {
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

  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        travelType: (initialData.travelType as TravelType) || prev.travelType,
        vehiclePreference: initialData.vehiclePreference || prev.vehiclePreference,
        destination: initialData.destination || prev.destination
      }));
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }
    if (!formData.pickupLocation.trim() || !formData.destination.trim()) {
      setErrorMsg('Please enter your pickup location and destination.');
      return;
    }
    onClose();
    onSubmitQuote(formData);
  };

  const handleWhatsAppInstant = () => {
    const message = generateBookingWhatsAppMessage(formData);
    const url = `https://wa.me/${COMPANY_CONTACT.whatsappRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden text-left relative">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider mb-0.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Travel Booking</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
              Book Your Journey
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Scrollable */}
        <form onSubmit={handleFormSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Your Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Patil"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Phone Number *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 98224 85555"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Travel Type */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Travel Type</label>
              <select
                name="travelType"
                value={formData.travelType}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="One Way">One Way Cab</option>
                <option value="Round Trip">Round Trip Cab</option>
                <option value="Airport Transfer">Airport Transfer (PNQ / BOM)</option>
                <option value="Outstation Trip">Outstation Trip</option>
                <option value="Local Rental">Local Rental (8hr/80km)</option>
                <option value="Tour Package">Tour Package</option>
                <option value="Tempo Traveller">Tempo Traveller (Group)</option>
                <option value="Corporate Travel">Corporate Travel</option>
              </select>
            </div>

            {/* Vehicle Preference */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Vehicle Preference</label>
              <div className="relative">
                <Car className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  name="vehiclePreference"
                  value={formData.vehiclePreference}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value="Sedan (Swift Dzire / Etios)">Sedan (Dzire / Etios - 4 Seats)</option>
                  <option value="SUV (Maruti Ertiga / Rumion)">SUV (Ertiga / Rumion - 6 Seats)</option>
                  <option value="Premium SUV (Toyota Innova Crysta)">Premium SUV (Innova Crysta - 7 Seats)</option>
                  <option value="Tempo Traveller (12 / 17 / 20 / 26 Seater)">Tempo Traveller (12-26 Seats)</option>
                </select>
              </div>
            </div>

            {/* Pickup */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Pickup Location *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-amber-500 absolute left-3 top-3" />
                <input
                  type="text"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  placeholder="e.g. Wakad / Hinjewadi / Pimpri"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Destination */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Destination *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-orange-500 absolute left-3 top-3" />
                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai Airport / Mahabaleshwar"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Travel Date */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Travel Date *</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
            </div>

            {/* Return Date (if applicable) */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase">Return Date (Optional)</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate || ''}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            {/* Passengers */}
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase">Special Note / Flight Timing</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  placeholder="e.g. 5:00 AM pickup, carrier luggage, elderly passengers..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handleWhatsAppInstant}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book via WhatsApp</span>
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-md transition"
            >
              <span>GET QUOTATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
