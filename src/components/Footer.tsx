import React from 'react';
import { PROPERTY_DETAILS } from '../data/propertyData';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-600 py-12 sm:py-16 border-t border-sky-100 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand Column */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-500 text-white font-outfit font-extrabold text-base sm:text-lg flex items-center justify-center shadow">
                SR
              </div>
              <span className="font-outfit text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                {PROPERTY_DETAILS.name}
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed font-medium text-xs">
              {PROPERTY_DETAILS.tagline}. Located on {PROPERTY_DETAILS.address}, {PROPERTY_DETAILS.city}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-outfit text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 sm:mb-4">
              Explore
            </h4>
            <ul className="space-y-2 font-medium">
              <li><a href="#hero" className="hover:text-sky-600 transition-colors py-1 inline-block">3D Walkthrough</a></li>
              <li><a href="#rooms" className="hover:text-sky-600 transition-colors py-1 inline-block">Rooms & Suites</a></li>
              <li><a href="#amenities" className="hover:text-sky-600 transition-colors py-1 inline-block">Campus Amenities</a></li>
              <li><a href="#lifestyle" className="hover:text-sky-600 transition-colors py-1 inline-block">Your Day Routine</a></li>
              <li><a href="#dining" className="hover:text-sky-600 transition-colors py-1 inline-block">Fresh Meals</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-outfit text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 sm:mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2.5 font-mono text-[11px] sm:text-xs">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-sky-500 shrink-0" />
                <span>{PROPERTY_DETAILS.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="truncate">{PROPERTY_DETAILS.email}</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <span className="font-sans text-slate-600">{PROPERTY_DETAILS.address}, {PROPERTY_DETAILS.city}</span>
              </li>
            </ul>
          </div>

          {/* Location Info */}
          <div>
            <h4 className="font-outfit text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 sm:mb-4">
              Residence Info
            </h4>
            <p className="text-slate-500 leading-relaxed font-medium mb-3 text-xs">
              Single, Double & Triple sharing accommodation for students and young working professionals.
            </p>
            <span className="inline-block px-3 py-1 rounded bg-sky-50 border border-sky-200 text-[10px] font-mono text-sky-700 font-bold">
              Mehsana, Gujarat, India
            </span>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 font-mono text-[10px] sm:text-[11px] gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {PROPERTY_DETAILS.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6">
            <a href="#hero" className="hover:text-sky-600 py-1">Privacy Policy</a>
            <a href="#hero" className="hover:text-sky-600 py-1">Terms of Stay</a>
            <a href="#hero" className="hover:text-sky-600 py-1">House Rules</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
