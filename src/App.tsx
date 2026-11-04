import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechnologiesSection } from './components/TechnologiesSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { useScrollReveal } from './hooks/useScrollReveal';

export const App: React.FC = () => {
  // Initialize lightweight, zero-overhead IntersectionObserver
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col bg-background cyber-grid-bg text-slate-100 selection:bg-brand-500/30 selection:text-brand-100 relative">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection />
        <TechnologiesSection />
        <ServicesSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile-Only Bottom Navigation (Thumb Ergonomics) */}
      <MobileBottomNav />
    </div>
  );
};

export default App;

