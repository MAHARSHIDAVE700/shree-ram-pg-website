import React from 'react';
import { PROPERTY_DETAILS } from '../data/propertyData';
import { MapPin, Navigation, ExternalLink, Phone, Mail } from 'lucide-react';

export const Location: React.FC = () => {
  return (
    <section id="location" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-4">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-sky-600">
                  07 / LOCATION & CONNECTIVITY
                </span>
              </div>

              <h2 className="font-outfit text-3xl sm:text-5xl font-black text-slate-900 leading-tight mb-4 sm:mb-6">
                RIGHT WHERE YOU <br />
                <span className="text-sky-600">NEED TO BE.</span>
              </h2>

              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-sky-100 shadow-md mb-6 sm:mb-8">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-sky-100 text-sky-600 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-extrabold text-slate-900 text-base sm:text-lg">
                      {PROPERTY_DETAILS.name}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed mt-1">
                      {PROPERTY_DETAILS.address}, {PROPERTY_DETAILS.city}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-4 text-xs font-mono text-slate-600">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>{PROPERTY_DETAILS.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-sky-500 shrink-0" />
                    <span className="truncate">{PROPERTY_DETAILS.email}</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Nagalpur+Road+Mehsana+Gujarat"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-outfit font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg min-h-[48px] mb-6 lg:mb-0"
            >
              <Navigation className="w-4 h-4" />
              <span>GET DIRECTIONS ON GOOGLE MAPS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right Column Real Building Exterior Showcase */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-sky-100 shadow-2xl group bg-white p-2 sm:p-3">
              <div className="relative h-[260px] sm:h-[450px] w-full rounded-2xl overflow-hidden">
                <img
                  src="/images/exterior.jpg"
                  alt="Shree Ram PG Exterior Building Mehsana"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow text-sky-600 font-mono text-[9px] sm:text-xs font-bold uppercase">
                    REAL BUILDING PHOTO · NAGALPUR ROAD MEHSANA
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-4 sm:p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-sky-600 block">
                      SHREE RAM PG
                    </span>
                    <h4 className="font-outfit text-base sm:text-xl font-extrabold text-slate-900">
                      Nagalpur Road, Mehsana, Gujarat
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
