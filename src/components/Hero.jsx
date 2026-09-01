import React, { useState, useEffect } from 'react';
import { getCMSData, subscribeCMS, getWhatsAppBookingLink } from '../services/cmsService';

export default function Hero() {
  const [heroData, setHeroData] = useState({
    heading: "Luxurious\nHair Salon",
    description: "Discover the art of natural curls and custom dry sculpting at AESTHERA. Our premium curl treatments offer volume, hydration, and definition that blend flawlessly with your natural texture.",
    image: "/assets/artist/artist-reference-01.png",
    fallbackImage: "/aesthera_trio_curls.png",
    ctaText: "Book Session",
    whatsappMessage: "Hi AESTHERA, I would like to book a salon session."
  });

  useEffect(() => {
    let isMounted = true;
    getCMSData().then(data => {
      if (isMounted && data.hero) {
        setHeroData(prev => ({ ...prev, ...data.hero }));
      }
    });

    const unsub = subscribeCMS(data => {
      if (isMounted && data.hero) {
        setHeroData(prev => ({ ...prev, ...data.hero }));
      }
    });

    return () => {
      isMounted = false;
      unsub();
    };
  }, []);

  const handleWhatsAppBooking = () => {
    const link = getWhatsAppBookingLink(heroData.whatsappMessage);
    window.open(link, '_blank');
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#5A1C22]">
      
      {/* Full Bleed Background Photo - CMS Managed */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroData.image || "/assets/artist/artist-reference-01.png"}
          alt="Aesthera Hair Salon Hero"
          className="w-full h-full object-cover object-center transform scale-105 transition-all duration-700"
          onError={(e) => {
            if (heroData.fallbackImage) {
              e.currentTarget.src = heroData.fallbackImage;
            }
          }}
        />
        {/* Soft Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 sm:pt-44 pb-20 w-full flex-grow flex flex-col justify-center items-start text-left">
        
        <div className="max-w-2xl">
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-white tracking-tight leading-[1.05] mb-6 whitespace-pre-line">
            {heroData.heading || "Luxurious\nHair Salon"}
          </h1>

          <p className="text-base sm:text-xl text-white/90 font-light leading-relaxed mb-8 max-w-xl">
            {heroData.description || "Discover the art of natural curls and custom dry sculpting at AESTHERA."}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {/* WhatsApp Booking CTA - Design 100% Intact */}
            <button
              onClick={handleWhatsAppBooking}
              className="px-8 py-3.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-semibold text-sm tracking-wide shadow-2xl transition-all duration-300 hover:scale-105"
            >
              {heroData.ctaText || "Book Session"}
            </button>

            <a
              href="#orbital-work"
              className="px-8 py-3.5 rounded-full border border-white/40 hover:border-white text-white font-light text-sm tracking-wide transition-all backdrop-blur-sm"
            >
              Work of Artist
            </a>
          </div>
        </div>

      </div>

      {/* SVG WAVY CURVE MASK DIVIDER */}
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
