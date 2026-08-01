import React from 'react';
import { REVIEWS_DATA } from '../data/propertyData';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-4">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-sky-600">
              RESIDENT TESTIMONIALS
            </span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 mb-3 sm:mb-4">
            What Our Students Say
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed px-2">
            Hear from students and working professionals staying at Shree Ram PG on Nagalpur Road, Mehsana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-sky-100 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-sky-400/40 mb-3 sm:mb-4" />

                <div className="flex items-center space-x-1 mb-3 sm:mb-4 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-normal mb-6 sm:mb-8 italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-4 border-t border-slate-100 pt-5 sm:pt-6">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-sky-200 shrink-0"
                />
                <div>
                  <div className="flex items-center space-x-1">
                    <h4 className="font-outfit font-bold text-slate-900 text-sm sm:text-base">{rev.name}</h4>
                    <CheckCircle className="w-4 h-4 text-sky-500 fill-sky-100 shrink-0" />
                  </div>
                  <p className="text-xs text-sky-600 font-semibold">{rev.role}</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono">{rev.collegeOrCompany}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
