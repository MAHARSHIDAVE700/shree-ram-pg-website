import React from 'react';
import { Utensils, CheckCircle, ShieldCheck } from 'lucide-react';

export const Food: React.FC = () => {
  const mealHighlights = [
    'Freshly prepared Gujarati & Indian thali meals daily',
    'Spotless hygienic dining area & clean kitchen',
    'Nutritious breakfast with hot tea / coffee every morning',
    'Filtered RO drinking water available 24/7',
  ];

  return (
    <section id="dining" className="py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-amber-200 bg-amber-50 mb-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-amber-600">
                06 / DAILY MEALS & DINING
              </span>
            </div>

            <h2 className="font-outfit text-4xl sm:text-6xl font-black text-slate-900 leading-tight mb-6">
              GOOD FOOD. <br />
              <span className="text-amber-500">GOOD DAYS.</span>
            </h2>

            <p className="text-slate-600 text-sm font-medium leading-relaxed mb-8">
              At Shree Ram PG, we serve clean, home-style cooked meals to ensure you get healthy nutrition every single day without having to order outside food.
            </p>

            <div className="space-y-3 mb-8">
              {mealHighlights.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                  <CheckCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-sky-100 shadow-2xl group bg-white p-3">
              <div className="relative h-[440px] w-full rounded-2xl overflow-hidden">
                <img
                  src="/images/dining.jpg"
                  alt="Shree Ram PG Meal Presentation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-60" />

                <div className="absolute top-4 left-4 flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow text-emerald-600 font-mono text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>REAL MEAL PHOTO · HYGIENIC KITCHEN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
