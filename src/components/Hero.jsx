import React from 'react';
import { Calendar, ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#5A1C22]">
      
      {/* Full Bleed Background Photo of 3 Curly Hair Ladies */}
      <div className="absolute inset-0 z-0">
        <img
          src="/aesthera_trio_curls.png"
          alt="Aesthera Luxurious Curly Hair Salon"
          className="w-full h-full object-cover object-center transform scale-105"
        />
        {/* Soft Dark Overlay for Crisp Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 sm:pt-44 pb-20 w-full flex-grow flex flex-col justify-center items-start text-left">
        
        <div className="max-w-2xl">
          {/* Main Luxury Title - Exact Match to Screenshot */}
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-white tracking-tight leading-[1.05] mb-6">
            Luxurious <br />
            Hair Salon
          </h1>

          {/* Subtext Paragraph */}
          <p className="text-base sm:text-xl text-white/90 font-light leading-relaxed mb-8 max-w-xl">
            Discover the art of natural curls and custom dry sculpting at <strong className="font-semibold text-white">Aesthera</strong>. Our premium organic curl treatments offer breathtaking volume, hydration, and definition that blend flawlessly with your natural texture.
          </p>

          {/* Explore Pill Button - Exact Match to Screenshot */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-semibold text-sm tracking-wide shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Explore
            </button>

            <a
              href="#orbital-work"
              className="px-8 py-3.5 rounded-full border border-white/40 hover:border-white text-white font-light text-sm tracking-wide transition-all backdrop-blur-sm"
            >
              View 3D Work Wheel
            </a>
          </div>
        </div>

      </div>

      {/* SVG WAVY CURVE MASK DIVIDER - Exact Match to Screenshot 2! */}
      <div className="relative z-20 w-full overflow-hidden leading-none -mb-1">
        <svg
          className="relative block w-full h-24 sm:h-36 lg:h-44 text-[#FBF0ED]"
          viewBox="0 0 1440 240"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,160 C320,260 480,40 800,180 C1120,320 1280,60 1440,160 L1440,240 L0,240 Z"></path>
        </svg>
      </div>

    </section>
  );
}
