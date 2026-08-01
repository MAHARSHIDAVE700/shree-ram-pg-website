import React from 'react';
import { Users, Tv, Gamepad2, Coffee } from 'lucide-react';

export const CommonArea: React.FC = () => {
  const highlights = [
    { icon: Tv, title: 'TV & Movie Lounges', desc: 'Watch sports matches and movies together' },
    { icon: Coffee, title: 'Tea & Coffee Corner', desc: 'Fresh hot chai and coffee station' },
    { icon: Gamepad2, title: 'Board Games & Fun', desc: 'Chess, carrom, and casual gaming zone' },
    { icon: Users, title: 'Student Community', desc: 'Friendly campus atmosphere and long-term bonds' },
  ];

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7] text-slate-900 relative border-t border-sky-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-sky-600">
                04 / STUDENT COMMON SPACE
              </span>
            </div>

            <h2 className="font-outfit text-4xl sm:text-6xl font-black text-slate-900 leading-tight mb-6">
              SPACE TO <span className="text-sky-600">CONNECT.</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed mb-8">
              A warm, open student lounge at Shree Ram PG designed to help you relax after classes, share meals, and build lasting friendships with peers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200/80 pt-6">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="p-2.5 rounded-xl bg-sky-100 text-sky-600 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-sm text-slate-900">{h.title}</h4>
                      <p className="text-xs text-slate-500 font-medium">{h.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-sky-100 shadow-2xl group bg-white p-3">
              <div className="relative h-[420px] sm:h-[500px] w-full rounded-2xl overflow-hidden">
                <img
                  src="/images/common_lounge.jpg"
                  alt="Shree Ram PG Common Room Lounge"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />

                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-sky-600 block">
                      REAL PG PHOTO
                    </span>
                    <h4 className="font-outfit text-xl font-extrabold text-slate-900">
                      Shree Ram PG Student Lounge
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
