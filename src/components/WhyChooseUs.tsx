import React from 'react';
import { 
  ShieldCheck, 
  UserCheck, 
  Receipt, 
  Route, 
  Smartphone, 
  Headphones,
  Sparkles,
  PhoneCall,
  MessageCircle,
  Car
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/travelData';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface WhyChooseUsProps {
  onOpenBookingModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBookingModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-500" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-orange-500" />;
      case 'Receipt': return <Receipt className="w-6 h-6 text-emerald-500" />;
      case 'Route': return <Route className="w-6 h-6 text-sky-500" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-amber-500" />;
      case 'Headphones': return <Headphones className="w-6 h-6 text-indigo-500" />;
      default: return <ShieldCheck className="w-6 h-6 text-amber-500" />;
    }
  };

  const whatsappUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I would like to know more about your safety standards and cab booking process."
  );

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Trust & Commitment</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            WHY TRAVEL WITH MAULI?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We treat every journey as our personal responsibility. Here is why thousands of Pune and PCMC families trust us with their travel.
          </p>
        </div>

        {/* 6 Value Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              id={`why-card-${item.id}`}
              className="p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {getIcon(item.iconName)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Banner Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              24/7 Dedicated Booking Desk
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading">
              Ready to travel with zero stress?
            </h3>
            <p className="text-sm text-slate-300">
              Speak directly with our local travel coordinator in Pimpri-Chinchwad, Pune.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <a
              href={`tel:${COMPANY_CONTACT.phoneRaw}`}
              id="why-us-call-btn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>{COMPANY_CONTACT.phoneDisplay}</span>
            </a>

            <button
              onClick={onOpenBookingModal}
              id="why-us-book-btn"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>Book Cab Now</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
