import React, { useState } from 'react';
import WaveCanvas from './components/WaveCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import OrbitalImageWheel from './components/OrbitalImageWheel';
import CurvedWorkList from './components/CurvedWorkList';
import ServicesSection from './components/ServicesSection';
import CurlGuideSection from './components/CurlGuideSection';
import InstaReelsCurved from './components/InstaReelsCurved';
import TestimonialsSection from './components/TestimonialsSection';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState('');

  const handleOpenBooking = (service = null, stylist = '') => {
    setSelectedService(service);
    if (stylist) setSelectedStylist(stylist);
    setBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#120e0c] text-[#f9f6f0] selection:bg-[#d4af37] selection:text-[#120e0c]">
      
      {/* Scroll-triggered Curl Wave Canvas Layer */}
      <WaveCanvas />

      {/* Glassmorphism Top Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        
        {/* 1. Luxury Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. About Aesthera Studio */}
        <AboutSection />

        {/* 3. Interactive 3D Orbital Image Wheel (@unlumen-ui/orbital-image-wheel style) */}
        <OrbitalImageWheel
          onSelectTransformation={(item) => handleOpenBooking({ name: item.title, price: '$165+' }, item.artist)}
        />

        {/* 4. Curved Work List (@unlumen-ui/list-view-icon style) */}
        <CurvedWorkList
          onSelectStyle={(client) => handleOpenBooking({ name: client.service, price: '$165+' }, client.stylist)}
        />

        {/* 5. Salon Menu & Services */}
        <ServicesSection
          onSelectService={(svc) => handleOpenBooking(svc)}
        />

        {/* 6. Diagnostic Curl Pattern Guide */}
        <CurlGuideSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 7. Circular Instagram Reels Deck */}
        <InstaReelsCurved />

        {/* 8. Verified Reviews & Testimonials */}
        <TestimonialsSection />

      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Multi-step Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialService={selectedService}
        initialStylist={selectedStylist}
      />

    </div>
  );
}
