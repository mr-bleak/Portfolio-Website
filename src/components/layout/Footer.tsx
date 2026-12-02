import React from 'react';
import { footerData, contactInfo } from '../../data/portfolio';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '#me' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#141413] text-[#f4efe6] py-12 sm:py-16 overflow-x-clip">
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Retro Highlighted Brand & Copyright */}
          <div className="reveal-on-scroll reveal-left delay-1 text-center md:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <span className="inline-block px-2.5 py-1 bg-[#fef3c7] text-[#141413] border-2 border-[#f4efe6] shadow-[3px_3px_0_#2563eb] font-mono font-bold text-xs sm:text-sm uppercase tracking-wider">
                {footerData.brandTitle}
              </span>
              <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-amber-300">
                {footerData.brandSubtitle}
              </span>
            </div>
            <p className="text-xs font-mono text-zinc-400 pt-1">
              &copy; {footerData.copyrightYear} {contactInfo.fullName}. All rights reserved.
            </p>
          </div>

          {/* Highlighted Retro Navigation Links */}
          <nav
            className="reveal-on-scroll reveal-right delay-2 flex flex-wrap justify-center gap-3 sm:gap-4 text-xs font-mono font-bold uppercase tracking-wider"
            aria-label="Footer Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-blue-600 text-[#f4efe6] hover:text-white border-2 border-zinc-700 hover:border-[#f4efe6] shadow-[2px_2px_0_#2563eb] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Retro Tactile Back to Top Button */}
          <div className="reveal-on-scroll reveal-left delay-3">
            <button
              onClick={scrollToTop}
              type="button"
              className="cyber-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#f4efe6] hover:bg-[#fef3c7] border-2 border-[#f4efe6] shadow-[4px_4px_0_#2563eb] text-xs font-mono font-bold uppercase tracking-wider text-[#141413] interactive-touch"
              aria-label="Scroll back to top of the page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-blue-700" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};
