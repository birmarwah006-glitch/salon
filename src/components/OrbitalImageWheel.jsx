import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, RotateCw, ZoomIn, X, EyeOff } from 'lucide-react';
import { getPortfolioItems, subscribePortfolio } from '../services/portfolioService';

export default function OrbitalImageWheel({ onSelectTransformation }) {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const startXRef = useRef(0);
  const currentAngleRef = useRef(0);

  // Fetch portfolio items on mount & subscribe to CMS updates
  useEffect(() => {
    let isMounted = true;
    const fetchItems = async () => {
      const items = await getPortfolioItems();
      if (isMounted) {
        setPortfolioItems(items);
        setLoading(false);
      }
    };

    fetchItems();

    const unsubscribe = subscribePortfolio((newItems) => {
      if (isMounted) {
        setPortfolioItems(newItems);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Filter ONLY enabled items
  const enabledItems = portfolioItems
    .filter(item => item.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  // Auto Rotation loop
  useEffect(() => {
    if (!isAutoSpin || isDragging || enabledItems.length === 0) return;
    const interval = setInterval(() => {
      setRotationAngle(prev => (prev + 0.3) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [isAutoSpin, isDragging, enabledItems.length]);

  const handleMouseDown = (e) => {
    if (enabledItems.length === 0) return;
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

  // Dynamic 3D Radius based on total enabled items N
  const total = enabledItems.length;
  const radius = Math.max(240, Math.min(420, 200 + total * 15));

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
              disabled={total === 0}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all flex items-center gap-2 ${
                isAutoSpin 
                  ? 'border-[#5A1C22] text-[#5A1C22] bg-white' 
                  : 'border-[#E8D2CC] text-[#5A1C22]/60 bg-white'
              } disabled:opacity-50`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${isAutoSpin && total > 0 ? 'animate-spin' : ''}`} />
              <span>{isAutoSpin ? 'Pause Rotation' : 'Auto Rotate'}</span>
            </button>

            <span className="text-xs text-[#5A1C22]/60 font-mono">
              ({total} {total === 1 ? 'Artwork' : 'Artworks'} Live)
            </span>
          </div>
        </div>

        {/* Empty / Loading State */}
        {total === 0 && !loading && (
          <div className="my-16 p-12 text-center bg-white/80 rounded-3xl border border-[#E8D2CC] max-w-md mx-auto shadow-xl">
            <div className="w-12 h-12 rounded-full bg-[#F5E5E1] text-[#5A1C22] flex items-center justify-center mx-auto mb-3">
              <EyeOff className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#5A1C22] mb-1">Portfolio Updating</h3>
            <p className="text-xs text-[#5A1C22]/70 font-light">
              New artist work is currently being prepared. Check back soon!
            </p>
          </div>
        )}

        {/* 3D Orbital Canvas Container */}
        {total > 0 && (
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

            {/* Dynamic Orbit Line Ring */}
            <div 
              style={{ width: `${radius * 2.1}px`, height: `${radius * 2.1}px` }}
              className="absolute rounded-full border border-dashed border-[#5A1C22]/20 pointer-events-none transition-all duration-500" 
            />

            {/* Dynamic Rotating Cards Orbit */}
            <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
              {enabledItems.map((item, index) => {
                // Dynamic angular calculation for N items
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
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            if (item.fallbackImage) {
                              e.currentTarget.src = item.fallbackImage;
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/60 via-transparent to-transparent" />
                        
                        <div className="absolute bottom-3 right-3 p-2 rounded-full bg-white text-[#5A1C22] opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Dynamic Title from CMS */}
                      <div className="px-1 py-1 text-center">
                        <h4 className="font-serif text-sm font-bold text-[#5A1C22] truncate">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="text-[10px] text-[#5A1C22]/70 truncate font-light mt-0.5">
                            {item.description}
                          </p>
                        )}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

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
                      if (selectedItem.fallbackImage) {
                        e.currentTarget.src = selectedItem.fallbackImage;
                      }
                    }}
                  />
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#5A1C22] mb-2 text-center">
                  {selectedItem.title}
                </h3>

                {selectedItem.description && (
                  <p className="text-xs text-[#5A1C22]/80 text-center font-light mb-6 max-w-md">
                    {selectedItem.description}
                  </p>
                )}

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
