import React from 'react';
import { PROPERTY_DETAILS } from '../data/propertyData';

interface PreloaderProps {
  progress: number;
  isLoaded: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ progress, isLoaded }) => {
  if (isLoaded && progress >= 100) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FDFBF7] text-slate-800 transition-opacity duration-700 ease-out ${
        isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md px-8 text-center flex flex-col items-center">
        {/* Brand emblem */}
        <div className="w-16 h-16 mb-6 rounded-2xl bg-sky-500/10 border-2 border-sky-400/40 flex items-center justify-center animate-bounce shadow-md">
          <span className="font-outfit text-3xl font-extrabold text-sky-600">SR</span>
        </div>

        <h2 className="font-outfit text-3xl tracking-tight font-extrabold text-slate-900 mb-1">
          {PROPERTY_DETAILS.name}
        </h2>
        <p className="text-xs uppercase tracking-[0.2em] text-sky-600 font-semibold mb-8 font-mono">
          {PROPERTY_DETAILS.address}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-sky-100 border border-sky-200 h-2.5 rounded-full overflow-hidden mb-3 relative shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 transition-all duration-300 ease-out rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="flex items-center justify-between w-full text-xs font-mono text-slate-500">
          <span>LOADING 3D WALKTHROUGH</span>
          <span className="text-sky-600 font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
};
