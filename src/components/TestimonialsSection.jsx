import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export default function TestimonialsSection() {
  const reviews = [
    {
      id: 1,
      client: "Sophia Martinez",
      curlType: "Type 3B Spirals",
      rating: 5,
      date: "2 weeks ago",
      text: "I spent 10 years straightening my hair because salon after salon ruined my curls. Aesthera changed my life! Elena dry-cut my curls ringlet by ringlet. I walked out crying happy tears!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      client: "Zuri Washington",
      curlType: "Type 4C Coils",
      rating: 5,
      date: "1 month ago",
      text: "The Royal Steam Exfoliation detox is UNMATCHED. My scalp felt so clean and light. Marcus taught me how to finger-coil my 4C hair with flaxseed gel without getting crunchy residue.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      client: "Hannah Miller",
      curlType: "Type 2C Beach Waves",
      rating: 5,
      date: "3 weeks ago",
      text: "I wasn't sure if my loose waves belonged at a curly salon, but Chloe treated my 2C hair with so much care! She gave me root lift and carved layers that made my S-pattern jump out instantly.",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#FBF0ED] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5E5E1] text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC]">
            <Star className="w-3.5 h-3.5 fill-[#5A1C22]" />
            <span>Verified Curl Journeys</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Stories From Our <span className="italic font-normal">Curl Community</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Over 5,000+ curly clients trust Aesthera with their natural texture transformation.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E8D2CC] flex flex-col justify-between hover:border-[#5A1C22] transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#5A1C22] text-[#5A1C22]" />
                    ))}
                  </div>
                  <span className="text-[10px] text-[#5A1C22] font-semibold px-2.5 py-1 rounded-full bg-[#E5B8BC]">
                    {r.curlType}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#5A1C22]/30 mb-4" />

                <p className="text-xs sm:text-sm text-[#5A1C22]/90 leading-relaxed italic mb-8 font-light">
                  "{r.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#E8D2CC]">
                <img
                  src={r.avatar}
                  alt={r.client}
                  className="w-10 h-10 rounded-full object-cover border border-[#5A1C22]"
                />
                <div>
                  <div className="text-xs font-bold text-[#5A1C22] flex items-center gap-1">
                    {r.client}
                    <CheckCircle className="w-3.5 h-3.5 text-[#5A1C22]" />
                  </div>
                  <div className="text-[10px] text-[#5A1C22]/70">Verified Client • {r.date}</div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
