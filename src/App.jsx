import React, { useState, useEffect } from 'react';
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
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState('');

  // Handle URL hash or path for /admin or #admin
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
        setAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleOpenBooking = (service = null, stylist = '') => {
    setSelectedService(service);
    if (stylist) setSelectedStylist(stylist);
    setBookingOpen(true);
  };

  const handleOpenAdmin = () => {
    window.location.hash = 'admin';
    setAdminOpen(true);
  };

  const handleCloseAdmin = () => {
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    }
    setAdminOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#FBF0ED] text-[#5A1C22] selection:bg-[#E5B8BC] selection:text-[#5A1C22]">
      
      {/* Scroll-triggered Curl Wave Canvas Layer */}
      <WaveCanvas />

      {/* Top Navigation Header */}
      <Navbar 
        onOpenBooking={() => handleOpenBooking()} 
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        
        {/* 1. Luxury Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. About Aesthera Studio */}
        <AboutSection />

        {/* 3. DYNAMIC CMS-POWERED 3D Orbital Image Wheel (Work of Artist) */}
        <OrbitalImageWheel
          onSelectTransformation={(item) => handleOpenBooking({ name: item.title }, item.artist)}
        />

        {/* 4. Curved Work List (Artist Gallery) */}
        <CurvedWorkList
          onSelectStyle={(item) => handleOpenBooking({ name: item.title })}
        />

        {/* 5. Custom Curl Services (No Pricing Displayed) */}
        <ServicesSection
          onSelectService={(svc) => handleOpenBooking(svc)}
        />

        {/* 6. Diagnostic Curl Pattern Reference (2A to 4C) */}
        <CurlGuideSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 7. Official Instagram Reels Deck */}
        <InstaReelsCurved />

        {/* 8. Verified Testimonials */}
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

      {/* Admin Dashboard CMS Modal / Screen */}
      {adminOpen && (
        <AdminDashboard onClose={handleCloseAdmin} />
      )}

    </div>
  );
}
