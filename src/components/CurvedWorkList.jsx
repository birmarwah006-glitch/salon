import React, { useState } from 'react';
import { Sliders, ArrowRight, UserCheck, Scissors } from 'lucide-react';

export default function CurvedWorkList({ onSelectStyle }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);

  const curlyWorkList = [
    {
      id: 'curl-1',
      name: 'Natasha Rivera',
      curlType: '3C Volume Curls',
      duration: '2 hr 15 min',
      stylist: 'Elena Vance',
      service: 'Signature Dry Sculpt & Pintura Glow',
      rating: '5.0 ★',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      before: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      bio: 'Natasha came with heat-damaged 3C curls that were frizzy at the crown. We performed a botanical scalp exfoliation and dry-cut each ringlet to create a round afro-chic halo silhouette.'
    },
    {
      id: 'curl-2',
      name: 'Camila Santos',
      curlType: '4A Spirals & Coils',
      duration: '2 hr 30 min',
      stylist: 'Marcus Cole',
      service: 'Hydration Reset & Crown Shaping',
      rating: '5.0 ★',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80',
      before: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80',
      bio: 'Camila wanted bounce without losing length. Our 4A Crown Shaping technique restored coil elasticity and locked in 72 hours of deep humidity resistance.'
    },
    {
      id: 'curl-3',
      name: 'Isabella Chen',
      curlType: '2C S-Shape Waves',
      duration: '1 hr 45 min',
      stylist: 'Chloe Sterling',
      service: 'Wave Enhancement & Glaze',
      rating: '4.9 ★',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      before: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      bio: 'Isabella struggled with flat waves near her roots. We carved subtle interior layers to lift her roots and applied our flaxseed curl gel.'
    },
    {
      id: 'curl-4',
      name: 'Aisha Omar',
      curlType: '4C High Density Coils',
      duration: '3 hr 00 min',
      stylist: 'Marcus Cole',
      service: 'Royal Scalp Detox & Coil Definition',
      rating: '5.0 ★',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      bio: 'Aisha received our Royal 4C Steam Therapy treatment followed by finger-coiling technique for crisp definition and radiant shine.'
    }
  ];

  const current = curlyWorkList[selectedIdx];

  return (
    <section id="curved-showcase" className="py-24 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5E5E1] text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-3 border border-[#E8D2CC]">
              <Sliders className="w-3.5 h-3.5" />
              <span>Curved Sidebar Work Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight">
              Curved Client <span className="italic font-normal">Gallery</span>
            </h2>
          </div>
          <p className="text-sm text-[#5A1C22]/80 max-w-md font-light">
            Select any client from the curved sidebar menu to view their detailed curl profile and Before/After slider.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Curved Arc Sidebar Menu */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative p-2 sm:p-4 rounded-3xl bg-white border border-[#E8D2CC] shadow-2xl">
              
              <div className="text-xs text-[#5A1C22] font-semibold tracking-wider uppercase px-4 py-2 mb-2 flex items-center justify-between">
                <span>Featured Curly Clients</span>
                <span className="text-[10px] text-[#5A1C22]/70">({curlyWorkList.length} Profiles)</span>
              </div>

              {/* Curved Arc Items List */}
              <div className="space-y-3 relative">
                {curlyWorkList.map((item, idx) => {
                  const isSelected = selectedIdx === idx;
                  const curveOffset = Math.sin((idx / (curlyWorkList.length - 1)) * Math.PI) * 16;

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedIdx(idx)}
                      style={{ transform: `translateX(${curveOffset}px)` }}
                      className={`group cursor-pointer rounded-2xl p-3.5 transition-all duration-300 flex items-center justify-between border ${
                        isSelected
                          ? 'bg-[#5A1C22] text-[#FBF0ED] border-[#5A1C22] shadow-xl scale-[1.02]'
                          : 'bg-[#FBF0ED]/60 hover:bg-[#F5E5E1] border-[#E8D2CC] text-[#5A1C22]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        
                        <div className={`w-12 h-12 rounded-xl overflow-hidden p-0.5 border ${
                          isSelected ? 'border-white' : 'border-[#5A1C22]/20'
                        }`}>
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>

                        <div>
                          <div className={`font-serif text-base font-bold ${
                            isSelected ? 'text-[#FBF0ED]' : 'text-[#5A1C22]'
                          }`}>
                            {item.name}
                          </div>
                          <div className={`text-xs ${
                            isSelected ? 'text-[#FBF0ED]/80' : 'text-[#5A1C22]/70'
                          }`}>
                            {item.curlType} • {item.service}
                          </div>
                        </div>

                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          isSelected 
                            ? 'bg-[#E5B8BC] text-[#5A1C22]' 
                            : 'bg-white text-[#5A1C22] border border-[#E8D2CC]'
                        }`}>
                          {item.rating}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Before/After Slider */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-3xl bg-white p-6 sm:p-8 border border-[#E8D2CC] shadow-2xl flex flex-col justify-between">
              
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E8D2CC]">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-semibold text-xs">
                      {current.curlType}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22] mt-2">
                      {current.name}'s Transformation
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#5A1C22]/80">
                    <div className="flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[#5A1C22]" />
                      <span>{current.stylist}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Scissors className="w-4 h-4 text-[#5A1C22]" />
                      <span>{current.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Slider */}
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden select-none mb-6 border border-[#E8D2CC]">
                  <img
                    src={current.after}
                    alt="After Aesthera Styling"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs shadow-lg z-10">
                    AFTER
                  </span>

                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img
                      src={current.before}
                      alt="Before Styling"
                      className="absolute inset-0 w-full h-full object-cover grayscale max-w-none"
                      style={{ width: '100%', height: '100%' }}
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white text-[#5A1C22] text-xs shadow-lg font-bold">
                      BEFORE
                    </span>
                  </div>

                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#5A1C22] cursor-ew-resize z-20"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#5A1C22] text-white flex items-center justify-center shadow-xl font-bold text-xs border-2 border-white">
                      ↔
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
                  />
                </div>

                <p className="text-xs sm:text-sm text-[#5A1C22]/90 leading-relaxed font-light mb-6 bg-[#FBF0ED] p-4 rounded-2xl border border-[#E8D2CC]">
                  {current.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8D2CC] flex items-center justify-between">
                <div className="text-xs text-[#5A1C22]/80">
                  Book with <strong className="text-[#5A1C22] font-semibold">{current.stylist}</strong>
                </div>
                <button
                  onClick={() => onSelectStyle && onSelectStyle(current)}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs tracking-wide transition-all shadow-md"
                >
                  <span>Book This Style</span>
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
