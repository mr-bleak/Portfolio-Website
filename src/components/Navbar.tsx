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
    { id: 'me', label: 'About', href: '#me' },
    { id: 'technologies', label: 'Technologies', href: '#technologies' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full mobile-safe-glass transition-colors">
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand / Logo */}
        <a
          href="#me"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1 shrink-0"
          aria-label="Om Dohe - Home"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0">
            <span className="font-bold text-sm tracking-wider font-mono">OD</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-sm tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              {contactInfo.fullName}
            </div>
            <div className="text-[11px] text-slate-500 font-medium leading-none">
              Web Technologies Specialist
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3.5 py-2 text-xs lg:text-sm font-medium rounded-xl transition-colors duration-200 interactive-touch flex items-center whitespace-nowrap ${
                  isActive
                    ? 'text-blue-700 bg-blue-50/90 border border-blue-200/80 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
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
            className="cyber-btn hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs interactive-touch whitespace-nowrap"
            aria-label="Chat with Om Dohe on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-100 shrink-0" />
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-90 shrink-0" />
          </a>

          <a
            href="#contact"
            className="sm:hidden inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg interactive-touch whitespace-nowrap"
          >
            Contact
          </a>
        </div>

      </div>
    </header>
  );
};
