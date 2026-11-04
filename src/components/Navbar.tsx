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
    <header className="sticky top-0 z-40 w-full mobile-safe-glass border-b border-white/5 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Brand / Logo with subtle GPU hover scale */}
        <a 
          href="#me" 
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-lg p-1"
          aria-label="Om Dohe - Home"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 via-brand-accent to-brand-600 p-[1px] shadow-sm transform transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-surface rounded-[11px] flex items-center justify-center">
              <span className="font-black text-lg text-brand-accent tracking-wider font-mono">OM</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-sm tracking-tight text-white group-hover:text-brand-accent transition-colors flex items-center gap-1.5">
              <span>{contactInfo.fullName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 beacon-ring" />
            </div>
            <div className="text-[11px] text-slate-400 font-medium leading-none">
              Web Technologies Specialist
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links with Cyber Indicators */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 interactive-touch flex items-center gap-1.5 ${
                  isActive
                    ? 'text-brand-accent bg-brand-500/10 border border-brand-500/30 shadow-sm shadow-brand-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="text-[10px] text-brand-400 font-mono opacity-80">&gt;</span>
                )}
                <span>{link.label}</span>
                {isActive && (
                  <span className="w-1 h-1 rounded-full bg-brand-accent animate-pulse-subtle ml-0.5" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Quick CTA - WhatsApp instant messaging with Cyber Shimmer */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-btn hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-md shadow-emerald-950/40 active:scale-[0.98] interactive-touch border border-emerald-500/30"
            aria-label="Chat with Om Dohe on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 text-emerald-200" />
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="sm:hidden inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-brand-accent bg-brand-500/10 border border-brand-500/25 rounded-lg active:scale-95 transition-transform interactive-touch"
          >
            Contact
          </a>
        </div>

      </div>
    </header>
  );
};
