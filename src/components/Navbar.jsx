import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { getWhatsAppBookingLink } from '../services/cmsService';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Work of Artist', href: '#orbital-work' },
    { name: 'Curved Showcase', href: '#curved-showcase' },
    { name: 'Custom Curl Services', href: '#services' },
    { name: 'Curl Types Guide', href: '#curl-guide' },
    { name: 'Studio Reels', href: '#reels' },
  ];

  const handleBookSession = () => {
    window.open(getWhatsAppBookingLink("Hi AESTHERA, I would like to book a salon session."), '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#5A1C22]/95 backdrop-blur-md py-3 text-white shadow-xl' 
        : 'bg-gradient-to-b from-black/60 to-transparent py-5 text-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Woman Emblem & AESTHERA Wordmark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 flex items-center justify-center">
              <img
                src="/assets/logo/aesthera-woman-logo.svg"
                alt="AESTHERA Emblem"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextSibling) {
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }
                }}
              />
              <div className="w-9 h-9 rounded-full border border-[#E8E5DC]/40 text-[#E8E5DC] hidden items-center justify-center text-[10px] font-serif uppercase tracking-tighter">
                Logo
              </div>
            </div>

            <span className="font-serif text-xl sm:text-2xl font-light tracking-widest text-[#E8E5DC] group-hover:opacity-90 transition-opacity">
              AESTHERA
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-light text-white/90 hover:text-white transition-colors relative py-1 hover:underline underline-offset-8"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Public WhatsApp Booking CTA Button - Design 100% Intact */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={handleBookSession}
              className="px-6 py-2 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-semibold text-xs tracking-wider uppercase transition-all shadow-md"
            >
              Book Session
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={handleBookSession}
              className="px-4 py-1.5 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu (Clean Public Navigation - No Admin Button) */}
        {mobileMenuOpen && (
          <div className="mt-4 rounded-2xl bg-[#5A1C22] text-[#FBF0ED] p-6 shadow-2xl border border-white/20 animate-in fade-in duration-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-light text-white hover:underline border-b border-white/10 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleBookSession();
                  }}
                  className="w-full py-3 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs uppercase shadow-md"
                >
                  Book Session on WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
