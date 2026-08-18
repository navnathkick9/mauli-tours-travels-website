import React from 'react';
import { 
  ShieldCheck, 
  Car, 
  Receipt, 
  Headphones, 
  MessageCircle, 
  ArrowRight, 
  Sparkles,
  PhoneCall,
  MapPin,
  Clock
} from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onOpenBookingModal: (initialData?: { travelType?: string }) => void;
  onScrollToPlanner: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  onOpenBookingModal, 
  onScrollToPlanner 
}) => {
  const whatsappUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I saw your website and would like to get a quick quote for an upcoming trip from Pune / PCMC."
  );

  return (
    <section id="home" className="relative bg-slate-950 text-white overflow-hidden pt-6 pb-16 lg:pt-12 lg:pb-24 border-b border-slate-800">
      {/* Background Graphic & Ambient Lighting */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img 
          src="https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=1920&q=80" 
          alt="Maharashtra scenic road trip highway" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/80" />
        <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Copy - Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Saffron Tag / Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>PIMPRI-CHINCHWAD & PUNE'S RELIABLE TRAVEL PARTNER</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-heading">
                YOUR JOURNEY <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 bg-clip-text text-transparent">
                  STARTS WITH MAULI.
                </span>
              </h1>
              <p className="text-base sm:text-xl font-semibold text-slate-300">
                Your Journey. Our Responsibility.
              </p>
            </div>

            {/* Supporting Text */}
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
              Reliable cab rentals, outstation trips, airport transfers and customized travel solutions from Pune and Pimpri-Chinchwad. Clean vehicles, polite drivers, and transparent pricing on every kilometer.
            </p>

            {/* Triple CTAs (Primary, Secondary, Third) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              {/* Primary CTA */}
              <button
                onClick={() => onOpenBookingModal()}
                id="hero-cta-book-journey"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-base shadow-lg shadow-orange-500/25 transition-all hover:scale-102 active:scale-98 cursor-pointer text-center"
              >
                <Car className="w-5 h-5" />
                <span>BOOK YOUR JOURNEY</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Secondary CTA */}
              <button
                onClick={onScrollToPlanner}
                id="hero-cta-quick-quote"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-100 hover:text-white font-bold text-sm sm:text-base border border-slate-700 hover:border-slate-600 transition-all active:scale-98 cursor-pointer text-center"
              >
                <span>GET A QUICK QUOTE</span>
              </button>

              {/* Third CTA: WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-cta-whatsapp-us"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-700/30 transition-all hover:scale-102 active:scale-98 text-center"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>WHATSAPP US</span>
              </a>
            </div>

            {/* Quick direct phone line */}
            <div className="pt-1 flex items-center gap-3 text-xs sm:text-sm text-slate-400">
              <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                <PhoneCall className="w-4 h-4" />
                <span>Call Directly:</span>
              </span>
              <a 
                href={`tel:${COMPANY_CONTACT.phoneRaw}`} 
                id="hero-direct-phone-link"
                className="text-white hover:text-amber-400 font-bold underline decoration-amber-500/40 hover:decoration-amber-400 transition-colors"
              >
                {COMPANY_CONTACT.phoneDisplay}
              </a>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">24/7 Available</span>
            </div>

            {/* Trust Indicators Required Underneath */}
            <div className="pt-6 border-t border-slate-800/80">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    Experienced Drivers
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <Car className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    Comfortable Vehicles
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0">
                    <Receipt className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    Transparent Pricing
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center shrink-0">
                    <Headphones className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    Customer-Focused
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Visual Card / Quick Features Badge - Right Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-3 sm:p-4 border border-slate-800 shadow-2xl overflow-hidden">
              {/* Featured Vehicle / Maharashtra Scenery Visual */}
              <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" 
                  alt="Premium Innova and SUV Fleet for outstation travel" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-950/80 backdrop-blur-md p-3 rounded-lg border border-slate-800">
                  <div>
                    <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Popular Travel Fleet
                    </p>
                    <p className="text-sm font-bold text-white">
                      Sedan • Ertiga • Innova Crysta • Tempo
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                    Sanitized & AC
                  </span>
                </div>
              </div>

              {/* Service Badges Grid */}
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="block text-sm sm:text-base font-extrabold text-amber-400">
                    One Way
                  </span>
                  <span className="text-[11px] text-slate-400">Zero Return Fare</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="block text-sm sm:text-base font-extrabold text-white">
                    Airport Drop
                  </span>
                  <span className="text-[11px] text-slate-400">Pune & Mumbai T2</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                  <span className="block text-sm sm:text-base font-extrabold text-emerald-400">
                    Tour Yatra
                  </span>
                  <span className="text-[11px] text-slate-400">Ashtavinayak & More</span>
                </div>
              </div>

              {/* Instant WhatsApp Quick Trigger */}
              <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">Need an instant rate card?</p>
                    <p className="text-[11px] text-slate-400">Chat directly with travel coordinator</p>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-quick-chat-bubble"
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors"
                >
                  Chat Now
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
