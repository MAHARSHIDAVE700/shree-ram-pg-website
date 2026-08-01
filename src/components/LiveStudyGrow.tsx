import React from 'react';
import { Smile, Target, BookOpen } from 'lucide-react';

export const LiveStudyGrow: React.FC = () => {
  return (
    <section id="live-study-grow" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative overflow-hidden border-t border-sky-100">
      {/* Soft Background Accent Circles */}
      <div className="absolute top-10 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-sky-200/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-emerald-200/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Subtitle tag */}
        <div className="flex items-center space-x-3 mb-8 sm:mb-10 justify-center">
          <span className="h-px w-6 sm:w-10 bg-sky-400" />
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-sky-600">
            THE SHREE RAM PG LIFESTYLE
          </span>
          <span className="h-px w-6 sm:w-10 bg-sky-400" />
        </div>

        {/* Words Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 my-8 sm:my-12 text-center">
          {/* Word 1: LIVE */}
          <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border border-sky-100 shadow-xl shadow-sky-500/5 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-xl sm:rounded-2xl bg-sky-100 border border-sky-300 text-sky-600 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <Smile className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h2 className="font-outfit text-5xl sm:text-7xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4 group-hover:text-sky-600 transition-colors">
              LIVE.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
              Clean, ventilated single and sharing rooms with attached washrooms, comfortable bedding, and daily housekeeping.
            </p>
          </div>

          {/* Word 2: STUDY */}
          <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border border-emerald-100 shadow-xl shadow-emerald-500/5 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-xl sm:rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h2 className="font-outfit text-5xl sm:text-7xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4 group-hover:text-emerald-600 transition-colors">
              STUDY.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
              Quiet study spaces equipped with 24/7 high-speed fiber Wi-Fi, desk sockets, and peaceful exam prep environments.
            </p>
          </div>

          {/* Word 3: GROW */}
          <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border border-amber-100 shadow-xl shadow-amber-500/5 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-xl sm:rounded-2xl bg-amber-100 border border-amber-300 text-amber-600 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h2 className="font-outfit text-5xl sm:text-7xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4 group-hover:text-amber-600 transition-colors">
              GROW.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
              Build lifelong student friendships, enjoy healthy fresh meals daily, and thrive in a safe Mehsana location.
            </p>
          </div>
        </div>

        {/* Location Banner */}
        <div className="mt-10 sm:mt-16 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-sky-500 to-sky-600 text-white text-center shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-sky-200 block mb-1">
              PRIME LOCATION IN MEHSANA
            </span>
            <h3 className="font-outfit text-xl sm:text-2xl font-bold">
              Situated on Nagalpur Road, Mehsana, Gujarat
            </h3>
          </div>

          <a
            href="#location"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-sky-700 font-outfit font-bold text-xs uppercase tracking-wider hover:bg-sky-50 transition-colors shrink-0 shadow-md min-h-[44px] flex items-center justify-center"
          >
            VIEW LOCATION MAP
          </a>
        </div>
      </div>
    </section>
  );
};
