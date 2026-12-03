import React from 'react';
import { contactInfo } from '../../data/portfolio';
import { ArrowUp } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full mobile-safe-glass text-[#f4efe6]">
      <div className="w-full max-w-[1440px] mx-auto px-3.5 xs:px-4 sm:px-8 lg:px-12 xl:px-16 h-[54px] sm:h-[70px] flex items-center justify-between gap-2 sm:gap-3">

        {/* Left: Profile Favicon + Name ("Om Dohe") + Speciality ("Web Developer") */}
        <a
          href="#me"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 py-0.5 shrink-0"
          aria-label="Om Dohe — Web Developer"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#ebe3d5] border-2 border-[#f4efe6] shadow-[2px_2px_0_#2563eb] sm:shadow-[3px_3px_0_#2563eb] overflow-hidden shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <img
              src="/favicon.png"
              alt="Om Dohe"
              width={36}
              height={36}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="retro-display font-bold text-sm sm:text-base tracking-tight text-[#f4efe6] group-hover:text-amber-300 transition-colors leading-tight">
              {contactInfo.fullName}
            </div>
            <div className="text-[10px] sm:text-xs text-amber-300 font-mono font-bold uppercase tracking-wider leading-none mt-0.5">
              {contactInfo.role}
            </div>
          </div>
        </a>

        {/* Right: Contact me button with upward-pointing arrow */}
        <a
          href="#contact"
          className="cyber-btn inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 border-2 border-[#f4efe6] shadow-[2px_2px_0_#f4efe6] sm:shadow-[3px_3px_0_#f4efe6] interactive-touch whitespace-nowrap shrink-0"
        >
          <span>Contact me</span>
          <ArrowUp className="w-3.5 h-3.5 shrink-0" />
        </a>

      </div>
    </header>
  );
};
