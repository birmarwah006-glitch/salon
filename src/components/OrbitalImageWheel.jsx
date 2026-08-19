import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, RotateCw, ZoomIn, X, Heart } from 'lucide-react';

export default function OrbitalImageWheel({ onSelectTransformation }) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const currentAngleRef = useRef(0);

  const workItems = [
    {
      id: 1,
      title: "Botanical Hydration & 3C Ringlets",
      client: "Maya L.",
      type: "Type 3C Curls",
      artist: "Elena Vance (Master Stylist)",
      category: "Curls",
      beforeImg: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      notes: "DevaCut dry sculpt combined with organic honey & babassu oil steam therapy to define ringlets.",
      likes: 342
    },
    {
      id: 2,
      title: "Pintura Sunlight Highlights & 4A Coils",
      client: "Sienna K.",
      type: "Type 4A Coils",
      artist: "Marcus Cole",
      category: "Coils",
      beforeImg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      notes: "Hand-painted Pintura highlights following curl reflection points for dimensional coil pop.",
      likes: 512
    },
    {
      id: 3,
      title: "Beach Wave Restoration & Cut",
      client: "Clara V.",
      type: "Type 2B Waves",
      artist: "Elena Vance",
      category: "Waves",
      beforeImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      notes: "Scalp clarification followed by diffuse styling to bring out natural S-shape wave pattern.",
      likes: 289
    },
    {
      id: 4,
      title: "3B Spiral Cut & Moisture Surge",
      client: "Amara N.",
      type: "Type 3B Spirals",
      artist: "Chloe Sterling",
      category: "Curls",
      beforeImg: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
      notes: "Rëzo precision cut to create uniform volume without losing length.",
      likes: 478
    },
    {
      id: 5,
      title: "4C Crown Hydration & Protective Cut",
      client: "Zuri B.",
      type: "Type 4C Coils",
      artist: "Marcus Cole",
      category: "Coils",
      beforeImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      notes: "Steam detangling, scalp exfoliation, and custom butter sealant application.",
      likes: 620
    },
    {
      id: 6,
      title: "Golden Bronze Pintura & 3A Curls",
      client: "Sophia T.",
      type: "Type 3A Curls",
      artist: "Elena Vance",
      category: "Curls",
      beforeImg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
      afterImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      notes: "Ammonia-free curl gloss combined with diffuse drying for glass-like curl shine.",
      likes: 395
    }
  ];

  const filteredItems = activeCategory === 'All' 
    ? workItems 
    : workItems.filter(item => item.category === activeCategory);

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

  const radius = 280;

  return (
    <section id="orbital-work" className="py-24 relative overflow-hidden bg-[#F5E5E1] text-[#5A1C22]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC] shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Orbital Wheel</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Browse Her <span className="italic font-normal">Curl Transformations</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Drag or rotate the 3D orbital wheel below to inspect real Aesthera client transformations.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {['All', 'Waves', 'Curls', 'Coils'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#5A1C22] text-[#FBF0ED] shadow-md scale-105'
                    : 'bg-white text-[#5A1C22] hover:bg-[#E5B8BC] border border-[#E8D2CC]'
                }`}
              >
                {cat === 'All' ? 'All Curl Types' : `Type ${cat}`}
              </button>
            ))}

            <button
              onClick={() => setIsAutoSpin(!isAutoSpin)}
              className={`p-2.5 rounded-full border transition-all ${
                isAutoSpin 
                  ? 'border-[#5A1C22] text-[#5A1C22] bg-white' 
                  : 'border-[#E8D2CC] text-[#5A1C22]/50 bg-white'
              }`}
              title={isAutoSpin ? "Pause Auto Rotation" : "Play Auto Rotation"}
            >
              <RotateCw className={`w-4 h-4 ${isAutoSpin ? 'animate-spin' : ''}`} />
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
          
          {/* Center Salon Core */}
          <div className="absolute z-0 w-28 h-28 rounded-full border border-[#5A1C22]/30 flex flex-col items-center justify-center text-center p-2 bg-white shadow-xl">
            <span className="font-serif text-sm font-bold text-[#5A1C22]">Aesthera</span>
            <span className="text-[9px] text-[#5A1C22]/70">3D Orbit</span>
          </div>

          {/* Orbit Line Ring */}
          <div className="absolute w-[560px] h-[560px] rounded-full border border-dashed border-[#5A1C22]/20 pointer-events-none" />

          {/* Rotating Cards Orbit */}
          <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
            {filteredItems.map((item, index) => {
              const total = filteredItems.length;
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
                    
                    <div className="relative h-64 rounded-xl overflow-hidden mb-3">
                      <img
                        src={item.afterImg}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/80 via-transparent to-transparent" />
                      
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-[10px]">
                        {item.type}
                      </span>

                      <div className="absolute bottom-3 right-3 p-2 rounded-full bg-white text-[#5A1C22] opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="px-1 pb-1">
                      <h4 className="font-serif text-sm font-bold text-[#5A1C22] truncate">
                        {item.title}
                      </h4>
                      <div className="flex items-center justify-between text-[11px] text-[#5A1C22]/70 mt-1">
                        <span>Client: {item.client}</span>
                        <span className="flex items-center gap-1 text-[#5A1C22] font-semibold">
                          <Heart className="w-3 h-3 fill-[#5A1C22]" /> {item.likes}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Modal Lightbox for Selected Transformation */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-4xl bg-[#FBF0ED] border border-[#5A1C22]/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-[#5A1C22] text-[#FBF0ED]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-[#5A1C22]/20 h-72">
                    <img
                      src={selectedItem.afterImg}
                      alt="After Transformation"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs">
                      AFTER
                    </span>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-[#E8D2CC] h-40">
                    <img
                      src={selectedItem.beforeImg}
                      alt="Before Transformation"
                      className="w-full h-full object-cover grayscale opacity-80"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white text-[#5A1C22] text-xs">
                      BEFORE
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start">
                  <span className="px-3.5 py-1 rounded-full bg-[#E5B8BC] text-[#5A1C22] text-xs font-semibold mb-3">
                    {selectedItem.type}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22] mb-2">
                    {selectedItem.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-[#5A1C22]/80 mb-6">
                    <span>Client: <strong>{selectedItem.client}</strong></span>
                    <span>Artist: <strong>{selectedItem.artist}</strong></span>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-[#E8D2CC] w-full mb-6 text-xs sm:text-sm text-[#5A1C22] leading-relaxed">
                    <div className="text-[#5A1C22] font-bold mb-1">Stylist Notes & Recipe:</div>
                    {selectedItem.notes}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      if (onSelectTransformation) onSelectTransformation(selectedItem);
                    }}
                    className="w-full py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-sm tracking-wide shadow-lg hover:bg-[#401317] transition-all"
                  >
                    Book This Transformation Style
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
