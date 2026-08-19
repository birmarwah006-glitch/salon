import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, RotateCw, ZoomIn, X } from 'lucide-react';

export default function OrbitalImageWheel({ onSelectTransformation }) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const currentAngleRef = useRef(0);

  // Real Artist Reference Images
  const artistWorkItems = [
    {
      id: 1,
      title: "Artist Work Reference 01",
      image: "/assets/artist/artist-reference-01.png",
      fallbackImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Artist Work Reference 02",
      image: "/assets/artist/artist-reference-02.png",
      fallbackImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Artist Work Reference 03",
      image: "/assets/artist/artist-reference-03.png",
      fallbackImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Artist Work Reference 04",
      image: "/assets/artist/artist-reference-04.png",
      fallbackImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
    }
  ];

  useEffect(() => {
    if (!isAutoSpin || isDragging) return;
    const interval = setInterval(() => {
      setRotationAngle(prev => (prev + 0.3) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [isAutoSpin, isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startXRef.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    currentAngleRef.current = rotationAngle;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = currentX - startXRef.current;
    setRotationAngle((currentAngleRef.current + deltaX * 0.4) % 360);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const radius = 260;

  return (
    <section id="orbital-work" className="py-24 relative overflow-hidden bg-[#F5E5E1] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC] shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Portfolio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Work of <span className="italic font-normal">Artist</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Explore authentic reference photographs showcasing signature hair sculpting and styling results.
          </p>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setIsAutoSpin(!isAutoSpin)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all flex items-center gap-2 ${
                isAutoSpin 
                  ? 'border-[#5A1C22] text-[#5A1C22] bg-white' 
                  : 'border-[#E8D2CC] text-[#5A1C22]/60 bg-white'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${isAutoSpin ? 'animate-spin' : ''}`} />
              <span>{isAutoSpin ? 'Pause Rotation' : 'Auto Rotate'}</span>
            </button>
          </div>
        </div>

        {/* 3D Orbital Canvas Container */}
        <div 
          className="relative h-[550px] sm:h-[600px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        >
          
          {/* Center Brand Core */}
          <div className="absolute z-0 w-28 h-28 rounded-full border border-[#5A1C22]/30 flex flex-col items-center justify-center text-center p-2 bg-white shadow-xl">
            <span className="font-serif text-sm font-bold text-[#5A1C22]">AESTHERA</span>
            <span className="text-[9px] text-[#5A1C22]/70">Portfolio</span>
          </div>

          {/* Orbit Line Ring */}
          <div className="absolute w-[540px] h-[540px] rounded-full border border-dashed border-[#5A1C22]/20 pointer-events-none" />

          {/* Rotating Cards Orbit */}
          <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
            {artistWorkItems.map((item, index) => {
              const total = artistWorkItems.length;
              const angle = (index * (360 / total) + rotationAngle) % 360;
              const radian = (angle * Math.PI) / 180;
              
              const x = Math.sin(radian) * radius;
              const z = Math.cos(radian) * radius;
              const scale = (z + radius) / (2 * radius) * 0.45 + 0.65;
              const opacity = (z + radius) / (2 * radius) * 0.7 + 0.3;
              const zIndex = Math.round((z + radius) * 10);

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  style={{
                    transform: `translate3d(${x}px, 0px, ${z}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  className="absolute cursor-pointer group transition-transform duration-75 ease-out"
                >
                  <div className="w-56 sm:w-64 rounded-2xl p-2.5 bg-white border border-[#E8D2CC] shadow-2xl hover:border-[#5A1C22] transition-all">
                    
                    <div className="relative h-72 rounded-xl overflow-hidden mb-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = item.fallbackImage;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/60 via-transparent to-transparent" />
                      
                      <div className="absolute bottom-3 right-3 p-2 rounded-full bg-white text-[#5A1C22] opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="px-1 py-1 text-center">
                      <h4 className="font-serif text-sm font-bold text-[#5A1C22]">
                        {item.title}
                      </h4>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Modal Lightbox */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl bg-[#FBF0ED] border border-[#5A1C22]/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-[#5A1C22] text-[#FBF0ED]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-lg rounded-2xl overflow-hidden border border-[#5A1C22]/20 mb-6">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-auto max-h-[60vh] object-cover mx-auto"
                    onError={(e) => {
                      e.currentTarget.src = selectedItem.fallbackImage;
                    }}
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#5A1C22] mb-4">
                  {selectedItem.title}
                </h3>

                <button
                  onClick={() => {
                    setSelectedItem(null);
                    if (onSelectTransformation) onSelectTransformation(selectedItem);
                  }}
                  className="px-8 py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#401317] transition-all"
                >
                  Consult For Similar Style
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
