import React, { useState } from 'react';
import { Play, Instagram, X, ExternalLink } from 'lucide-react';

export default function InstaReelsCurved() {
  const [selectedReel, setSelectedReel] = useState(null);

  const reels = [
    {
      id: 'Dbz69WRut12',
      title: 'Studio Reel 01',
      url: 'https://www.instagram.com/reel/Dbz69WRut12/',
      embedUrl: 'https://www.instagram.com/reel/Dbz69WRut12/embed/',
    },
    {
      id: 'DcD5K-7K-Fo',
      title: 'Studio Reel 02',
      url: 'https://www.instagram.com/reel/DcD5K-7K-Fo/',
      embedUrl: 'https://www.instagram.com/reel/DcD5K-7K-Fo/embed/',
    },
    {
      id: 'DcDmqbPu4Wn',
      title: 'Studio Reel 03',
      url: 'https://www.instagram.com/reel/DcDmqbPu4Wn/',
      embedUrl: 'https://www.instagram.com/reel/DcDmqbPu4Wn/embed/',
    },
    {
      id: 'DafqQnxqLG7',
      title: 'Studio Reel 04',
      url: 'https://www.instagram.com/reel/DafqQnxqLG7/',
      embedUrl: 'https://www.instagram.com/reel/DafqQnxqLG7/embed/',
    }
  ];

  return (
    <section id="reels" className="py-24 relative overflow-hidden bg-[#F5E5E1] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC] shadow-sm">
            <Instagram className="w-3.5 h-3.5" />
            <span>Official Instagram Reels</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Studio <span className="italic font-normal">Reels</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Watch official Instagram Reels directly from the studio.
          </p>
        </div>

        {/* Circular Curved Layout */}
        <div className="relative">
          
          <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[350px] border border-dashed border-[#5A1C22]/20 rounded-[100%] pointer-events-none" />

          {/* 4 Vertical Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {reels.map((reel, idx) => {
              const archY = Math.sin((idx / (reels.length - 1)) * Math.PI) * -20;

              return (
                <div
                  key={reel.id}
                  onClick={() => setSelectedReel(reel)}
                  style={{ transform: `translateY(${archY}px)` }}
                  className="group relative cursor-pointer rounded-3xl overflow-hidden bg-[#5A1C22] border border-[#E8D2CC] shadow-2xl hover:border-[#5A1C22] hover:scale-105 transition-all duration-500 aspect-[9/16] flex flex-col justify-between p-4"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between z-10">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 text-white text-[10px] font-semibold backdrop-blur-md">
                      <Instagram className="w-3 h-3 text-[#E5B8BC]" />
                      Reel
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-full bg-black/40 text-white hover:text-[#E5B8BC]"
                      title="Open on Instagram"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Center Play Overlay */}
                  <div className="flex flex-col items-center justify-center my-auto z-10 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#E5B8BC] text-[#5A1C22] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform border-2 border-white mb-3">
                      <Play className="w-7 h-7 fill-[#5A1C22] ml-1" />
                    </div>
                    <span className="text-xs font-semibold text-white/90 tracking-wide uppercase">Watch Reel</span>
                  </div>

                  {/* Bottom Information */}
                  <div className="z-10 bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                    <h4 className="font-serif text-xs font-bold text-white leading-snug truncate">
                      {reel.title}
                    </h4>
                    <span className="text-[10px] text-white/70 font-mono">ID: {reel.id}</span>
                  </div>

                  {/* Dark Gradient Backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22] via-[#5A1C22]/80 to-black/60 pointer-events-none" />

                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs tracking-wider uppercase shadow-xl hover:scale-105 transition-transform"
            >
              <Instagram className="w-4 h-4" />
              <span>Visit Official Instagram Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Official Instagram Embed Modal */}
        {selectedReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-[#FBF0ED] border border-[#5A1C22]/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center p-4">
              
              <div className="w-full flex items-center justify-between pb-3 border-b border-[#E8D2CC] mb-3">
                <span className="font-serif text-sm font-bold text-[#5A1C22]">Official Instagram Reel</span>
                <button
                  onClick={() => setSelectedReel(null)}
                  className="p-1.5 rounded-full bg-[#5A1C22] text-[#FBF0ED]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Official Instagram Iframe Embed */}
              <div className="w-full h-[520px] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <iframe
                  src={selectedReel.embedUrl}
                  title={selectedReel.title}
                  className="w-full h-full border-0"
                  allowTransparency="true"
                  allow="encrypted-media"
                />
              </div>

              <a
                href={selectedReel.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 text-xs text-[#5A1C22] font-semibold underline flex items-center gap-1"
              >
                <span>Open Reel on Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
