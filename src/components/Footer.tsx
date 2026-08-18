import React from 'react';
import { 
  Car, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Clock, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onOpenBookingModal: (initialData?: { travelType?: string; destination?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookingModal }) => {
  const whatsappUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I would like to book a cab / enquire about travel services from Pune / PCMC."
  );

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Vehicle Fleet', href: '#vehicles' },
    { name: 'Tour Packages', href: '#tours' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Travel Moments', href: '#gallery' },
    { name: 'Customer Reviews', href: '#reviews' },
    { name: 'Frequently Asked Questions', href: '#faqs' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const popularServices = [
    'One Way Cab Pune to Mumbai',
    'Round Trip Holiday Cabs',
    'Mumbai Airport (T1/T2) Transfers',
    'Pune Airport Pickup & Drop',
    'Outstation Long Distance Cab',
    'Local Pune 8hr/80km Rental',
    'Corporate Executive Travel',
    '12 to 26 Seater Tempo Traveller',
    'Family Vacation Packages',
    'Pilgrim & Ashtavinayak Yatra'
  ];

  const popularDestinations = [
    'Pune to Mumbai Cab',
    'Pune to Mumbai Airport Cab',
    'Pune to Lonavala Khandala Cab',
    'Pune to Mahabaleshwar Panchgani',
    'Pune to Shirdi Sai Darshan',
    'Pune to Nashik Trimbakeshwar',
    'Pune to Goa Road Trip Cab',
    'Pune to Kolhapur Mahalaxmi',
    'Pune to Alibaug & Kashid Beach',
    'Pune to Ashtavinayak 8 Ganpati'
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-24 md:pb-12 relative">
      
      {/* Top Pre-Footer Banner CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 p-6 sm:p-10 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-widest bg-slate-950/10 px-3 py-1 rounded-full text-slate-950 inline-block">
              24/7 Pune & PCMC Doorstep Pickup
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight font-heading text-white">
              Ready for your next journey?
            </h3>
            <p className="text-sm sm:text-base font-semibold text-slate-900 max-w-xl">
              Book your sanitized AC cab with verified driver in 2 minutes. Transparent fares, zero cancellation stress.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <a
              href={`tel:${COMPANY_CONTACT.phoneRaw}`}
              id="footer-banner-call"
              className="px-5 py-3.5 rounded-xl bg-slate-950 text-white font-bold text-sm hover:bg-slate-900 transition flex items-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{COMPANY_CONTACT.phoneDisplay}</span>
            </a>

            <button
              onClick={() => onOpenBookingModal()}
              id="footer-banner-book-now"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-black text-sm transition shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Car className="w-4 h-4 text-orange-600" />
              <span>BOOK NOW</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800 text-left">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-black shadow-md">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white font-heading">
                  MAULI
                </span>
                <span className="text-xs font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 ml-1.5">
                  Tours & Travels
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              <strong>Your Journey. Our Responsibility.</strong> <br />
              Premier cab rental and tour package specialist based in Pimpri-Chinchwad, Pune. Committed to providing safe, comfortable, and reliable transportation for family vacations, airport transfers, and outstation trips across Maharashtra.
            </p>

            {/* Trust badge */}
            <div className="pt-2 flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.9★ Rated on Google Reviews by Local Travellers</span>
            </div>

            {/* Quick Contact Line */}
            <div className="pt-2 space-y-1 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a href={`tel:${COMPANY_CONTACT.phoneRaw}`} className="hover:text-amber-400 font-bold">{COMPANY_CONTACT.phoneDisplay}</a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 font-semibold">WhatsApp Travel Desk</a>
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-l-2 border-amber-500 pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="hover:text-amber-400 transition flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-l-2 border-amber-500 pl-2">
              Popular Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {popularServices.map((service, i) => (
                <li key={i}>
                  <button
                    onClick={() => onOpenBookingModal({ travelType: service })}
                    className="hover:text-amber-400 transition flex items-center gap-1.5 text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span className="truncate">{service}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Popular Destinations & Location (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-heading border-l-2 border-amber-500 pl-2">
              Popular Destinations
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {popularDestinations.map((dest, i) => (
                <li key={i}>
                  <button
                    onClick={() => onOpenBookingModal({ destination: dest })}
                    className="hover:text-amber-400 transition flex items-center gap-1.5 text-left cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                    <span className="truncate">{dest}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-slate-800/80 text-xs text-slate-400">
              <span className="text-amber-400 font-bold block mb-1">Pimpri-Chinchwad Address:</span>
              <p className="line-clamp-2 leading-relaxed">
                Shop No. 4, Sai Chowk, Near Dr. D.Y. Patil College Road, PCMC, Pune 411018
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Concept Attribution Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <div>
            <p>© {new Date().getFullYear()} <strong>MAULI TOURS & TRAVELS</strong>. All rights reserved.</p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Cab rentals, airport transfers & customized Maharashtra holiday packages from Pune & PCMC.
            </p>
          </div>

          {/* Subtle Attribution as requested in prompt */}
          <div className="text-[11px] text-slate-500 font-medium">
            <span>Website Concept by </span>
            <span className="text-slate-400 font-semibold tracking-wide">NMT Solution</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
