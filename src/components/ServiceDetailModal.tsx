import React from 'react';
import { X, CheckCircle2, Phone, MessageCircle, ArrowRight, ShieldCheck, Car } from 'lucide-react';
import { TravelService } from '../types';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

interface ServiceDetailModalProps {
  service: TravelService | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService
}) => {
  if (!service) return null;

  const whatsappUrl = createWhatsAppUrl(
    `Hello Mauli Tours & Travels! I would like to know rates and availability for *${service.title}*.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden text-left relative">
        
        {/* Floating Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-950/80 text-white flex items-center justify-center border border-slate-700 hover:bg-slate-900 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Image */}
        <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-slate-900">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6">
            <span className="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
              Travel Solution
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
              {service.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
              {service.tagline}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-700">
          
          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">Service Overview</h3>
            <p className="text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Key Inclusions & Perks */}
          <div className="space-y-2.5">
            <h3 className="text-base font-bold text-slate-900">Key Features & Inclusions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.highlights.map((hl, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-800">{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Routes */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-1">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Popular Routes & Use Cases
            </span>
            <p className="text-xs sm:text-sm text-amber-950 font-medium">
              {service.popularFor}
            </p>
          </div>

          {/* Pro Tip */}
          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Booking Tip
            </span>
            <p className="text-xs text-slate-300">
              {service.bookingTip}
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enquire on WhatsApp</span>
          </a>

          <button
            onClick={() => {
              onClose();
              onBookService(service.title);
            }}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-md"
          >
            <span>Book This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
