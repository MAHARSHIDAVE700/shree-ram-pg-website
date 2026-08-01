import React from 'react';
import { PROPERTY_DETAILS } from '../data/propertyData';
import { ShieldCheck, Sparkles, Coffee, Cpu } from 'lucide-react';

export const Intro: React.FC = () => {
  const highlights = [
    {
      icon: Cpu,
      title: "Smart Infrastructure",
      desc: "High-speed fiber connectivity, app-driven services, and digital access control in every suite.",
    },
    {
      icon: Coffee,
      title: "Curated Hospitality",
      desc: "Chef-prepared daily meals, high tea, daily room service, and 5-star linen care.",
    },
    {
      icon: Sparkles,
      title: "Designed Comfort",
      desc: "Acoustic soundproofing, orthopedic beds, climate AC, and ergonomic private study spaces.",
    },
    {
      icon: ShieldCheck,
      title: "Uncompromised Safety",
      desc: "24/7 biometric security, female-first security protocols, and emergency medical assistance.",
    },
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0E0D12] text-stone-100 border-t border-amber-500/10 overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Tag */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-px bg-amber-400" />
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-amber-400">
            01 / PHILOSOPHY
          </span>
        </div>

        {/* Main Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-stone-100 leading-tight">
              More than a room.{' '}
              <span className="italic font-normal text-amber-300 block sm:inline">
                It's your everyday space.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-stone-400 text-base leading-relaxed font-light border-l border-amber-500/30 pl-6">
              {PROPERTY_DETAILS.introSubtext}
            </p>
          </div>
        </div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-2xl bg-stone-900/40 border border-stone-800 hover:border-amber-500/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-100 mb-3 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-400 text-xs leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
