import React, { useState, useEffect } from 'react';
import { contactInfo } from '../data/portfolioData';
import { MessageSquare, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('me');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['me', 'technologies', 'services', 'contact'];
      const scrollPos = window.scrollY + 160;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'me', label: 'Me', href: '#me' },
    { id: 'technologies', label: 'Technologies', href: '#technologies' },
    { id: 'services', label: 'What I Provide', href: '#services' },
    { id: 'contact', label: 'Contact me', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full mobile-safe-glass transition-colors">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand / Logo with subtle GPU hover scale */}
        <a 
          href="#me" 
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1 shrink-0"
          aria-label="Om Dohe - Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 p-[1.5px] shadow-sm transform transition-transform duration-300 group-hover:scale-105 shrink-0">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center shadow-inner">
              <span className="font-black text-base sm:text-lg text-blue-600 tracking-wider font-mono">OM</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-xs sm:text-sm tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
              <span>{contactInfo.fullName}</span>
              <span className="relative flex h-2 w-2">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium leading-none">
              Web Technologies Specialist
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links (Tailored for all viewports from 768px iPad up to 4K) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 xl:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-2.5 lg:px-3.5 xl:px-4 py-2 text-xs lg:text-sm font-medium rounded-xl transition-all duration-200 interactive-touch flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'text-blue-700 bg-blue-50/90 border border-blue-200/80 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="text-[10px] text-blue-500 font-mono font-bold">&bull;</span>
                )}
                <span>{link.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-subtle ml-0.5" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Quick CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-btn hidden sm:inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm shadow-emerald-600/20 active:scale-[0.98] interactive-touch border border-emerald-500/20 whitespace-nowrap"
            aria-label="Chat with Om Dohe on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 text-emerald-100 shrink-0" />
            <span className="hidden md:inline">Chat on WhatsApp</span>
            <span className="md:hidden">WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </a>

          <a
            href="#contact"
            className="sm:hidden inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg active:scale-95 transition-transform interactive-touch whitespace-nowrap"
          >
            Contact
          </a>
        </div>

      </div>
    </header>
  );
};
