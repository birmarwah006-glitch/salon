import React from 'react';
import { Feather, Leaf, Droplets, Sparkles, Award } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: Feather,
      title: "Dry Curl Sculpting",
      description: "We cut curls completely dry in their natural state. Every ringlet falls differently, so we sculpt shape strand by strand."
    },
    {
      icon: Leaf,
      title: "Clean Botanical Alchemy",
      description: "100% free of heavy silicones, harsh sulfates, and drying alcohols. Formulated with organic shea, babassu, and honey."
    },
    {
      icon: Droplets,
      title: "Deep Hydration Lock",
      description: "Steamed scalp detoxes and intense protein-moisture balancing treatments engineered to bring life back to tired coils."
    },
    {
      icon: Sparkles,
      title: "Texture Empowerment",
      description: "We teach you how to wash, squish-to-condish, diffuse, and preserve your curls so salon-day magic lasts at home."
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Tag & Main Title - Matching Screenshot 2 */}
        <div className="max-w-4xl mb-16">
          <span className="text-sm font-semibold tracking-wider text-[#5A1C22]/80 uppercase block mb-3">
            About Us
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#5A1C22] leading-[1.15]">
            At Aesthera, we redefine elegance with our dry-sculpting cut methodology, botanical moisture lock rituals, and custom curl care.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Salon Interior Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden border border-[#5A1C22]/15 shadow-2xl">
              <img
                src="/aesthera_interior.png"
                alt="Aesthera Boutique Curly Salon Interior"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-[#5A1C22]/20 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-[#5A1C22] text-[#FBF0ED]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#5A1C22]">A Sanctuary for Curls</h4>
                    <p className="text-xs text-[#5A1C22]/80">Designed for relaxation, scalp rejuvenation, and curl celebration.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Pillars Grid */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <p className="text-base sm:text-lg text-[#5A1C22]/90 leading-relaxed font-light mb-8">
              Founded with a singular mission: to end heat damage, chemical straightening, and curl frustration. Whether you have 2A waves, 3C ringlets, or 4C coils, our certified master stylists celebrate your texture as living art.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div 
                    key={idx} 
                    className="p-5 rounded-2xl bg-white border border-[#E8D2CC] hover:border-[#5A1C22]/40 transition-all shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F5E5E1] border border-[#5A1C22]/20 flex items-center justify-center text-[#5A1C22] mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#5A1C22] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#5A1C22]/75 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
