import React from 'react';
import { Star, Quote, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/travelData';
import { COMPANY_CONTACT } from '../utils/whatsapp';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Traveller Experiences</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
            WHAT OUR TRAVELLERS SAY
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Real feedback from families, professionals, and group travellers who journeyed with Mauli Tours & Travels.
          </p>

          {/* Rating Summary Bar */}
          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200/80">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-slate-900">
              4.9 out of 5.0 Star Average
            </span>
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              (Based on verified Pune & PCMC traveller trips)
            </span>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              id={`review-card-${review.id}`}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 text-left"
            >
              <div className="space-y-3">
                {/* Top: Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-300" />
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Bottom: Customer Details & Route */}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {review.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                </div>

                {/* Route & Car Tag */}
                <div className="p-2 rounded-lg bg-white border border-slate-200/80 text-[11px] text-slate-600 flex items-center justify-between">
                  <span className="font-semibold text-slate-800 truncate">{review.trip}</span>
                  <span className="text-amber-700 font-bold shrink-0 ml-1">{review.vehicle}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Read More on Google CTA */}
        <div className="mt-12 text-center">
          <a
            href={COMPANY_CONTACT.locationMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="reviews-read-more-google"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition shadow-md"
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>READ MORE REVIEWS ON GOOGLE</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

      </div>
    </section>
  );
};
