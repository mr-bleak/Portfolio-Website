import React from 'react';
import { contactInfo, heroBioParagraphs } from '../../data/portfolio';
import { ArrowRight, MessageSquare } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const whatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    contactInfo.whatsAppPreFill
  )}`;

  return (
    <section
      id="me"
      className="relative pt-6 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-24"
      aria-label="Profile and Introduction"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* ====================================================================
            MOBILE / TABLET HERO (< lg)
            ==================================================================== */}
        <div className="lg:hidden flex flex-col items-start space-y-5">

          {/* Mobile Retro Profile Card */}
          <div className="reveal-on-scroll delay-1 w-full flex items-center gap-4 p-4 bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413]">
            <div className="relative w-20 h-20 overflow-hidden bg-[#ebe3d5] shrink-0 border-2 border-[#141413]">
              <picture>
                <source srcSet="/om-dohe.webp" type="image/webp" />
                <img
                  src="/om-dohe.jpg"
                  alt="Om Dohe — Web Developer"
                  width={80}
                  height={80}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </picture>
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="retro-display text-2xl xs:text-3xl font-bold text-[#141413] tracking-tight leading-tight">
                {contactInfo.fullName}
              </h1>
              <p className="text-xs font-mono font-bold text-blue-700 leading-snug mt-1 uppercase tracking-wide">
                {contactInfo.role}
              </p>
            </div>
          </div>

          {/* Bio Copy */}
          <div className="reveal-on-scroll delay-2 space-y-3 bg-[#fffdf9] border-2 border-[#141413] p-4 shadow-[4px_4px_0_#141413] text-[#27272a] text-sm leading-relaxed">
            {heroBioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Mobile Action Buttons */}
          <div className="reveal-on-scroll delay-3 flex flex-col xs:flex-row items-stretch gap-3 w-full pt-1">
            <a
              href="#services"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white font-mono font-bold uppercase text-xs tracking-wider"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-mono font-bold uppercase text-xs tracking-wider"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>

        {/* ====================================================================
            DESKTOP RETRO EDITORIAL HERO (>= lg)
            ==================================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-center">

          {/* Left Column */}
          <div className="col-span-7 flex flex-col items-start space-y-6">

            <div className="reveal-on-scroll delay-1 space-y-2">
              <p className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase">
                {contactInfo.role}
              </p>
              <h1 className="retro-display text-6xl xl:text-7xl font-bold tracking-tight text-[#141413] leading-[1.05]">
                {contactInfo.fullName}
              </h1>
            </div>

            {/* Bio Framed Paper Card */}
            <div className="reveal-on-scroll delay-2 space-y-3 max-w-2xl bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413] p-6 text-[#27272a] text-base leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Tactile Retro Action Buttons */}
            <div className="reveal-on-scroll delay-3 pt-2 flex items-center gap-4">
              <a
                href="#services"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-700 hover:bg-blue-800 interactive-touch"
              >
                <span>View Services &amp; Audits</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-[#141413] bg-[#fffdf9] hover:bg-[#ebe3d5] interactive-touch"
              >
                <MessageSquare className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Clean Retro Portrait Card (No horizontal divider lines) */}
          <div className="reveal-on-scroll delay-2 col-span-5 flex justify-end">
            <div className="w-full max-w-[360px] xl:max-w-[380px] bg-[#fffdf9] border-2 border-[#141413] shadow-[7px_7px_0_#141413] glow-card p-3">
              <div className="relative aspect-[3/4] w-full bg-[#ebe3d5] overflow-hidden">
                <picture>
                  <source srcSet="/om-dohe.webp" type="image/webp" />
                  <img
                    src="/om-dohe.jpg"
                    alt="Om Dohe — Web Developer"
                    width={380}
                    height={506}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>

              <div className="pt-3 px-1 pb-1 bg-[#fffdf9]">
                <h2 className="retro-display text-lg font-bold text-[#141413] tracking-tight">
                  {contactInfo.fullName}
                </h2>
                <p className="text-xs font-mono text-zinc-700 mt-0.5">
                  {contactInfo.role}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
