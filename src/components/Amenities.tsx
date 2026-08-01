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
    <section id="amenities" className="py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 mb-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-emerald-600">
              CAMPUS FACILITIES & COMFORT
            </span>
          </div>
          <h2 className="font-outfit text-4xl sm:text-6xl font-black text-slate-900 mb-4">
            Interactive Amenity Grid
          </h2>
          <p className="text-slate-600 text-sm font-medium">
            Click or hover over any amenity below to reveal facility details and real campus photos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Interactive Floating Icon Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {AMENITIES_DATA.map((amenity) => {
              const IconComponent = iconMap[amenity.icon] || Check;
              const isActive = activeAmenityId === amenity.id;

              return (
                <button
                  key={amenity.id}
                  onClick={() => setActiveAmenityId(amenity.id)}
                  onMouseEnter={() => setActiveAmenityId(amenity.id)}
                  className={`p-5 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between h-36 ${
                    isActive
                      ? 'bg-sky-500 text-white border-sky-500 shadow-xl shadow-sky-500/25 scale-105 z-10'
                      : 'bg-white text-slate-800 border-slate-200/80 hover:border-sky-300 hover:bg-sky-50/50 shadow-sm'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform ${
                      isActive ? 'bg-white/20 text-white scale-110' : 'bg-sky-100 text-sky-600'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${
                        isActive ? 'text-sky-100' : 'text-slate-600'
                      }`}
                    >
                      {amenity.category}
                    </span>
                    <h4 className="font-outfit font-bold text-sm leading-snug">{amenity.title}</h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Photo & Detail Showcase */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-sky-100 p-8 shadow-xl relative overflow-hidden transition-all duration-500">
              {/* Feature Image */}
              <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-slate-100">
                <img
                  key={selectedAmenity.id}
                  src={selectedAmenity.image}
                  alt={selectedAmenity.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest bg-sky-500 px-3 py-1 rounded-full shadow">
                    CONFIRMED FACILITY
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-outfit text-2xl font-extrabold text-slate-900 mb-2">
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
