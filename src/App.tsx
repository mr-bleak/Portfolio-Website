import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { InteractiveGridBackground } from './components/InteractiveGridBackground';
import { useScrollReveal } from './hooks/useScrollReveal';

export const App: React.FC = () => {
  // Initialize lightweight, zero-overhead IntersectionObserver
  useScrollReveal();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f4efe6] light-ambient-bg text-[#141413] selection:bg-blue-600/20 selection:text-blue-900 relative overflow-x-clip">
      {/* Moving 35x35 Thin Black Grid Background (Top-Left to Bottom-Right) */}
      <InteractiveGridBackground />

      {/* Content Layer above Background Canvas */}
      <div className="relative z-10 flex-1 flex flex-col w-full">
        {/* Top Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-1 w-full pb-8 md:pb-0">
          <HeroSection />
          <ServicesSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Mobile-Only Bottom Navigation */}
        <MobileBottomNav />
      </div>
    </div>
  );
};

export default App;
