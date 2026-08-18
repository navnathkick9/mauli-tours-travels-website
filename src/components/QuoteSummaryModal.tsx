import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Car, 
  MapPin, 
  Calendar, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  Send
} from 'lucide-react';
import { BookingFormData } from '../types';
import { COMPANY_CONTACT, generateBookingWhatsAppMessage } from '../utils/whatsapp';

interface QuoteSummaryModalProps {
  quoteData: BookingFormData | null;
  onClose: () => void;
}

export const QuoteSummaryModal: React.FC<QuoteSummaryModalProps> = ({
  quoteData,
  onClose
}) => {
  if (!quoteData) return null;

  const whatsappMessage = generateBookingWhatsAppMessage(quoteData);
  const whatsappUrl = `https://wa.me/${COMPANY_CONTACT.whatsappRaw}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden text-left relative">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 border border-emerald-500/30">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-bold font-heading text-white">
            Booking Quotation Prepared
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Thank you, <span className="text-amber-400 font-bold">{quoteData.name}</span>. Your journey request has been recorded.
          </p>
        </div>

        {/* Summary Details */}
        <div className="p-6 space-y-4 text-sm text-slate-700">
          
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-200 pb-2">
              <span className="font-bold uppercase tracking-wider">Service Type:</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 font-extrabold">{quoteData.travelType}</span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span><strong>Pickup:</strong> {quoteData.pickupLocation}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                <span><strong>Destination:</strong> {quoteData.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span><strong>Travel Date:</strong> {quoteData.travelDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span><strong>Vehicle:</strong> {quoteData.vehiclePreference}</span>
              </div>
              {quoteData.additionalRequirements && (
                <div className="pt-1 text-slate-500 italic">
                  <strong>Notes:</strong> {quoteData.additionalRequirements}
                </div>
              )}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-amber-800">
              <ShieldCheck className="w-4 h-4" />
              What Happens Next:
            </p>
            <p className="leading-relaxed">
              Our travel coordinator will immediately review driver availability on your route and provide an all-inclusive transparent quote (fuel, driver allowance & toll breakdown).
            </p>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <a
            href={`tel:${COMPANY_CONTACT.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs border border-slate-300 shadow-sm"
          >
            <Phone className="w-4 h-4 text-amber-600" />
            <span>Call Hotline</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Confirm on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
