import React, { useState } from 'react';
import { Scissors, Droplets, Sparkles, Clock, Check, ArrowRight, HeartHandshake } from 'lucide-react';

export default function ServicesSection({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('cuts');

  const categories = [
    { id: 'cuts', label: 'Signature Curl Cuts', icon: Scissors },
    { id: 'treatments', label: 'Hydration & Scalp Detox', icon: Droplets },
    { id: 'color', label: 'Pintura & Curl Color', icon: Sparkles },
    { id: 'event', label: 'Bridal & Event Styling', icon: HeartHandshake },
  ];

  const servicesData = {
    cuts: [
      {
        id: 'cut-1',
        title: 'Aesthera Signature Dry Curl Sculpt',
        price: '$165',
        duration: '90 min',
        popular: true,
        curlTypes: 'Types 2A to 4C',
        description: 'Our premier custom dry-cut performed ringlet by ringlet in your natural curl state, followed by a botanical detox wash, hydrating squish-to-condish ritual, and hooded diffuser set.',
        includes: ['100% Dry Cut Consultation', 'Scalp Detox Wash & Steam', 'Custom Styling Roadmap']
      },
      {
        id: 'cut-2',
        title: 'DevaCut Precision Transformation',
        price: '$180',
        duration: '105 min',
        popular: false,
        curlTypes: 'Types 3A to 3C',
        description: 'Certified DevaCut technique designed for optimal volume, weight removal, and ringlet spring. Includes customized curl coaching.',
        includes: ['Deva Dry Sculpting', 'No-Poo Cleansing Ritual', 'Curl Definition Lesson']
      },
      {
        id: 'cut-3',
        title: 'Rëzo Curl Cut & Bounce',
        price: '$195',
        duration: '120 min',
        popular: false,
        curlTypes: 'Types 3C to 4C',
        description: 'Specialized Rëzo dry-cut technique focusing on creating symmetry and 360-degree volume without reducing hair length.',
        includes: ['Rëzo Volume Sculpting', 'Deep Steam Moisture Surge', 'Finger-Coiling Finish']
      }
    ],
    treatments: [
      {
        id: 'treat-1',
        title: 'Royal Organic Steam & Scalp Detox',
        price: '$110',
        duration: '60 min',
        popular: true,
        curlTypes: 'All Textures & Scalp Types',
        description: 'Deep cleansing apple cider vinegar scrub with warm micro-mist steam therapy to unclog follicles, remove product build-up, and stimulate growth.',
        includes: ['Exfoliating Scalp Scrub', 'Warm Botanical Steam', 'Cooling Peppermint Massage']
      },
      {
        id: 'treat-2',
        title: 'Protein-Moisture Balance Surge',
        price: '$95',
        duration: '45 min',
        popular: false,
        curlTypes: 'High Porosity / Damaged Curls',
        description: 'Targeted vegan keratin and amino acid mask designed to repair heat/color damage and elasticity in brittle curls.',
        includes: ['Porosity Analysis', 'Amino Acid Restorative Mask', 'Cold Rinse Sealant']
      }
    ],
    color: [
      {
        id: 'col-1',
        title: 'Hand-Painted Pintura Curl Highlights',
        price: '$240+',
        duration: '150 min',
        popular: true,
        curlTypes: 'Types 2B to 4A',
        description: 'Hand-painted color technique placed precisely where light hits your curls. Ammonia-free formulas keep your curl pattern completely intact.',
        includes: ['Custom Color Placement', 'Ammonia-Free Lightener', 'Bonding Moisture Gloss']
      },
      {
        id: 'col-2',
        title: 'Botanical Curl Gloss & Shine Glaze',
        price: '$90',
        duration: '45 min',
        popular: false,
        curlTypes: 'All Textures',
        description: 'Transparent or tinted conditioning shine treatment that smooths the hair cuticle, eliminates frizz, and enhances color vibrancy.',
        includes: ['High-Shine Glaze', 'Deep Hydration Seal', 'Diffuser Style']
      }
    ],
    event: [
      {
        id: 'evt-1',
        title: 'Aesthera Bridal & Crown Updo',
        price: '$210',
        duration: '90 min',
        popular: true,
        curlTypes: 'Types 2A to 4C',
        description: 'Sculpted romantic updos, crown braids, or half-up designs celebrating your natural texture for weddings, galas, and photoshoots.',
        includes: ['Trial Run Option', 'Curl Pinning & Veil Setting', '24hr Hold Moisture Spray']
      }
    ]
  };

  const currentServices = servicesData[activeCategory] || [];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#F5E5E1] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC] shadow-sm">
            <Scissors className="w-3.5 h-3.5" />
            <span>Salon Menu & Pricing</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Custom <span className="italic font-normal">Curl Services</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Every service at Aesthera includes a comprehensive curl pattern consultation, organic cleansing ritual, and custom styling lesson.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#5A1C22] text-[#FBF0ED] shadow-md scale-105'
                      : 'bg-white text-[#5A1C22] hover:bg-[#E5B8BC] border border-[#E8D2CC]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {currentServices.map((service) => (
            <div
              key={service.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                service.popular
                  ? 'bg-white border-2 border-[#5A1C22] shadow-2xl scale-[1.02]'
                  : 'bg-white border border-[#E8D2CC] hover:border-[#5A1C22]/50 shadow-sm'
              }`}
            >
              {service.popular && (
                <span className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-[10px] tracking-widest uppercase shadow-md">
                  Most Popular Ritual
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs text-[#5A1C22] font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {service.duration}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#5A1C22]">
                    {service.price}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#5A1C22] mb-2">
                  {service.title}
                </h3>

                <div className="text-[11px] text-[#5A1C22]/80 font-medium mb-4">
                  Recommended for: {service.curlTypes}
                </div>

                <p className="text-xs sm:text-sm text-[#5A1C22]/80 leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                <div className="space-y-2 mb-8 border-t border-[#E8D2CC] pt-4">
                  {service.includes.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#5A1C22]/90">
                      <Check className="w-3.5 h-3.5 text-[#5A1C22] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectService && onSelectService(service)}
                className={`w-full py-3.5 rounded-full font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition-all ${
                  service.popular
                    ? 'bg-[#E5B8BC] text-[#5A1C22] hover:bg-[#DAA4AA] shadow-md'
                    : 'bg-[#5A1C22] text-[#FBF0ED] hover:bg-[#401317]'
                }`}
              >
                <span>Reserve Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
