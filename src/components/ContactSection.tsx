import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Mail, 
  Clock, 
  Send, 
  Sparkles, 
  CheckCircle2,
  Calendar,
  User,
  Car,
  FileText
} from 'lucide-react';
import { COMPANY_CONTACT, createWhatsAppUrl } from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    travelDate: new Date().toISOString().split('T')[0],
    pickup: '',
    destination: '',
    requirement: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppQuote = () => {
    const message = `Hello *MAULI TOURS & TRAVELS*,\nI am sending a quote inquiry from your Contact Page:\n\n` +
      `👤 *Name:* ${formData.name || 'Guest'}\n` +
      `📞 *Phone:* ${formData.phone || 'Provided via WhatsApp'}\n` +
      `📅 *Travel Date:* ${formData.travelDate}\n` +
      `📍 *Pickup:* ${formData.pickup || 'Pune / PCMC'}\n` +
      `🎯 *Destination:* ${formData.destination || 'Maharashtra Destination'}\n` +
      `📝 *Requirement:* ${formData.requirement || 'Cab quotation request'}\n\n` +
      `Please provide best rate and availability. Thank you!`;

    const url = createWhatsAppUrl(message);
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect with Travel Desk</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            CONTACT MAULI TOURS & TRAVELS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Reach out for instant cab bookings, custom tour package planning, corporate fleet inquiries, or quotation requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Business Details */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6 text-left">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  Head Office & Dispatch Center
                </span>
                <h3 className="text-2xl font-bold text-white font-heading mt-1">
                  MAULI TOURS & TRAVELS
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Your Journey. Our Responsibility.
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Office Address</span>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5 leading-relaxed">
                    {COMPANY_CONTACT.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">24x7 Direct Calling</span>
                  <p className="mt-0.5 space-y-0.5">
                    <a href={`tel:${COMPANY_CONTACT.phoneRaw}`} className="block text-sm font-bold text-white hover:text-amber-400 transition">
                      {COMPANY_CONTACT.phoneDisplay}
                    </a>
                    <a href={`tel:${COMPANY_CONTACT.altPhoneRaw}`} className="block text-xs font-semibold text-slate-300 hover:text-amber-400 transition">
                      {COMPANY_CONTACT.altPhoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">WhatsApp Helpdesk</span>
                  <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                    Instant quotation & live location sharing
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0 border border-sky-500/30">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Email Enquiries</span>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5">
                    {COMPANY_CONTACT.email}
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0 border border-orange-500/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Availability</span>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-400 mt-0.5">
                    Open 24 Hours / 7 Days a Week
                  </p>
                </div>
              </div>

            </div>

            {/* Direct Google Maps Anchor */}
            <div className="pt-4 border-t border-slate-800">
              <a
                href={COMPANY_CONTACT.locationMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-open-google-maps"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 border border-slate-700 transition"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>View on Google Maps</span>
              </a>
            </div>

          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between">
            
            {submitted ? (
              <div className="p-8 text-center space-y-4 my-auto animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-heading">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  We have received your travel inquiry for <span className="font-bold text-slate-900">{formData.destination || 'your destination'}</span>. Our coordinator will call you shortly with the best quote.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppQuote}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp Now</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 rounded-xl bg-slate-200 text-slate-700 font-bold text-sm"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="border-b border-slate-200 pb-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-900 font-heading">
                    Request a Travel Quote
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fill in your travel plan details to get immediate pricing and cab availability.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Your Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Anand Shinde"
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Mobile Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 98224 85555"
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Travel Date */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Travel Date *</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="date"
                        name="travelDate"
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Pickup */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Pickup Location *</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-amber-500 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="pickup"
                        value={formData.pickup}
                        onChange={handleChange}
                        placeholder="e.g. Pimpri / Wakad / Hinjewadi"
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Destination */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Destination *</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-orange-500 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        placeholder="e.g. Mumbai Airport / Mahabaleshwar / Shirdi / Goa"
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Special Requirement */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase">Travel Details / Vehicle Choice</label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <textarea
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Tell us about passenger count, Dzire/Ertiga/Innova preference, one-way or round-trip, flight timings..."
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit & WhatsApp triggers */}
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleWhatsAppQuote}
                    id="contact-whatsapp-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Quick Quote on WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-orange-500/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>REQUEST A QUOTE</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
