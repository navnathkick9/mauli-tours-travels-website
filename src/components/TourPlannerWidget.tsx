import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Users, 
  Car, 
  Clock, 
  FileText, 
  MessageCircle, 
  Send, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { createWhatsAppUrl } from '../utils/whatsapp';

export const TourPlannerWidget: React.FC = () => {
  const [plannerData, setPlannerData] = useState({
    startCity: 'Pune / Pimpri-Chinchwad',
    destination: '',
    travelDate: new Date().toISOString().split('T')[0],
    travellers: '4 Passengers',
    vehicleType: 'Sedan (Swift Dzire / Etios)',
    tripType: 'Round Trip',
    daysCount: '2 Days / 1 Night',
    specialRequirement: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPlannerData(prev => ({ ...prev, [name]: value }));
  };

  const handleRequestQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppCustomQuote = () => {
    const message = `Hello *MAULI TOURS & TRAVELS*,\nI would like to request a *Custom Tour Quotation*.\n\n` +
      `📍 *Starting City:* ${plannerData.startCity}\n` +
      `🎯 *Destination:* ${plannerData.destination || 'Custom Maharashtra Route'}\n` +
      `📅 *Date:* ${plannerData.travelDate}\n` +
      `⏱️ *Duration:* ${plannerData.daysCount}\n` +
      `👥 *Travellers:* ${plannerData.travellers}\n` +
      `🚘 *Vehicle Type:* ${plannerData.vehicleType}\n` +
      `🔄 *Trip Type:* ${plannerData.tripType}\n` +
      `📝 *Requirement:* ${plannerData.specialRequirement || 'Standard sightseeing package'}\n\n` +
      `Please share the customized quotation and vehicle options.`;

    const url = createWhatsAppUrl(message);
    window.open(url, '_blank');
  };

  return (
    <section id="tour-planner" className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Context & Trust */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Trip Builder</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading leading-tight">
              PLAN YOUR <br />
              <span className="text-amber-400">CUSTOM JOURNEY.</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every family and group has unique travel plans. Tell us your preferred destinations, duration, and group size. Our local travel coordinator in Pimpri-Chinchwad will prepare a tailored itinerary with transparent, competitive pricing.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>Doorstep pickup from all Pune & PCMC areas</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>All tolls, driver allowance & fuel transparently quoted</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  ✓
                </div>
                <span>Clean, sanitized AC fleet with experienced highway drivers</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Planner Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl">
              
              {submitted ? (
                <div className="p-8 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-heading">
                    Custom Quote Request Received!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you! Our travel expert will contact you shortly with a customized quote and itinerary for <span className="text-amber-400 font-bold">{plannerData.destination || 'your destination'}</span>.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleWhatsAppCustomQuote}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Speed Up on WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white font-bold text-sm border border-slate-700"
                    >
                      Modify Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRequestQuote} className="space-y-4">
                  <div className="border-b border-slate-800 pb-3 mb-4">
                    <h3 className="text-lg font-bold text-white font-heading">
                      Customize Your Travel Itinerary
                    </h3>
                    <p className="text-xs text-slate-400">
                      No automated guess-fares. Get genuine, fair quotes from real operators.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Starting City */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Starting City</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          name="startCity"
                          value={plannerData.startCity}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Destination */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Destination(s)</label>
                      <div className="relative">
                        <Compass className="w-4 h-4 text-orange-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          name="destination"
                          value={plannerData.destination}
                          onChange={handleChange}
                          placeholder="e.g. Mahabaleshwar / Shirdi / Goa"
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Travel Date */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Travel Date</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="date"
                          name="travelDate"
                          value={plannerData.travelDate}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none"
                          required
                        />
                      </div>
                    </div>

                    {/* Duration / Number of Days */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Number of Days</label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          name="daysCount"
                          value={plannerData.daysCount}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer"
                        >
                          <option value="Same Day (8-12 Hours)">Same Day (8-12 Hours)</option>
                          <option value="2 Days / 1 Night">2 Days / 1 Night</option>
                          <option value="3 Days / 2 Nights">3 Days / 2 Nights</option>
                          <option value="4 Days / 3 Nights">4 Days / 3 Nights</option>
                          <option value="5+ Days Extended Tour">5+ Days Extended Tour</option>
                        </select>
                      </div>
                    </div>

                    {/* Number of Travellers */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Travellers</label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          name="travellers"
                          value={plannerData.travellers}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer"
                        >
                          <option value="1-3 Passengers">1-3 Passengers (Sedan)</option>
                          <option value="4 Passengers">4 Passengers (Dzire / Etios)</option>
                          <option value="5-6 Passengers">5-6 Passengers (Ertiga / SUV)</option>
                          <option value="7 Passengers">7 Passengers (Innova Crysta)</option>
                          <option value="12-20 Passengers">12-20 Passengers (Tempo Traveller)</option>
                          <option value="20+ Passengers">20+ Passengers Group</option>
                        </select>
                      </div>
                    </div>

                    {/* Vehicle Preference */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase">Vehicle Type</label>
                      <div className="relative">
                        <Car className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          name="vehicleType"
                          value={plannerData.vehicleType}
                          onChange={handleChange}
                          className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none cursor-pointer"
                        >
                          <option value="Sedan (Swift Dzire / Etios)">Sedan (Swift Dzire / Etios)</option>
                          <option value="SUV (Maruti Ertiga / Rumion)">SUV (Maruti Ertiga / Rumion)</option>
                          <option value="Premium SUV (Toyota Innova Crysta)">Premium SUV (Toyota Innova Crysta)</option>
                          <option value="Tempo Traveller (12 / 17 / 20 / 26 Seater)">Tempo Traveller (12 / 17 / 20 / 26 Seater)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Special Requirement */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-400 uppercase">Special Instructions / Places to Visit</label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        name="specialRequirement"
                        value={plannerData.specialRequirement}
                        onChange={handleChange}
                        placeholder="e.g. Need hotel recommendations, temple darshan timings, elderly passenger"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:ring-2 focus:ring-amber-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[11px] text-slate-400 text-center sm:text-left">
                      ⚡ Our travel expert will contact you with a customized quote.
                    </p>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={handleWhatsAppCustomQuote}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-xs border border-emerald-500/40"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Quote via WhatsApp</span>
                      </button>

                      <button
                        type="submit"
                        id="tour-planner-submit-btn"
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-xs sm:text-sm shadow-md"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>REQUEST CUSTOM QUOTE</span>
                      </button>
                    </div>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
