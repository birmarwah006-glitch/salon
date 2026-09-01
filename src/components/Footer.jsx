import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Clock, ArrowRight, Check } from 'lucide-react';
import { getWhatsAppBookingLink } from '../services/cmsService';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleBookVisit = () => {
    window.open(getWhatsAppBookingLink("Hi AESTHERA, I would like to book a salon visit."), '_blank');
  };

  return (
    <footer className="bg-[#5A1C22] text-[#FBF0ED] pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/20">
          
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src="/assets/logo/aesthera-woman-logo.svg"
                  alt="AESTHERA Emblem"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }
                  }}
                />
                <div className="w-9 h-9 rounded-full border border-[#E8E5DC]/40 text-[#E8E5DC] hidden items-center justify-center text-[10px] font-serif uppercase">
                  Logo
                </div>
              </div>

              <span className="font-serif text-2xl font-light tracking-widest text-[#E8E5DC]">
                AESTHERA
              </span>
            </a>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
              Aesthera is a bespoke luxury studio dedicated exclusively to natural waves, curls, and coils. Honoring texture through dry sculpting and non-toxic botanical alchemy.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-[#5A1C22] transition-colors"
                title="Instagram Studio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                onClick={handleBookVisit}
                className="px-5 py-2 rounded-full bg-[#E5B8BC] text-[#5A1C22] font-bold text-xs shadow-md hover:bg-[#DAA4AA] transition-colors"
              >
                Book Visit
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white border-b border-white/20 pb-2">
              Studio Location & Hours
            </h4>

            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5B8BC] shrink-0 mt-0.5" />
                <span>[NEW ADDRESS]</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E5B8BC] shrink-0" />
                <a 
                  href={getWhatsAppBookingLink("Hi AESTHERA, contacting from website footer.")}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline text-[#E5B8BC] font-mono font-semibold"
                >
                  +91 80803 42237 (WhatsApp)
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E5B8BC] shrink-0" />
                <span>concierge@aestheracurls.com</span>
              </div>

              <div className="flex items-start gap-2.5 pt-2">
                <Clock className="w-4 h-4 text-[#E5B8BC] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Tue - Sat: 9:00 AM - 7:00 PM</div>
                  <div>Sunday: 10:00 AM - 4:00 PM (Mon Closed)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-white border-b border-white/20 pb-2">
              Join The Curl Club
            </h4>

            <p className="text-xs text-white/80">
              Receive 10% off your first signature dry cut, plus weekly seasonal curl hydration guides.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-2xl bg-white/10 border border-white/30 text-white text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" /> Welcome to the Aesthera Curl Family!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-[#5A1C22] placeholder-[#5A1C22]/60 p-3.5 pr-12 rounded-full text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#5A1C22] text-white hover:opacity-90"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/70 gap-4">
          <div>
            © {new Date().getFullYear()} AESTHERA. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Curl Safety Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
