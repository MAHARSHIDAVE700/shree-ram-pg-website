import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { PROPERTY_DETAILS } from '../data/propertyData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ROOMS', href: '#rooms' },
    { label: 'LIFESTYLE', href: '#lifestyle' },
    { label: 'AMENITIES', href: '#amenities' },
    { label: 'LOCATION', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-sky-100 py-3 shadow-md'
          : 'bg-gradient-to-b from-white/90 via-white/50 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500 text-white font-outfit font-extrabold text-base sm:text-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            SR
          </div>
          <div>
            <span className="font-outfit text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 block leading-none">
              {PROPERTY_DETAILS.name}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-wider text-sky-600 font-semibold uppercase block mt-1">
              MEHSANA · GUJARAT
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-sky-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={`tel:${PROPERTY_DETAILS.phone}`}
            className="flex items-center space-x-2 text-slate-600 hover:text-sky-600 text-xs font-semibold tracking-wider transition-colors px-3 py-2"
          >
            <Phone className="w-4 h-4 text-sky-500" />
            <span>{PROPERTY_DETAILS.phone}</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="px-6 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-outfit font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 min-h-[44px]"
          >
            <Calendar className="w-4 h-4" />
            <span>BOOK A VISIT</span>
          </button>
        </div>

        {/* Mobile Hamburger & Quick CTA */}
        <div className="flex items-center space-x-2 md:hidden">
          <button
            onClick={onOpenBooking}
            className="px-3.5 py-2 rounded-full bg-sky-500 text-white font-outfit font-bold text-xs tracking-wider uppercase shadow min-h-[40px] flex items-center justify-center"
          >
            Book
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-[60px] inset-x-0 bottom-0 bg-white/98 backdrop-blur-2xl px-6 py-8 flex flex-col justify-between overflow-y-auto z-40">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-outfit font-extrabold uppercase tracking-wider text-slate-800 hover:text-sky-600 py-3 border-b border-slate-100 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-sky-400 text-sm">→</span>
              </a>
            ))}

            <a
              href={`tel:${PROPERTY_DETAILS.phone}`}
              className="flex items-center space-x-3 text-slate-700 font-bold text-sm py-4 border-b border-slate-100"
            >
              <div className="w-9 h-9 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <span>{PROPERTY_DETAILS.phone}</span>
            </a>
          </div>

          <div className="pt-6 pb-8">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-4 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-outfit font-extrabold text-sm uppercase tracking-widest text-center shadow-lg flex items-center justify-center space-x-2 min-h-[48px]"
            >
              <Calendar className="w-4 h-4" />
              <span>SCHEDULE A VISIT</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
