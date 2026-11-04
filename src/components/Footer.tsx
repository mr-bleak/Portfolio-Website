import React from 'react';
import { footerData, contactInfo } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Me', href: '#me' },
    { label: 'Technologies', href: '#technologies' },
    { label: 'What I Provide', href: '#services' },
    { label: 'Contact me', href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/5 bg-[#080b11] pt-14 pb-24 md:pb-14 relative overflow-hidden">
      {/* Subtle bottom ambient line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-500/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote Callout Section with Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mx-auto text-center mb-12 space-y-3">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {footerData.quoteHeader}
          </h3>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed italic">
            &ldquo;{footerData.quote}&rdquo;
          </p>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Attribution */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-mono font-extrabold text-white text-sm tracking-wider">OM DOHE</span>
              <span className="text-slate-600">·</span>
              <span className="text-xs text-brand-accent font-medium">Web Technologies Specialist</span>
            </div>
            <p className="text-xs text-slate-500">
              © {footerData.copyrightYear} {contactInfo.fullName}. All rights reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-xs font-medium text-slate-400" aria-label="Footer Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top button with sleek hover transition */}
          <div>
            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white border border-white/5 transition-all duration-200 active:scale-95 interactive-touch hover:-translate-y-0.5"
              aria-label="Scroll back to top of the page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
