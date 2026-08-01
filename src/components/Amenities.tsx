import React, { useState } from 'react';
import { AMENITIES_DATA, Amenity } from '../data/propertyData';
import {
  Wifi,
  Wind,
  Utensils,
  BookOpen,
  Shirt,
  ShieldCheck,
  Zap,
  Tv,
  Check,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wifi,
  Wind,
  Utensils,
  BookOpen,
  Shirt,
  ShieldCheck,
  Zap,
  Tv,
};

export const Amenities: React.FC = () => {
  const [activeAmenityId, setActiveAmenityId] = useState<string>(AMENITIES_DATA[0].id);

  const selectedAmenity: Amenity =
    AMENITIES_DATA.find((a) => a.id === activeAmenityId) || AMENITIES_DATA[0];

  return (
    <section id="amenities" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 mb-3 sm:mb-4">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-emerald-600">
              CAMPUS FACILITIES & COMFORT
            </span>
          </div>
          <h2 className="font-outfit text-fluid-h2 font-black text-slate-900 mb-3 sm:mb-4 leading-tight">
            Interactive Amenity Grid
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed max-w-xl mx-auto">
            Tap or hover over any amenity below to reveal facility details and real campus photos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Icon Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {AMENITIES_DATA.map((amenity) => {
              const IconComponent = iconMap[amenity.icon] || Check;
              const isActive = activeAmenityId === amenity.id;

              return (
                <button
                  key={amenity.id}
                  onClick={() => setActiveAmenityId(amenity.id)}
                  onMouseEnter={() => setActiveAmenityId(amenity.id)}
                  className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between h-32 sm:h-36 min-h-[44px] ${
                    isActive
                      ? 'bg-sky-500 text-white border-sky-500 shadow-lg shadow-sky-500/25 scale-102 sm:scale-105 z-10'
                      : 'bg-white text-slate-800 border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/50 shadow-sm'
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center transition-transform shrink-0 ${
                      isActive ? 'bg-white/20 text-white scale-105 sm:scale-110' : 'bg-sky-100 text-sky-600'
                    }`}
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div>
                    <span
                      className={`text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider block ${
                        isActive ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {amenity.category}
                    </span>
                    <h4 className="font-outfit font-bold text-xs sm:text-sm leading-snug truncate">{amenity.title}</h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Photo & Detail Showcase */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-sky-100 p-5 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-500">
              {/* Feature Image */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden mb-4 sm:mb-6 bg-slate-100 border border-slate-100">
                <img
                  key={selectedAmenity.id}
                  src={selectedAmenity.image}
                  alt={selectedAmenity.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                <div className="absolute bottom-3 left-3 sm:left-4 text-white">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-sky-500 px-3 py-1 rounded-full shadow">
                    CONFIRMED FACILITY
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-outfit text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                {selectedAmenity.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                {selectedAmenity.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
