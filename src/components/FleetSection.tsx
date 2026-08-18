import React from 'react';
import { 
  Users, 
  Briefcase, 
  Wind, 
  Fuel, 
  Check, 
  ArrowRight, 
  MessageCircle,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { VEHICLE_FLEET } from '../data/travelData';
import { Vehicle } from '../types';
import { generateFleetWhatsAppMessage } from '../utils/whatsapp';

interface FleetSectionProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({ onSelectVehicleForBooking }) => {
  return (
    <section id="vehicles" className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Well-Maintained Fleet</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            CHOOSE THE RIGHT VEHICLE FOR YOUR JOURNEY
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            From economic executive sedans to spacious group Tempo Travellers, all our vehicles are sanitised, air-conditioned, and driven by seasoned highway chauffeurs.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VEHICLE_FLEET.map((vehicle) => {
            const whatsappFleetUrl = `https://wa.me/919822485555?text=${encodeURIComponent(
              generateFleetWhatsAppMessage(vehicle.name)
            )}`;

            return (
              <div
                key={vehicle.id}
                id={`fleet-card-${vehicle.id}`}
                className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-amber-500/50 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Vehicle Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    
                    {/* Category Pill */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-extrabold shadow">
                        {vehicle.category}
                      </span>
                    </div>

                    {/* AC Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/90 text-emerald-400 text-xs font-bold border border-slate-700">
                      <Wind className="w-3 h-3" />
                      <span>100% AC</span>
                    </div>
                  </div>

                  {/* Vehicle Spec details */}
                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        {vehicle.category}
                      </h3>
                      <p className="text-xs font-medium text-slate-400 mt-0.5">
                        {vehicle.models}
                      </p>
                    </div>

                    {/* Capacity Matrix */}
                    <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <span className="text-slate-400 block text-[10px]">Seats</span>
                          <span className="font-bold text-slate-200">{vehicle.passengers} Passengers</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <span className="text-slate-400 block text-[10px]">Luggage</span>
                          <span className="font-bold text-slate-200">{vehicle.luggage} Bags</span>
                        </div>
                      </div>
                    </div>

                    {/* Ideal For */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Ideal For:
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {vehicle.idealFor}
                      </p>
                    </div>

                    {/* Key features bullets */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                      {vehicle.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Starting Rate Reference */}
                    {vehicle.startingRate && (
                      <div className="pt-2 text-[11px] font-medium text-amber-300/90 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                        {vehicle.startingRate}
                      </div>
                    )}

                  </div>
                </div>

                {/* Card Bottom CTA Actions */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2 mt-4">
                  <a
                    href={whatsappFleetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`fleet-whatsapp-${vehicle.id}`}
                    className="py-2.5 px-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 hover:text-white border border-emerald-800/50 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => onSelectVehicleForBooking(vehicle.name)}
                    id={`fleet-get-quote-${vehicle.id}`}
                    className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-xs font-extrabold transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Fleet Availability Note */}
        <div className="mt-8 p-4 rounded-xl bg-slate-950 border border-slate-800 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-400">
            * Note: Vehicle models are subject to operational scheduling. All cars are air-conditioned, clean, and accompanied by licensed chauffeurs. Custom luxury and multi-day group fleets available upon request.
          </p>
        </div>

      </div>
    </section>
  );
};
