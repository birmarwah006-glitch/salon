import React, { useState, useEffect } from 'react';
import { Sliders, ArrowRight } from 'lucide-react';
import { getCMSData, subscribeCMS, getWhatsAppBookingLink } from '../services/cmsService';

export default function CurvedWorkList() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [transformations, setTransformations] = useState([
    {
      id: 'trans-01',
      title: 'Artist Reference Portfolio 01',
      beforeImage: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
      afterImage: '/assets/artist/artist-reference-01.png',
      description: 'Precision dry sculpting technique celebrating natural hair volume and soft framing.'
    },
    {
      id: 'trans-02',
      title: 'Artist Reference Portfolio 02',
      beforeImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
      afterImage: '/assets/artist/artist-reference-02.png',
      description: 'Moisture-lock hydration and crown shape definition.'
    },
    {
      id: 'trans-03',
      title: 'Artist Reference Portfolio 03',
      beforeImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
      afterImage: '/assets/artist/artist-reference-03.png',
      description: 'Botanical steam therapy finish enhancing natural shine and spring.'
    },
    {
      id: 'trans-04',
      title: 'Artist Reference Portfolio 04',
      beforeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      afterImage: '/assets/artist/artist-reference-04.png',
      description: 'Custom botanical gloss and texture sculpting.'
    }
  ]);

  useEffect(() => {
    let isMounted = true;
    getCMSData().then(data => {
      if (isMounted && data.transformations?.length > 0) {
        const enabled = data.transformations.filter(t => t.enabled !== false);
        if (enabled.length > 0) setTransformations(enabled);
      }
    });

    const unsub = subscribeCMS(data => {
      if (isMounted && data.transformations?.length > 0) {
        const enabled = data.transformations.filter(t => t.enabled !== false);
        if (enabled.length > 0) setTransformations(enabled);
      }
    });

    return () => {
      isMounted = false;
      unsub();
    };
  }, []);

  const current = transformations[selectedIdx] || transformations[0];

  const handleBookConsultation = () => {
    const msg = `Hi AESTHERA, I would like to book a consultation session for style: ${current.title}`;
    window.open(getWhatsAppBookingLink(msg), '_blank');
  };

  return (
    <section id="curved-showcase" className="py-24 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5E5E1] text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-3 border border-[#E8D2CC]">
              <Sliders className="w-3.5 h-3.5" />
              <span>Before & After Transformations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight">
              Curved Artist <span className="italic font-normal">Gallery</span>
            </h2>
          </div>
          <p className="text-sm text-[#5A1C22]/80 max-w-md font-light">
            Select any artist transformation from the curved sidebar menu to view before & after hair sculpting photography.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Curved Arc Sidebar Menu */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative p-2 sm:p-4 rounded-3xl bg-white border border-[#E8D2CC] shadow-2xl">
              
              <div className="text-xs text-[#5A1C22] font-semibold tracking-wider uppercase px-4 py-2 mb-2 flex items-center justify-between">
                <span>Transformations</span>
                <span className="text-[10px] text-[#5A1C22]/70">({transformations.length} Items)</span>
              </div>

              {/* Curved Arc Items List */}
              <div className="space-y-3 relative">
                {transformations.map((item, idx) => {
                  const isSelected = selectedIdx === idx;
                  const curveOffset = Math.sin((idx / Math.max(1, transformations.length - 1)) * Math.PI) * 16;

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
                            src={item.afterImage || item.beforeImage}
                            alt={item.title}
                            className="w-full h-full object-cover rounded-lg"
                            onError={(e) => {
                              if (item.beforeImage) e.currentTarget.src = item.beforeImage;
                            }}
                          />
                        </div>

                        <div>
                          <div className={`font-serif text-base font-bold ${
                            isSelected ? 'text-[#FBF0ED]' : 'text-[#5A1C22]'
                          }`}>
                            {item.title}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Before & After Slider */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-3xl bg-white p-6 sm:p-8 border border-[#E8D2CC] shadow-2xl flex flex-col justify-between">
              
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E8D2CC]">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22]">
                      {current.title}
                    </h3>
                  </div>
                </div>

                {/* Interactive Slider */}
                <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden select-none mb-6 border border-[#E8D2CC]">
                  <img
                    src={current.afterImage}
                    alt="Styling Result (After)"
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      if (current.beforeImage) e.currentTarget.src = current.beforeImage;
                    }}
                  />

                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img
                      src={current.beforeImage}
                      alt="Before Styling"
                      className="absolute inset-0 w-full h-full object-cover grayscale max-w-none"
                      style={{ width: '100%', height: '100%' }}
                    />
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

                {current.description && (
                  <p className="text-xs sm:text-sm text-[#5A1C22]/90 leading-relaxed font-light mb-6 bg-[#FBF0ED] p-4 rounded-2xl border border-[#E8D2CC]">
                    {current.description}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#E8D2CC] flex items-center justify-between">
                <button
                  onClick={handleBookConsultation}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E5B8BC] hover:bg-[#DAA4AA] text-[#5A1C22] font-bold text-xs tracking-wide transition-all shadow-md"
                >
                  <span>Book Consultation on WhatsApp</span>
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
