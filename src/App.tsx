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
    <div className="min-h-screen w-full flex flex-col bg-background light-ambient-bg text-slate-800 selection:bg-blue-600/15 selection:text-blue-700 relative overflow-x-clip">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full pb-8 md:pb-0">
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
