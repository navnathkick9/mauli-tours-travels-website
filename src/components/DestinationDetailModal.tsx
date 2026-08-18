import React from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  Car, 
  Compass, 
  CheckCircle2, 
  HelpCircle, 
  Phone, 
  MessageCircle, 
  ArrowRight,
  ShieldCheck,
  Navigation
} from 'lucide-react';
import { Destination } from '../types';
import { COMPANY_CONTACT, generateRouteWhatsAppMessage } from '../utils/whatsapp';

interface DestinationDetailModalProps {
  destination: Destination | null;
  onClose: () => void;
  onBookRoute: (route: string) => void;
}

export const DestinationDetailModal: React.FC<DestinationDetailModalProps> = ({
  destination,
  onClose,
  onBookRoute
}) => {
  if (!destination) return null;

  const whatsappRouteUrl = `https://wa.me/${COMPANY_CONTACT.whatsappRaw}?text=${encodeURIComponent(
    generateRouteWhatsAppMessage(destination.route)
  )}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-left relative">
        
        {/* Close Button Floating */}
        <button
          onClick={onClose}
          id="destination-modal-close-btn"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-sm border border-slate-700 transition"
          aria-label="Close destination details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto flex-1">
          
          {/* Hero Banner with Route Image */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={destination.image}
              alt={destination.route}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            
            {/* Category & Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wide">
                {destination.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/80 text-white text-xs font-semibold backdrop-blur-sm border border-slate-700">
                Doorstep Pickup from Pune & PCMC
              </span>
            </div>

            {/* Title & Key Stats */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                {destination.route} Cab Service
              </h2>
              
              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm text-slate-200">
                <span className="flex items-center gap-1.5 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700">
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Distance: ~{destination.distanceKm} km</span>
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>Travel Time: {destination.durationHours}</span>
                </span>
                {destination.approxStartingFare && (
                  <span className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-lg border border-amber-500/30 font-bold">
                    {destination.approxStartingFare}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Modal Content Sections */}
          <div className="p-4 sm:p-6 lg:p-8 space-y-8">
            
            {/* 1. Overview */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-amber-500" />
                <span>Trip Overview & Experience</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {destination.longDescription}
              </p>
            </div>

            {/* 2. Popular Places & Sightseeing */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span>Top Places Covered & Sightseeing Spots</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {destination.popularPlaces.map((place, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">{place}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Recommended Vehicles & Options */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Car className="w-5 h-5 text-sky-500" />
                <span>Recommended Fleet Options</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Economical Choice</span>
                  <p className="text-sm font-bold text-slate-900 mt-1">Sedan (Dzire / Etios)</p>
                  <p className="text-xs text-slate-600 mt-1">Ideal for 1-4 passengers with 2 bags</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200">
                  <span className="text-xs font-bold text-amber-700 uppercase">Family Favorite</span>
                  <p className="text-sm font-bold text-slate-900 mt-1">SUV (Maruti Ertiga)</p>
                  <p className="text-xs text-slate-600 mt-1">Spacious 6-seater with rear AC</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Executive Comfort</span>
                  <p className="text-sm font-bold text-slate-900 mt-1">Toyota Innova Crysta</p>
                  <p className="text-xs text-slate-600 mt-1">Supreme suspension for ghats & highways</p>
                </div>
              </div>
            </div>

            {/* 4. Pickup Locations in Pune & PCMC */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
              <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Doorstep Pickup Across Entire Pune & PCMC Region</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                We provide pickup from Hinjewadi, Wakad, Pimple Saudagar, Pimpri, Chinchwad, Ravet, Nigdi, Baner, Kothrud, Viman Nagar, Kharadi, Hadapsar, Bhosari, Chakan, Pune Station & Airport.
              </p>
            </div>

            {/* 5. FAQs for this Route */}
            {destination.faqs && destination.faqs.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-500" />
                  <span>Frequently Asked Questions for this Route</span>
                </h3>
                <div className="space-y-2.5">
                  {destination.faqs.map((faq, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-left">
                      <p className="text-xs sm:text-sm font-bold text-slate-900">Q: {faq.question}</p>
                      <p className="text-xs sm:text-sm text-slate-600">A: {faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Modal Bottom Fixed Action Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`tel:${COMPANY_CONTACT.phoneRaw}`}
              id="modal-destination-call-btn"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm border border-slate-300 shadow-sm"
            >
              <Phone className="w-4 h-4 text-amber-600" />
              <span>Call Hotline</span>
            </a>
            <a
              href={whatsappRouteUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="modal-destination-whatsapp-btn"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>WhatsApp Quote</span>
            </a>
          </div>

          <button
            onClick={() => {
              onClose();
              onBookRoute(destination.route);
            }}
            id="modal-destination-book-btn"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm shadow-md shadow-orange-500/20 cursor-pointer"
          >
            <span>GET QUOTE FOR THIS ROUTE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
