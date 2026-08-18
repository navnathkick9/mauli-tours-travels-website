import React from 'react';
import { HOW_IT_WORKS } from '../data/travelData';
import { Sparkles, ArrowRight } from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenBookingModal: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenBookingModal }) => {
  return (
    <section className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Effortless Booking Process</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            HOW BOOKING WORKS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Book your journey in four simple and transparent steps. No tedious signup, no confusing payment gates.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {HOW_IT_WORKS.map((item, index) => (
            <div
              key={item.step}
              id={`how-it-works-step-${index + 1}`}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:border-amber-400 hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Step Number with Saffron Styling */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-black text-amber-500 font-heading">
                    {item.step}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs">
                    Step {index + 1}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Progress connector visual for desktop */}
              {index < 3 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-slate-300 text-slate-400 text-xs flex items-center justify-center shadow-sm">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Booking Trigger */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenBookingModal}
            id="how-it-works-cta-book"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-orange-500/20 transition-all hover:scale-102 active:scale-98 cursor-pointer"
          >
            <span>START STEP 01 - BOOK YOUR CAB NOW</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
