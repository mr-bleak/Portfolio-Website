import React, { useState, useEffect } from 'react';
import { contactInfo } from '../data/portfolioData';
import { MessageSquare, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('me');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['me', 'services', 'contact'];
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
    { id: 'me', label: 'About', href: '#me' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full mobile-safe-glass">
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">

        {/* Retro Stamp Logo */}
        <a
          href="#me"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 p-1 shrink-0"
          aria-label="Om Dohe - Home"
        >
          <div className="w-9 h-9 bg-[#141413] text-[#f4efe6] border-2 border-[#141413] shadow-[3px_3px_0_#2563eb] flex items-center justify-center transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
            <span className="font-bold text-sm tracking-wider font-mono">OD</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-sm tracking-tight text-[#141413] font-mono uppercase group-hover:text-blue-700 transition-colors">
              {contactInfo.fullName}
            </div>
            <div className="text-[11px] text-zinc-700 font-mono leading-none mt-0.5">
              Web Technologies Specialist
            </div>
          </div>
        </a>

        {/* Retro Tab Navigation */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 py-1.5 text-xs lg:text-sm font-mono font-bold uppercase tracking-wider rounded transition-all duration-150 interactive-touch flex items-center whitespace-nowrap border-2 ${
                  isActive
                    ? 'bg-[#fffdf9] text-[#141413] border-[#141413] shadow-[3px_3px_0_#141413]'
                    : 'text-zinc-800 hover:text-[#141413] hover:bg-[#ebe3d5] border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Header CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-btn hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wide text-white bg-emerald-700 hover:bg-emerald-800 interactive-touch whitespace-nowrap"
            aria-label="Chat with Om Dohe on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          <a
            href="#contact"
            className="cyber-btn sm:hidden inline-flex items-center justify-center px-3 py-1.5 text-xs font-mono font-bold uppercase text-[#141413] bg-[#fffdf9] interactive-touch whitespace-nowrap"
          >
            Contact
          </a>
        </div>

      </div>
    </header>
  );
};
