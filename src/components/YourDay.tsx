import React, { useState } from 'react';
import { YOUR_DAY_TIMELINE } from '../data/propertyData';
import { Clock, ArrowRight } from 'lucide-react';

export const YourDay: React.FC = () => {
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const activeSlot = YOUR_DAY_TIMELINE[activeSlotIndex] || YOUR_DAY_TIMELINE[0];

  return (
    <section id="lifestyle" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-3 sm:mb-4">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-sky-600">
              DAILY STUDENT ROUTINE
            </span>
          </div>
          <h2 className="font-outfit text-fluid-h2 font-black text-slate-900 mb-3 sm:mb-4 leading-tight">
            YOUR DAY AT SHREE RAM PG
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed max-w-xl mx-auto">
            From morning sunshine to peaceful night rest — experience a structured, balanced daily routine.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Timeline Selector */}
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
            {YOUR_DAY_TIMELINE.map((slot, idx) => {
              const isActive = activeSlotIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveSlotIndex(idx)}
                  className={`p-3.5 sm:p-5 rounded-xl sm:rounded-2xl cursor-pointer border transition-all duration-300 flex items-center justify-between min-h-[52px] ${
                    isActive
                      ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-500/20 translate-x-1 sm:translate-x-2'
                      : 'bg-white text-slate-800 border-slate-200/80 hover:bg-sky-50/50 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center space-x-3 sm:space-x-4 min-w-0">
                    <div
                      className={`px-2.5 py-1 rounded-lg sm:rounded-xl font-mono text-[10px] sm:text-xs font-bold border shrink-0 ${
                        isActive ? 'bg-white/20 text-white border-white/40' : 'bg-sky-100 text-sky-700 border-sky-200'
                      }`}
                    >
                      {slot.time}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-outfit font-black text-base sm:text-lg tracking-tight truncate">{slot.title}</h4>
                      <p className={`text-[11px] sm:text-xs truncate ${isActive ? 'text-sky-100' : 'text-slate-500 font-medium'}`}>
                        {slot.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform ${
                      isActive ? 'text-white translate-x-1' : 'text-slate-400'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Timeline Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-sky-100 p-5 sm:p-8 shadow-xl sm:shadow-2xl relative overflow-hidden transition-all duration-500">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl sm:rounded-2xl overflow-hidden mb-4 sm:mb-6 bg-slate-100 border border-slate-100">
                <img
                  key={activeSlot.title}
                  src={activeSlot.image}
                  alt={activeSlot.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-3 py-1 rounded-full bg-sky-500 text-white text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider shadow">
                    {activeSlot.tag}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-sky-600 font-mono text-[10px] sm:text-xs font-bold mb-2">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>{activeSlot.time} SCHEDULING</span>
              </div>

              <h3 className="font-outfit text-xl sm:text-3xl font-black text-slate-900 mb-2 leading-tight">
                {activeSlot.title} — {activeSlot.subtitle}
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                {activeSlot.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
