import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  ArrowRight, 
  Navigation, 
  Sparkles,
  MessageCircle,
  Car
} from 'lucide-react';
import { POPULAR_DESTINATIONS } from '../data/travelData';
import { Destination } from '../types';
import { generateRouteWhatsAppMessage } from '../utils/whatsapp';

interface DestinationsSectionProps {
  onSelectDestination: (dest: Destination) => void;
  onBookDestination: (route: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectDestination,
  onBookDestination
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Hill Station',
    'Pilgrimage',
    'Beach & Coastal',
    'Metro & Airport',
    'Heritage & Nature'
  ];

  const filteredDestinations = activeCategory === 'All'
    ? POPULAR_DESTINATIONS
    : POPULAR_DESTINATIONS.filter(d => d.category === activeCategory);

  return (
    <section id="destinations" className="py-16 sm:py-24 bg-slate-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Travel Routes</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            POPULAR TRAVEL DESTINATIONS FROM PUNE
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Enjoy punctual, safe, and comfortable cab journeys across Maharashtra's favorite hill stations, coastal beaches, pilgrimage abodes, and metropolitan hubs.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap mt-6">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  id={`destination-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white text-slate-600 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  {cat === 'All' ? 'All Destinations' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest) => {
            const whatsappUrl = `https://wa.me/919822485555?text=${encodeURIComponent(
              generateRouteWhatsAppMessage(dest.route)
            )}`;

            return (
              <div
                key={dest.id}
                id={`destination-card-${dest.id}`}
                className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
              >
                <div>
                  {/* Destination Cover Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.route}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    
                    {/* Category Tag */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold border border-slate-700">
                        {dest.category}
                      </span>
                    </div>

                    {/* Quick Distance & Time in Image */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="flex items-center gap-1 font-semibold bg-slate-950/70 px-2 py-0.5 rounded backdrop-blur-sm">
                        <Navigation className="w-3 h-3 text-amber-400" />
                        <span>~{dest.distanceKm} km</span>
                      </span>
                      <span className="flex items-center gap-1 font-semibold bg-slate-950/70 px-2 py-0.5 rounded backdrop-blur-sm">
                        <Clock className="w-3 h-3 text-emerald-400" />
                        <span>{dest.durationHours}</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {dest.route}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {dest.shortDescription}
                    </p>

                    {/* Popular Spots snippet */}
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Sightseeing Highlights:
                      </span>
                      <p className="text-xs text-slate-700 font-medium truncate">
                        {dest.popularPlaces.slice(0, 3).join(' • ')}
                      </p>
                    </div>

                    {/* Fare estimate placeholder */}
                    {dest.approxStartingFare && (
                      <div className="p-2 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] font-bold text-amber-900">
                        {dest.approxStartingFare}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-2">
                  <button
                    onClick={() => onSelectDestination(dest)}
                    id={`dest-view-trip-${dest.id}`}
                    className="py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition text-center cursor-pointer"
                  >
                    View Trip
                  </button>

                  <button
                    onClick={() => onBookDestination(dest.route)}
                    id={`dest-get-quote-${dest.id}`}
                    className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition shadow-sm flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
