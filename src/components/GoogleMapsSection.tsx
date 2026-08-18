import React from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Star, 
  Navigation, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';
import { SERVICE_AREAS_PUNE } from '../data/travelData';

export const GoogleMapsSection: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I would like to confirm cab pickup availability in my Pune/PCMC area."
  );

  return (
    <section id="location-coverage" className="py-16 sm:py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Local Presence & Network</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            FIND MAULI TOURS & TRAVELS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Headquartered in Pimpri-Chinchwad, providing prompt 24/7 doorstep pickup across every corner of Pune district and PCMC industrial corridor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Info Card - 5 cols */}
          <div className="lg:col-span-5 bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Header Badge with Google Rating */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">
                    Pimpri-Chinchwad Office
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">
                    Mauli Tours & Travels HQ
                  </p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>4.9 / 5.0 Rating</span>
                </div>
              </div>

              {/* Physical Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-400 uppercase">Office Address</span>
                  <p className="text-sm font-medium text-slate-200 mt-0.5 leading-relaxed">
                    {COMPANY_CONTACT.address}
                  </p>
                </div>
              </div>

              {/* Contact Numbers */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">24/7 Booking Helplines</span>
                  <div>
                    <a 
                      href={`tel:${COMPANY_CONTACT.phoneRaw}`} 
                      className="block text-sm font-bold text-white hover:text-amber-400 transition"
                    >
                      {COMPANY_CONTACT.phoneDisplay} (Primary Hotline)
                    </a>
                    <a 
                      href={`tel:${COMPANY_CONTACT.altPhoneRaw}`} 
                      className="block text-sm font-bold text-slate-300 hover:text-amber-400 transition"
                    >
                      {COMPANY_CONTACT.altPhoneDisplay} (Support Desk)
                    </a>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0 border border-sky-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-400 uppercase">Operating Hours</span>
                  <p className="text-sm font-semibold text-emerald-400 mt-0.5">
                    Open 24 Hours • 7 Days a Week (Mon - Sun)
                  </p>
                  <p className="text-xs text-slate-400">
                    Day & Night Outstation, Airport & Local pickups
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Map / Direction CTAs */}
            <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-3">
              <a
                href={COMPANY_CONTACT.locationMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="maps-get-directions-btn"
                className="py-3 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 shadow-md"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="maps-whatsapp-btn"
                className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>

          </div>

          {/* Map Visual & Pune/PCMC Pickup Areas - 7 cols */}
          <div className="lg:col-span-7 bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between space-y-6">
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <span>Doorstep Pickup Coverage Across Pune & PCMC</span>
                </h3>
                <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  Zero Delay Dispatch
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Our cabs are stationed across all strategic hubs in Pune. We reach your home, office, or airport within minutes of requested time.
              </p>

              {/* Service Areas Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SERVICE_AREAS_PUNE.map((area, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/90 text-xs text-slate-300 flex items-center gap-2 hover:border-slate-700 transition"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Visual Placeholder with Direct Navigation Anchor */}
            <div className="mt-4 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-orange-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-white">Located in Pimpri-Chinchwad, Pune</p>
                  <p className="text-xs text-slate-400">Click to view location and navigate directly on Google Maps</p>
                </div>
              </div>

              <a
                href={COMPANY_CONTACT.locationMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="maps-view-on-google-maps"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold border border-slate-700 flex items-center gap-1.5 transition"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
