import React, { useState } from 'react';
import { HelpCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppBookingLink } from '../services/cmsService';

export default function CurlGuideSection() {
  const [selectedType, setSelectedType] = useState('3b');

  const curlCategories = [
    {
      id: '2a',
      type: 'Type 2A',
      title: 'Fine S-Wave',
      image: '/assets/curl-types/2a.jpg',
      characteristics: ['Fine, subtle S-wave texture', 'Prone to root flatness', 'Lightweight moisture needs']
    },
    {
      id: '2b',
      type: 'Type 2B',
      title: 'Defined S-Wave',
      image: '/assets/curl-types/2b.jpg',
      characteristics: ['Defined S-shaped waves starting mid-shaft', 'Slight humidity frizz', 'Needs root volume lift']
    },
    {
      id: '2c',
      type: 'Type 2C',
      title: 'Deep S-Wave',
      image: '/assets/curl-types/2c.jpg',
      characteristics: ['Deep, defined S-waves with occasional ringlets', 'Higher volume density', 'Needs frizz protection']
    },
    {
      id: '3a',
      type: 'Type 3A',
      title: 'Loose Spirals',
      image: '/assets/curl-types/3a.jpg',
      characteristics: ['Large, loose spiral ringlets', 'Shiny, bouncy texture', 'Balanced moisture needs']
    },
    {
      id: '3b',
      type: 'Type 3B',
      title: 'Springy Spirals',
      image: '/assets/curl-types/3b.jpg',
      characteristics: ['Springy ringlets with corkscrew volume', 'Prone to dryness', 'Requires squish-to-condish hydration']
    },
    {
      id: '3c',
      type: 'Type 3C',
      title: 'Tight Corkscrews',
      image: '/assets/curl-types/3c.jpg',
      characteristics: ['Tight pencil-width corkscrew ringlets', 'High volume & bounce', 'Needs deep moisture sealant']
    },
    {
      id: '4a',
      type: 'Type 4A',
      title: 'Defined S-Coils',
      image: '/assets/curl-types/4a.jpg',
      characteristics: ['Dense, defined S-pattern micro-coils', 'High moisture retention needs', 'Responds well to steam']
    },
    {
      id: '4b',
      type: 'Type 4B',
      title: 'Z-Pattern Coils',
      image: '/assets/curl-types/4b.jpg',
      characteristics: ['Sharp Z-pattern angles with high shrinkage', 'Delicate cuticle layer', 'Loves botanical butter sealants']
    },
    {
      id: '4c',
      type: 'Type 4C',
      title: 'Compact Micro-Coils',
      image: '/assets/curl-types/4c.jpg',
      characteristics: ['Tightest micro-coil density with up to 75% shrinkage', 'Maximum fragile beauty', 'Thrives with steam detox']
    }
  ];

  const current = curlCategories.find(t => t.id === selectedType) || curlCategories[4];

  const handleBookConsultation = () => {
    const msg = `Hi AESTHERA, I would like to book a curl consultation for ${current.type} (${current.title}).`;
    window.open(getWhatsAppBookingLink(msg), '_blank');
  };

  return (
    <section id="curl-guide" className="py-24 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5E5E1] text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Curl Pattern Guide</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Curl Types <span className="italic font-normal">Reference</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Explore the 9 distinct curl categories from 2A Waves to 4C Coils.
          </p>

          {/* 9 Category Selectors */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mt-8">
            {curlCategories.map((t) => {
              const isSelected = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                    isSelected
                      ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-md scale-105'
                      : 'bg-white text-[#5A1C22] border-[#E8D2CC] hover:bg-[#E5B8BC]'
                  }`}
                >
                  {t.type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card */}
        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-[#E8D2CC] shadow-2xl max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden h-72 border border-[#E8D2CC]">
                <img
                  src={current.image}
                  alt={current.type}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-xl border border-[#E8D2CC]">
                  <span className="text-xs text-[#5A1C22] font-bold uppercase tracking-wider">{current.type}</span>
                  <h4 className="font-serif text-base font-bold text-[#5A1C22]">{current.title}</h4>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-center">
              
              <h3 className="font-serif text-2xl font-bold text-[#5A1C22] mb-4">
                {current.type} — {current.title}
              </h3>

              <div className="space-y-2 mb-6">
                <div className="text-xs text-[#5A1C22] font-semibold tracking-wider uppercase mb-2">Pattern Characteristics:</div>
                {current.characteristics.map((c, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#5A1C22]/90">
                    <CheckCircle className="w-4 h-4 text-[#5A1C22] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleBookConsultation}
                className="self-start px-6 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs tracking-wide transition-all shadow-md flex items-center gap-2"
              >
                <span>Book Consultation For {current.type} on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
