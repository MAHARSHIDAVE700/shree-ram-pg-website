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
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-sky-100 py-3 shadow-md'
          : 'bg-gradient-to-b from-white/90 via-white/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-sky-500 text-white font-outfit font-extrabold text-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            SR
          </div>
          <div>
            <span className="font-outfit text-xl font-extrabold tracking-tight text-slate-900 block leading-none">
              {PROPERTY_DETAILS.name}
            </span>
            <span className="text-[10px] tracking-wider text-sky-600 font-semibold uppercase block mt-1">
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
            className="px-6 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-outfit font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>BOOK A VISIT</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center space-x-3 md:hidden">
          <button
            onClick={onOpenBooking}
            className="px-4 py-1.5 rounded-full bg-sky-500 text-white font-outfit font-bold text-xs tracking-wider uppercase shadow"
          >
            Book
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-sky-100 px-6 py-6 transition-all duration-300">
          <div className="flex flex-col space-y-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-slate-700 hover:text-sky-600 py-1.5 border-b border-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full py-3 rounded-xl bg-sky-500 text-white font-outfit font-bold text-xs uppercase tracking-widest text-center shadow-md"
          >
            BOOK A VISIT
          </button>
        </div>
      )}
    </header>
  );
};
