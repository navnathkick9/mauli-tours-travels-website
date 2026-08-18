import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Car, 
  Menu, 
  X, 
  Clock, 
  Star,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  onOpenBookingModal: (initialData?: { travelType?: string; vehiclePreference?: string; destination?: string }) => void;
  activeSection?: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Vehicles', href: '#vehicles' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Tours', href: '#tours' },
    { name: 'Why Mauli', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappGeneralUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I would like to inquire about cab rental and tour package options from Pune / PCMC."
  );

  return (
    <header className="w-full z-40 relative">
      {/* Top Notification & Quick Contact Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Location & 24x7 badge */}
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>Pimpri-Chinchwad & Pune, MH</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-emerald-400 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>24/7 Cab & Tour Booking</span>
            </span>
            <span className="hidden md:flex items-center gap-1 text-slate-400">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>4.9★ Rated Local Travel Partner</span>
            </span>
          </div>

          {/* Right: Direct Hotline & WhatsApp */}
          <div className="flex items-center gap-4 ml-auto sm:ml-0">
            <a 
              href={`tel:${COMPANY_CONTACT.phoneRaw}`}
              id="header-call-top"
              className="flex items-center gap-1.5 text-white hover:text-amber-400 transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{COMPANY_CONTACT.phoneDisplay}</span>
            </a>
            <a 
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="header-whatsapp-top"
              className="hidden sm:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`sticky top-0 w-full z-40 transition-all duration-200 ${
          isScrolled 
            ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 py-3' 
            : 'bg-slate-950 border-b border-slate-800 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            id="brand-logo"
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 flex items-center justify-center shadow-md shadow-amber-500/20 text-white font-black group-hover:scale-105 transition-transform duration-200">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white font-heading">
                  MAULI
                </span>
                <span className="text-xs font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Tours & Travels
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                Your Journey. Our Responsibility.
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                id={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-2.5 xl:px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Header Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-whatsapp-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-400 border border-emerald-500/30 text-sm font-semibold transition-all hover:scale-102 active:scale-98"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenBookingModal()}
              id="nav-book-journey-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all hover:scale-102 active:scale-98 cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>Book Journey</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenBookingModal()}
              id="mobile-quick-book-btn"
              className="sm:hidden px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-bold shadow"
            >
              Book Now
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-hamburger-toggle"
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-3 duration-200">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
              <a
                href={`tel:${COMPANY_CONTACT.phoneRaw}`}
                id="mobile-drawer-call"
                className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-slate-800 text-white text-sm font-semibold border border-slate-700"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="mobile-drawer-whatsapp"
                className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-emerald-950/60 text-emerald-300 text-sm font-semibold border border-emerald-800/50"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </a>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                id="mobile-drawer-book-journey"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-center shadow-md flex items-center justify-center gap-2"
              >
                <Car className="w-4 h-4" />
                <span>BOOK YOUR JOURNEY NOW</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
