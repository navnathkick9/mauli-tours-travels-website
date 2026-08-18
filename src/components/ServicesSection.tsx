import React from 'react';
import { 
  ArrowRightCircle, 
  Repeat, 
  Plane, 
  Compass, 
  Clock, 
  Briefcase, 
  Users, 
  Bus,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { TRAVEL_SERVICES } from '../data/travelData';
import { TravelService } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: TravelService) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  onSelectService,
  onBookService 
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ArrowRightCircle': return <ArrowRightCircle className="w-5 h-5" />;
      case 'Repeat': return <Repeat className="w-5 h-5" />;
      case 'Plane': return <Plane className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Clock': return <Clock className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Bus': return <Bus className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Travel Offerings</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            TRAVEL SOLUTIONS FOR EVERY JOURNEY
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            From quick city airport transfers to grand multi-day Maharashtra holidays, we deliver punctuality, safety, and comfort on every single trip.
          </p>
        </div>

        {/* 8 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAVEL_SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.slug}`}
              className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1"
            >
              {/* Service Card Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                {/* Floating Category Icon Badge */}
                <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-slate-900/90 backdrop-blur-md text-amber-400 flex items-center justify-center shadow border border-slate-700">
                  {getIcon(service.iconName)}
                </div>

                {/* Popular Route Tag */}
                <div className="absolute bottom-2.5 left-3 right-3">
                  <span className="text-[11px] font-semibold text-slate-200 bg-slate-950/70 px-2 py-0.5 rounded backdrop-blur-sm truncate block">
                    {service.popularFor.split(',')[0]}
                  </span>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Highlights mini pills */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {service.highlights.slice(0, 2).map((hl, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons: Know More & Quick Book */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => onSelectService(service)}
                    id={`service-know-more-${service.slug}`}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors text-center cursor-pointer"
                  >
                    Know More
                  </button>
                  <button
                    onClick={() => onBookService(service.title)}
                    id={`service-book-now-${service.slug}`}
                    className="py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
