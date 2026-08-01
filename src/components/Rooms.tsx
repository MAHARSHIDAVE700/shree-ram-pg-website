import React, { useState } from 'react';
import { ROOMS_DATA, Room } from '../data/propertyData';
import { Bed, CheckCircle, ArrowRight } from 'lucide-react';

interface RoomsProps {
  onSelectRoomToBook: (roomName: string) => void;
}

export const Rooms: React.FC<RoomsProps> = ({ onSelectRoomToBook }) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const selectedRoom: Room = ROOMS_DATA[activeTab] || ROOMS_DATA[0];

  return (
    <section id="rooms" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-sky-200 bg-sky-50 mb-3 sm:mb-4">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-sky-600">
              ACCOMMODATION OPTIONS
            </span>
          </div>
          <h2 className="font-outfit text-fluid-h2 font-black text-slate-900 mb-3 sm:mb-4 leading-tight">
            Choose Your Room Style
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed max-w-xl mx-auto">
            Designed for students and working professionals in Mehsana. Switch tabs below to preview each suite layout.
          </p>
        </div>

        {/* Interactive Room Type Switcher Controls */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="inline-flex p-1 sm:p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-inner max-w-full overflow-x-auto scrollbar-none">
            {ROOMS_DATA.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-outfit font-extrabold text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300 shrink-0 min-h-[44px] flex items-center justify-center ${
                  activeTab === idx
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 scale-102 sm:scale-105'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {room.type}
              </button>
            ))}
          </div>
        </div>

        {/* Central Showcase Container */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-white border border-sky-100 shadow-xl sm:shadow-2xl p-5 sm:p-8 lg:p-12 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
            {/* Image Showcase */}
            <div className="lg:col-span-7 relative group">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-100">
                <img
                  key={selectedRoom.id}
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover transition-all duration-700 ease-out transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-sky-700 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider shadow">
                    {selectedRoom.availability}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-white">
                  <div className="flex items-center space-x-2">
                    <Bed className="w-4 h-4 sm:w-5 sm:h-5 text-sky-400" />
                    <span className="font-outfit font-bold text-sm sm:text-lg">{selectedRoom.type} Layout</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Information */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold text-sky-600 uppercase tracking-widest block mb-1.5 sm:mb-2">
                  {selectedRoom.tagline}
                </span>

                <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                  {selectedRoom.name}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed mb-6">
                  {selectedRoom.description}
                </p>

                {/* Features list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-6 sm:mb-8 border-t border-b border-slate-100 py-4 sm:py-6">
                  {selectedRoom.features.map((feat, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-slate-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div>
                  <span className="font-outfit text-2xl sm:text-3xl font-black text-slate-900 block leading-tight">
                    {selectedRoom.price}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-slate-500 font-mono block">
                    {selectedRoom.period}
                  </span>
                </div>

                <button
                  onClick={() => onSelectRoomToBook(selectedRoom.name)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-outfit font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 min-h-[44px]"
                >
                  <span>BOOK THIS ROOM</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
