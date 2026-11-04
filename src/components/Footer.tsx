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
    <footer className="border-t border-slate-200/80 bg-slate-100/60 pt-10 sm:pt-14 pb-28 md:pb-14 relative overflow-hidden">
      {/* Subtle top ambient separator */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote Callout Section with Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mx-auto text-center mb-8 sm:mb-12 space-y-2.5 sm:space-y-3">
          <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {footerData.quoteHeader}
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed italic max-w-2xl mx-auto px-2">
            &ldquo;{footerData.quote}&rdquo;
          </p>
        </div>

        <div className="reveal-on-scroll delay-2 border-t border-slate-200/80 pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
          
          {/* Brand & Attribution */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-mono font-extrabold text-slate-900 text-xs sm:text-sm tracking-wider">OM DOHE</span>
              <span className="text-slate-400">·</span>
              <span className="text-xs text-blue-600 font-medium">Web Technologies Specialist</span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500">
              © {footerData.copyrightYear} {contactInfo.fullName}. All rights reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600" aria-label="Footer Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-blue-600 transition-colors font-medium"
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
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 hover:text-blue-600 border border-slate-200/90 shadow-xs hover:border-blue-300 transition-all duration-200 active:scale-95 interactive-touch hover:-translate-y-0.5"
              aria-label="Scroll back to top of the page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
