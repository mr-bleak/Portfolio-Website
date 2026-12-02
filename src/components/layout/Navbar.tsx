import React from 'react';
import { contactInfo } from '../../data/portfolio';
import { ArrowDownRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full mobile-safe-glass">
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">

        {/* Left: Profile Favicon + Name ("Om Dohe") + Speciality ("Web Developer") */}
        <a
          href="#me"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 p-1 shrink-0"
          aria-label="Om Dohe — Web Developer"
        >
          <div className="w-10 h-10 bg-[#ebe3d5] border-2 border-[#141413] shadow-[3px_3px_0_#141413] overflow-hidden shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <img
              src="/favicon.png"
              alt="Om Dohe"
              width={40}
              height={40}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="retro-display font-bold text-base sm:text-lg tracking-tight text-[#141413] group-hover:text-blue-700 transition-colors leading-tight">
              {contactInfo.fullName}
            </div>
            <div className="text-[11px] sm:text-xs text-zinc-700 font-mono font-bold uppercase tracking-wider leading-none mt-0.5">
              {contactInfo.role}
            </div>
          </div>
        </a>

        {/* Right: Contact me button */}
        <a
          href="#contact"
          className="cyber-btn inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-700 hover:bg-blue-800 interactive-touch whitespace-nowrap shrink-0"
        >
          <span>Contact me</span>
          <ArrowDownRight className="w-3.5 h-3.5 shrink-0" />
        </a>

      </div>
    </header>
  );
};
