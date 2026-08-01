import React from 'react';
import { BookOpen, Wifi, Shield, Sun } from 'lucide-react';

export const Lifestyle: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Dedicated Study Tables',
      desc: 'Individual reading lights and comfortable chairs in every study corner.',
    },
    {
      icon: Wifi,
      title: 'Seamless High-Speed Wi-Fi',
      desc: 'Buffer-free streaming for video lectures and online exams.',
    },
    {
      icon: Shield,
      title: 'Zero-Distraction Environment',
      desc: 'Quiet rules enforced during peak exam seasons.',
    },
    {
      icon: Sun,
      title: 'Natural Ventilation',
      desc: 'Bright sunlit rooms with large windows for natural airflow.',
    },
  ];

  return (
    <section id="study" className="py-28 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden border border-sky-100 shadow-2xl group bg-white p-3">
              <div className="relative h-[450px] w-full rounded-2xl overflow-hidden">
                <img
                  src="/images/study_space.jpg"
                  alt="Shree Ram PG Quiet Study Lounge"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow text-sky-600 font-mono text-xs font-bold uppercase">
                    REAL PG PHOTO
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Text */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-sky-600">
                05 / ACADEMIC ENVIRONMENT
              </span>
            </div>

            <h2 className="font-outfit text-4xl sm:text-6xl font-black text-slate-900 leading-tight mb-6">
              FOCUS WHEN <span className="text-sky-600">IT MATTERS.</span>
            </h2>

            <p className="text-slate-600 text-sm font-medium leading-relaxed mb-8">
              We know academic success is your top priority. Our quiet study zone at Shree Ram PG provides the peaceful environment you need to prepare for competitive exams and university tests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="p-5 rounded-2xl bg-white border border-sky-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-outfit font-bold text-slate-900 text-base mb-1">{f.title}</h4>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
