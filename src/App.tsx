import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomScrollbar } from './components/layout/CustomScrollbar';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ContactSection } from './components/sections/ContactSection';
import { MovingGridBackground } from './components/effects/MovingGridBackground';
import { CrackersBurst } from './components/effects/CrackersBurst';
import { useScrollReveal } from './hooks/useScrollReveal';

export const App: React.FC = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f4efe6] light-ambient-bg text-[#141413] selection:bg-blue-600/20 selection:text-blue-900 relative overflow-x-clip">
      {/* Moving 35x35 RGB Gradient Grid Background */}
      <MovingGridBackground />

      {/* Crackers Animation Overlay on Any Button Click */}
      <CrackersBurst />

      {/* Auto-Hide Scrollbar Strictly Bounded Between Navbar and Footer */}
      <CustomScrollbar />

      {/* Main Content Layer */}
      <div className="relative z-10 flex-1 flex flex-col w-full">
        <Navbar />

        <main className="flex-1 w-full">
          <HeroSection />
          <ServicesSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
