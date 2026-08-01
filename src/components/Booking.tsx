import React from 'react';
import { Calendar, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { PROPERTY_DETAILS } from '../data/propertyData';

interface BookingSectionProps {
  onOpenBooking: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="contact" className="py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-br from-sky-500 via-sky-600 to-sky-700 text-white p-10 sm:p-20 text-center shadow-2xl overflow-hidden">
          {/* Subtle Decorative Sunlit Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[90px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md mb-6 border border-white/30">
              <Sparkles className="w-4 h-4 text-sunyellow-300" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-white">
                ADMISSIONS OPEN FOR NEW ACADEMIC SEASON
              </span>
            </div>

            <h2 className="font-outfit text-5xl sm:text-7xl font-black tracking-tight text-white mb-6 leading-tight">
              YOUR NEXT CHAPTER <br />
              <span className="text-sunyellow-300">STARTS HERE.</span>
            </h2>

            <p className="text-sky-100 text-sm sm:text-base font-medium leading-relaxed mb-10 max-w-xl mx-auto">
              Join the vibrant student residence community at {PROPERTY_DETAILS.name} on {PROPERTY_DETAILS.address}. Schedule a visit or contact us today!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-9 py-4 rounded-full bg-white hover:bg-sky-50 text-sky-700 font-outfit font-extrabold text-xs uppercase tracking-[0.2em] transition-all shadow-xl hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK A VISIT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${PROPERTY_DETAILS.phone}`}
                className="w-full sm:w-auto px-9 py-4 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-outfit font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>ASK ABOUT ROOMS</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
