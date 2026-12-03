import React from 'react';
import { footerData, contactInfo } from '../../data/portfolio';
import { ArrowUp, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141413] text-[#f4efe6] py-10 sm:py-20 overflow-x-clip">
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16 space-y-8 sm:space-y-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-start">

          {/* Left: Retro Greeting & Brand Stamp */}
          <div className="lg:col-span-5 space-y-5 reveal-on-scroll reveal-left delay-1">
            <div className="bg-zinc-900 border-2 border-[#f4efe6] shadow-[4px_4px_0_#2563eb] sm:shadow-[6px_6px_0_#2563eb] p-5 sm:p-7 space-y-4">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-amber-300">
                Welcome // Let&apos;s Collaborate
              </p>

              <h2 className="retro-display text-xl xs:text-2xl sm:text-3xl font-bold text-white leading-snug">
                {footerData.greetingTitle}
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {footerData.greetingSubtitle}
              </p>

              <div className="pt-2 flex flex-col xs:flex-row xs:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 bg-blue-600 text-white border-2 border-[#f4efe6] font-mono font-bold text-xs uppercase tracking-wider">
                    {footerData.brandTitle}
                  </span>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                    {footerData.brandSubtitle}
                  </span>
                </div>

                <button
                  onClick={scrollToTop}
                  type="button"
                  className="cyber-btn inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#f4efe6] hover:bg-[#fef3c7] border-2 border-[#f4efe6] shadow-[3px_3px_0_#2563eb] text-xs font-mono font-bold uppercase tracking-wider text-[#141413] interactive-touch"
                  aria-label="Scroll back to top of the page"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5 text-blue-700" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Services Summary in Short Single Sentences */}
          <div className="lg:col-span-7 reveal-on-scroll reveal-right delay-2">
            <h3 className="font-mono font-bold text-xs uppercase tracking-widest text-amber-300 mb-4">
              Services Overview
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {footerData.serviceSummaries.map((item) => (
                <div
                  key={item.title}
                  className="bg-zinc-900/90 border-2 border-zinc-700 hover:border-amber-300 transition-colors p-4 flex items-start gap-3"
                >
                  <span className="w-5 h-5 bg-blue-600 text-white border border-[#f4efe6] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <h4 className="retro-display text-sm sm:text-base font-bold text-white leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright Note (No horizontal rule) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-400">
          <p>
            &copy; {footerData.copyrightYear} {contactInfo.fullName}. All rights reserved.
          </p>
          <p className="text-amber-300">
            Websites · Web Apps · Security Audits · SEO
          </p>
        </div>

      </div>
    </footer>
  );
};
