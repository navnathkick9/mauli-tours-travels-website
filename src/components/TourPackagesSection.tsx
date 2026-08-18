import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Users, 
  MessageCircle,
  Compass,
  Clock
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/travelData';
import { TourPackage } from '../types';
import { generateTourWhatsAppMessage } from '../utils/whatsapp';

interface TourPackagesSectionProps {
  onSelectTourForBooking: (tourTitle: string) => void;
  onOpenCustomPlanner: () => void;
}

export const TourPackagesSection: React.FC<TourPackagesSectionProps> = ({
  onSelectTourForBooking,
  onOpenCustomPlanner
}) => {
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Religious & Pilgrimage',
    'Maharashtra',
    'Weekend Getaway',
    'Customized'
  ];

  const filteredTours = activeCategory === 'All'
    ? TOUR_PACKAGES
    : TOUR_PACKAGES.filter(t => t.category === activeCategory);

  return (
    <section id="tours" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Maharashtra Holidays</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            EXPLORE OUR TOURS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Handcrafted tour packages designed for families, pilgrimage yatras, and weekend rejuvenation with dedicated sanitized cabs and courteous chauffeurs.
          </p>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap mt-6">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  id={`tour-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'All' ? 'All Packages' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => {
            const whatsappTourUrl = `https://wa.me/919822485555?text=${encodeURIComponent(
              generateTourWhatsAppMessage(tour.title, tour.duration)
            )}`;

            return (
              <div
                key={tour.id}
                id={`tour-card-${tour.id}`}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Tour Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    
                    {/* Category & Duration Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-extrabold shadow">
                        {tour.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="flex items-center gap-1 font-semibold bg-slate-900/80 px-2.5 py-1 rounded-md backdrop-blur-sm border border-slate-700">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>{tour.duration}</span>
                      </span>
                    </div>
                  </div>

                  {/* Tour Details */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {tour.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {tour.shortSummary}
                    </p>

                    {/* Places Covered */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        Destinations Covered:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {tour.placesCovered.map((place, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                          >
                            {place}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Tour Inclusions */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                      {tour.highlights.slice(0, 2).map((hl, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Tour Card Footer Actions */}
                <div className="p-6 pt-0 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedTour(tour)}
                      id={`tour-itinerary-btn-${tour.id}`}
                      className="py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition text-center cursor-pointer"
                    >
                      View Itinerary
                    </button>
                    <a
                      href={whatsappTourUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={`tour-whatsapp-${tour.id}`}
                      className="py-2.5 px-2 rounded-xl bg-emerald-900/10 hover:bg-emerald-900/20 text-emerald-700 border border-emerald-300 text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <button
                    onClick={() => onSelectTourForBooking(tour.title)}
                    id={`tour-book-btn-${tour.id}`}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>PLAN MY TRIP</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Custom Tour Planner Banner Callout */}
        <div className="mt-16 p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <Compass className="w-4 h-4" />
              <span>Customized Itineraries</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Have a specific destination or multi-day route in mind?
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              We design custom Maharashtra tours, pilgrimage circuits, and corporate group journeys around your exact dates and preferences.
            </p>
          </div>

          <button
            onClick={onOpenCustomPlanner}
            id="tours-custom-plan-trigger"
            className="shrink-0 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg hover:scale-102 active:scale-98 transition-all cursor-pointer"
          >
            PLAN MY CUSTOM TRIP
          </button>
        </div>

      </div>

      {/* Day-by-Day Itinerary Modal View */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden text-left animate-in fade-in duration-200">
            
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{selectedTour.duration}</span>
                <h3 className="text-xl font-bold font-heading text-white">{selectedTour.title}</h3>
              </div>
              <button
                onClick={() => setSelectedTour(null)}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-700">
              {/* Itinerary Schedule */}
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-base">Day-by-Day Tour Program:</h4>
                <div className="space-y-3">
                  {selectedTour.itinerary.map((dayPlan, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <p className="font-bold text-slate-900 text-sm text-amber-700">{dayPlan.title}</p>
                      <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-600">
                        {dayPlan.activities.map((act, actIdx) => (
                          <li key={actIdx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">Package Inclusions:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  {selectedTour.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedTour(null)}
                className="px-4 py-2 rounded-xl text-slate-600 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const title = selectedTour.title;
                  setSelectedTour(null);
                  onSelectTourForBooking(title);
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm shadow"
              >
                Book This Tour
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
