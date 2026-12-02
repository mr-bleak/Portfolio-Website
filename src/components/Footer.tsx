import React from 'react';
import { footerData, contactInfo } from '../data/portfolioData';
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
    <footer className="border-t-2 border-[#141413] bg-[#f4efe6] pt-8 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Brand & Copyright */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-mono font-bold text-[#141413] text-sm uppercase tracking-wider">
                {footerData.brandTitle}
              </span>
              <span className="text-[#141413] font-mono">//</span>
              <span className="text-xs font-mono text-zinc-700">
                {footerData.brandSubtitle}
              </span>
            </div>
            <p className="text-xs font-mono text-zinc-700">
              &copy; {footerData.copyrightYear} {contactInfo.fullName}. All rights reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-5 text-xs font-mono font-bold uppercase tracking-wider text-[#141413]" aria-label="Footer Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-blue-700 hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            type="button"
            className="cyber-btn inline-flex items-center gap-2 px-4 py-2 bg-[#fffdf9] hover:bg-[#ebe3d5] text-xs font-mono font-bold uppercase tracking-wider text-[#141413] interactive-touch"
            aria-label="Scroll back to top of the page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-700" />
          </button>

        </div>
      </div>
    </footer>
  );
};
