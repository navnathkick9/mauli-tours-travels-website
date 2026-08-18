import React from 'react';
import { Phone, MessageCircle, Car, MapPin } from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface MobileStickyBottomBarProps {
  onOpenBookingModal: () => void;
}

export const MobileStickyBottomBar: React.FC<MobileStickyBottomBarProps> = ({ onOpenBookingModal }) => {
  const whatsappUrl = createWhatsAppUrl(
    "Hello Mauli Tours & Travels! I would like to book a cab / enquire about travel services from Pune / PCMC."
  );

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] px-2 py-2">
      <div className="grid grid-cols-4 gap-1.5 max-w-md mx-auto items-center">
        {/* 1. Call */}
        <a
          href={`tel:${COMPANY_CONTACT.phoneRaw}`}
          id="mobile-bottom-call"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-slate-900 text-slate-200 hover:text-white hover:bg-slate-800 active:scale-95 transition-all text-center border border-slate-800"
        >
          <Phone className="w-5 h-5 text-amber-400 mb-0.5" />
          <span className="text-[10px] font-bold tracking-tight">Call Now</span>
        </a>

        {/* 2. WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-bottom-whatsapp"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-emerald-950/80 text-emerald-300 hover:text-white hover:bg-emerald-900 active:scale-95 transition-all text-center border border-emerald-800/60"
        >
          <MessageCircle className="w-5 h-5 text-emerald-400 mb-0.5" />
          <span className="text-[10px] font-bold tracking-tight">WhatsApp</span>
        </a>

        {/* 3. Book Journey (Primary Action) */}
        <button
          onClick={onOpenBookingModal}
          id="mobile-bottom-book"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold shadow-md shadow-orange-600/30 active:scale-95 transition-all text-center cursor-pointer"
        >
          <Car className="w-5 h-5 mb-0.5 text-white" />
          <span className="text-[10px] font-extrabold tracking-tight">Book Cab</span>
        </button>

        {/* 4. Location / Directions */}
        <a
          href={COMPANY_CONTACT.locationMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-bottom-location"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl bg-slate-900 text-slate-200 hover:text-white hover:bg-slate-800 active:scale-95 transition-all text-center border border-slate-800"
        >
          <MapPin className="w-5 h-5 text-sky-400 mb-0.5" />
          <span className="text-[10px] font-bold tracking-tight">Location</span>
        </a>
      </div>
    </div>
  );
};
