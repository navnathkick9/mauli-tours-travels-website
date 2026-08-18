import React from 'react';
import { 
  Sparkles, 
  Target, 
  ShieldCheck, 
  Heart, 
  Award, 
  MapPin,
  CheckCircle2,
  Car
} from 'lucide-react';
import { COMPANY_CONTACT } from '../utils/whatsapp';

interface AboutSectionProps {
  onOpenBookingModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBookingModal }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Column - 5 cols */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
                alt="Maharashtra Family Travel and Cab Experience"
                className="w-full h-96 sm:h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              {/* Mission Card Float */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700 text-left text-white">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-wider mb-1">
                  <Target className="w-4 h-4" />
                  <span>Our Mission</span>
                </div>
                <p className="text-sm sm:text-base font-bold text-white italic">
                  “To make every journey comfortable, convenient and memorable.”
                </p>
              </div>
            </div>

            {/* Corner Badge */}
            <div className="absolute -top-4 -left-4 hidden sm:flex items-center gap-2 p-3 rounded-2xl bg-amber-500 text-slate-950 font-bold text-xs shadow-xl">
              <ShieldCheck className="w-5 h-5" />
              <span>Pimpri-Chinchwad & Pune</span>
            </div>
          </div>

          {/* Text Content Column - 7 cols */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Mauli Tours & Travels</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
                YOUR TRUSTED TRAVEL & CAB PARTNER IN MAHARASHTRA
              </h2>
              <p className="text-sm sm:text-base font-bold text-amber-600">
                Your Journey. Our Responsibility.
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Based in Pimpri-Chinchwad, Pune, <strong>MAULI TOURS & TRAVELS</strong> delivers dedicated, high-quality cab rental and customized tour experiences. Whether it is an early-morning Mumbai airport transfer, a serene weekend in Mahabaleshwar, a spiritual Ashtavinayak yatra, or a corporate offsite in Hinjewadi, we ensure every ride is smooth, punctual, and safe.
            </p>

            {/* Core Values / Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Local Travel Expertise
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Deep familiarity with Maharashtra highways, scenic ghat routes, temple darshan protocols, and food stops.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Comfortable Transportation
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Spotlessly sanitized, air-conditioned Sedans, Ertiga SUVs, Innova Crystas, and luxury Tempo Travellers.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Family & Senior Citizen Care
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Patient, gentle driving style with flexible rest and tea halts for elders and children.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-bold text-slate-900 block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Transparent Pricing
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Clear breakdowns of toll, driver allowance, and kilometer rates with zero unexpected surcharges.
                </p>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-3">
              <button
                onClick={onOpenBookingModal}
                id="about-book-journey-cta"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-sm shadow-md transition cursor-pointer"
              >
                <Car className="w-4 h-4" />
                <span>BOOK YOUR JOURNEY WITH MAULI</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
