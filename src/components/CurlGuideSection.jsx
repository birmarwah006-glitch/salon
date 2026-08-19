import React, { useState } from 'react';
import { HelpCircle, CheckCircle, Sparkles, ArrowRight } from 'lucide-react';

export default function CurlGuideSection({ onOpenBooking }) {
  const [selectedType, setSelectedType] = useState('Type3');

  const curlTypes = [
    {
      id: 'Type2',
      label: 'Type 2 Waves',
      sublabel: '2A • 2B • 2C',
      title: 'Natural S-Pattern Waves',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      characteristics: [
        'Fine to medium S-shape bend',
        'Can easily be weighed down by heavy butter or oils',
        'Prone to root flatness and humidity frizz'
      ],
      recommendation: 'Aesthera Light Wave Sculpt + Flaxseed Gel Diffuse Styling',
      suggestedService: 'Wave Enhancement & Glaze',
      careTip: 'Use lightweight water-based leave-in conditioners and diffuse on low heat for maximum volume at the root.'
    },
    {
      id: 'Type3',
      label: 'Type 3 Curls',
      sublabel: '3A • 3B • 3C',
      title: 'Springy Spiral Ringlets',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      characteristics: [
        'Defined corkscrew spirals and springy ringlets',
        'Medium to thick density with high bounce factor',
        'Requires balanced protein & moisture to maintain shape'
      ],
      recommendation: 'DevaCut / Signature Dry Sculpt + Steam Hydration Surge',
      suggestedService: 'Aesthera Signature Dry Curl Sculpt',
      careTip: 'Apply products to soaking wet hair using squish-to-condish technique to lock in moisture before diffusing.'
    },
    {
      id: 'Type4',
      label: 'Type 4 Coils',
      sublabel: '4A • 4B • 4C',
      title: 'Tight Zig-Zag & Micro Coils',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
      characteristics: [
        'Compact zig-zag pattern with high shrinkage (up to 75%)',
        'Delicate cuticle layer needing intensive moisture sealants',
        'Thrives with protective dry cutting and scalp steam'
      ],
      recommendation: 'Rëzo Dry Cut + Royal Botanical Steam & Scalp Exfoliation',
      suggestedService: 'Royal Organic Steam & Scalp Detox',
      careTip: 'Layer rich mango butter or babassu oil over hydrating leave-ins to preserve coil length and prevent breakage.'
    }
  ];

  const current = curlTypes.find(t => t.id === selectedType) || curlTypes[1];

  return (
    <section id="curl-guide" className="py-24 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5E5E1] text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Interactive Diagnostic Tool</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Find Your <span className="italic font-normal">Curl Pattern & Ritual</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Select your curl category below to discover customized treatment advice from Aesthera master stylists.
          </p>

          {/* Type Selectors */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-8">
            {curlTypes.map((t) => {
              const isSelected = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className={`p-4 rounded-2xl transition-all duration-300 flex flex-col items-center justify-center border ${
                    isSelected
                      ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-xl scale-105 font-bold'
                      : 'bg-white text-[#5A1C22] border-[#E8D2CC] hover:bg-[#E5B8BC]'
                  }`}
                >
                  <span className="font-serif text-lg sm:text-xl font-bold">{t.label}</span>
                  <span className={`text-[10px] mt-1 ${isSelected ? 'text-[#FBF0ED]/80' : 'text-[#5A1C22]/70'}`}>
                    {t.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card */}
        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-[#E8D2CC] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden h-80 sm:h-96 border border-[#E8D2CC] shadow-2xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/90 backdrop-blur-md rounded-xl border border-[#E8D2CC]">
                  <span className="text-xs text-[#5A1C22] font-bold uppercase tracking-wider">{current.label}</span>
                  <h4 className="font-serif text-lg font-bold text-[#5A1C22]">{current.title}</h4>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22] mb-4">
                Diagnostic & Recommended Care
              </h3>

              <div className="space-y-2 mb-6">
                <div className="text-xs text-[#5A1C22] font-semibold tracking-wider uppercase mb-2">Key Hair Characteristics:</div>
                {current.characteristics.map((c, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#5A1C22]/90">
                    <CheckCircle className="w-4 h-4 text-[#5A1C22] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#FBF0ED] p-4 rounded-2xl border border-[#E8D2CC] mb-6">
                <div className="text-xs text-[#5A1C22] font-bold mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Master Stylist Pro Tip:
                </div>
                <p className="text-xs sm:text-sm text-[#5A1C22]/80 leading-relaxed font-light">
                  {current.careTip}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#F5E5E1] border border-[#E8D2CC]">
                <div>
                  <div className="text-[10px] text-[#5A1C22] uppercase font-semibold">Recommended Aesthera Service:</div>
                  <div className="font-serif text-base font-bold text-[#5A1C22]">{current.suggestedService}</div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="px-6 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs tracking-wide transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Book This Ritual</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
