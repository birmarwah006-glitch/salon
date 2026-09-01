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
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

export default function App() {
  const [adminOpen, setAdminOpen] = useState(false);

  // Monitor route for /admin, /admin-cms, /cms or #admin
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      
      if (
        path === '/admin' || 
        path === '/admin-cms' || 
        path === '/cms' || 
        hash === '#admin' || 
        hash === '#cms' || 
        hash === '#admin-cms'
      ) {
        setAdminOpen(true);
      }
    };

    checkRoute();
    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);
    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
    };
  }, []);

  const handleCloseAdmin = () => {
    if (window.location.hash.includes('admin') || window.location.hash.includes('cms')) {
      window.location.hash = '';
    }
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setAdminOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#FBF0ED] text-[#5A1C22] selection:bg-[#E5B8BC] selection:text-[#5A1C22]">
      
      {/* Scroll-triggered Curl Wave Canvas Layer */}
      <WaveCanvas />

      {/* Top Navigation Header (Pure Public Navigation - No Admin Button) */}
      <Navbar />

      {/* Main Public Content Sections */}
      <main className="relative z-10">
        
        {/* 1. Luxury Hero Section (CMS Managed) */}
        <Hero />

        {/* 2. About Aesthera Studio */}
        <AboutSection />

        {/* 3. DYNAMIC CMS-POWERED 3D Orbital Image Wheel (Work of Artist) */}
        <OrbitalImageWheel />

        {/* 4. Curved Before & After Showcase (CMS Managed) */}
        <CurvedWorkList />

        {/* 5. Custom Curl Services (CMS Managed & WhatsApp Connected) */}
        <ServicesSection />

        {/* 6. Diagnostic Curl Pattern Reference (2A to 4C) */}
        <CurlGuideSection />

        {/* 7. Official Instagram Reels Deck (CMS Managed) */}
        <InstaReelsCurved />

        {/* 8. Verified Testimonials */}
        <TestimonialsSection />

      </main>

      {/* Footer */}
      <Footer />

      {/* Protected Admin CMS Portal */}
      {adminOpen && (
        <AdminDashboard onClose={handleCloseAdmin} />
      )}

    </div>
  );
}
