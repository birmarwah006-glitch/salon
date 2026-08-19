import React, { useState } from 'react';
import { Play, Instagram, Heart, MessageCircle, Volume2, VolumeX, X, ExternalLink } from 'lucide-react';

export default function InstaReelsCurved() {
  const [selectedReel, setSelectedReel] = useState(null);
  const [isMuted, setIsMuted] = useState(true);

  const reels = [
    {
      id: 'reel-1',
      title: 'DevaCut Dry Sculpt Transformation ✨',
      views: '128.4K Views',
      likes: '14.2K',
      comments: '342',
      thumb: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-with-curly-hair-in-a-photo-session-41604-large.mp4',
      caption: 'Watch Elena sculpt 3C ringlets strand by strand! No wet combing, zero flat irons. Only botanical curl love at @aestheracurlstudio 🌿✨ #CurlyHairCut #DevaCut #AestheraCurls'
    },
    {
      id: 'reel-2',
      title: 'Scalp Steam Detox & Micro-Mist Magic 🧖‍♀️',
      views: '94.8K Views',
      likes: '9.8K',
      comments: '189',
      thumb: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-with-curly-hair-smiling-at-camera-41601-large.mp4',
      caption: 'Unclogging hair follicles with organic apple cider vinegar and warm botanical steam therapy. The scalp reset your curls deserve!'
    },
    {
      id: 'reel-3',
      title: 'Pintura Highlights on 4A Coils ☀️',
      views: '215.1K Views',
      likes: '22.6K',
      comments: '512',
      thumb: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-beautiful-woman-with-curly-hair-in-a-field-41602-large.mp4',
      caption: 'Marcus hand-painted golden pintura accents following the natural curl reflection. Ammonia-free & zero curl damage!'
    },
    {
      id: 'reel-4',
      title: 'Squish-To-Condish Technique Lesson 💦',
      views: '180.3K Views',
      likes: '18.9K',
      comments: '401',
      thumb: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-portrait-of-a-woman-with-curly-hair-41603-large.mp4',
      caption: 'Are you getting the squish sound when you condition? Here is how we lock hydration deep inside high porosity wave cuticles!'
    }
  ];

  return (
    <section id="reels" className="py-24 relative overflow-hidden bg-[#F5E5E1] text-[#5A1C22]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#5A1C22] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#E8D2CC] shadow-sm">
            <Instagram className="w-3.5 h-3.5" />
            <span>@aestheracurlstudio</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#5A1C22] leading-tight mb-4">
            Studio <span className="italic font-normal">Reels & Transformations</span>
          </h2>

          <p className="text-[#5A1C22]/80 text-sm sm:text-base font-light">
            Catch a glimpse of daily life inside our salon studio. Watch live curl dry cuts, steam therapy, and client reactions.
          </p>
        </div>

        {/* Circular Curved Carousel Layout */}
        <div className="relative">
          
          <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[350px] border border-dashed border-[#5A1C22]/20 rounded-[100%] pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {reels.map((reel, idx) => {
              const archY = Math.sin((idx / (reels.length - 1)) * Math.PI) * -20;

              return (
                <div
                  key={reel.id}
                  onClick={() => setSelectedReel(reel)}
                  style={{ transform: `translateY(${archY}px)` }}
                  className="group relative cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#E8D2CC] shadow-2xl hover:border-[#5A1C22] hover:scale-105 transition-all duration-500 aspect-[9/16]"
                >
                  <img
                    src={reel.thumb}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A1C22]/80 via-black/20 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 text-white text-[10px] font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#E5B8BC] animate-ping" />
                      Reel
                    </span>
                    <span className="text-[11px] text-white font-medium bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-md">
                      {reel.views}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#E5B8BC] text-[#5A1C22] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform border-2 border-white">
                      <Play className="w-6 h-6 fill-[#5A1C22] ml-1" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <h4 className="font-serif text-sm font-bold text-white leading-snug mb-2 line-clamp-2">
                      {reel.title}
                    </h4>

                    <div className="flex items-center justify-between text-xs text-white/90 border-t border-white/20 pt-2">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 fill-[#E5B8BC] text-[#E5B8BC]" /> {reel.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-white" /> {reel.comments}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs tracking-wider uppercase shadow-xl hover:scale-105 transition-transform"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @aestheracurlstudio on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Video Player Modal */}
        {selectedReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg bg-[#FBF0ED] border border-[#5A1C22]/30 rounded-3xl overflow-hidden shadow-2xl">
              
              <button
                onClick={() => setSelectedReel(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[9/16] max-h-[70vh] w-full bg-black">
                <video
                  src={selectedReel.videoUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-4 right-4 z-20 p-2.5 rounded-full bg-black/70 text-white border border-white/20"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-[#E5B8BC]" />}
                </button>
              </div>

              <div className="p-5 bg-white">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#5A1C22] text-[#FBF0ED] font-bold text-xs flex items-center justify-center">
                      A
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#5A1C22]">aestheracurlstudio</div>
                      <div className="text-[10px] text-[#5A1C22]/70">Original Audio</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-[#5A1C22]">
                    <span className="flex items-center gap-1"><Heart className="w-4 h-4 fill-[#5A1C22] text-[#5A1C22]" /> {selectedReel.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4 text-[#5A1C22]" /> {selectedReel.comments}</span>
                  </div>
                </div>

                <p className="text-xs text-[#5A1C22]/80 leading-relaxed font-light">
                  {selectedReel.caption}
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
