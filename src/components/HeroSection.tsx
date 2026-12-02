import React from 'react';
import { contactInfo, heroBioParagraphs } from '../data/portfolioData';
import { ArrowRight, MessageSquare, ShieldCheck, Search } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const whatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    contactInfo.whatsAppPreFill
  )}`;

  return (
    <section
      id="me"
      className="relative pt-8 sm:pt-12 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 border-b-2 border-[#141413]"
      aria-label="Profile and Introduction"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* ====================================================================
            MOBILE / TABLET HERO (< lg)
            ==================================================================== */}
        <div className="lg:hidden flex flex-col items-start space-y-5">

          {/* Retro Availability Stamp */}
          <div className="reveal-on-scroll delay-1 inline-flex items-center gap-2 px-3 py-1 bg-[#dcfce7] border-2 border-[#141413] shadow-[3px_3px_0_#141413] text-[#141413] text-[11px] font-mono font-bold uppercase tracking-wider">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="beacon-ring absolute inline-flex h-full w-full bg-emerald-600 opacity-75" />
              <span className="relative inline-flex h-2 w-2 bg-emerald-700" />
            </span>
            <span>Available for Projects</span>
          </div>

          {/* Mobile Retro Profile Card */}
          <div className="reveal-on-scroll delay-2 w-full flex items-center gap-4 p-4 bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413]">
            <div className="relative w-20 h-20 overflow-hidden bg-[#ebe3d5] shrink-0 border-2 border-[#141413]">
              <img
                src="/om-dohe.jpg"
                alt="Om Dohe — Web Technologies Specialist"
                width={80}
                height={80}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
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
          <div className="reveal-on-scroll delay-3 space-y-3 bg-[#fffdf9] border-2 border-[#141413] p-4 shadow-[4px_4px_0_#141413] text-[#27272a] text-sm leading-relaxed">
            {heroBioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Retro Value Stamps */}
          <div className="reveal-on-scroll delay-4 grid grid-cols-1 xs:grid-cols-2 gap-2.5 w-full">
            <div className="inline-flex items-center gap-2 bg-[#ebe3d5] px-3.5 py-2.5 border-2 border-[#141413] shadow-[3px_3px_0_#141413] text-xs font-mono font-bold text-[#141413]">
              <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
              <span>Passive Security Audits</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#ebe3d5] px-3.5 py-2.5 border-2 border-[#141413] shadow-[3px_3px_0_#141413] text-xs font-mono font-bold text-[#141413]">
              <Search className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Technical SEO Growth</span>
            </div>
          </div>

          {/* Mobile Action Buttons */}
          <div className="reveal-on-scroll delay-5 flex flex-col xs:flex-row items-stretch gap-3 w-full pt-1">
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

            {/* Retro Availability Tag */}
            <div className="reveal-on-scroll delay-1 inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#dcfce7] border-2 border-[#141413] shadow-[3px_3px_0_#141413] text-[#141413] text-xs font-mono font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="beacon-ring absolute inline-flex h-full w-full bg-emerald-600 opacity-75" />
                <span className="relative inline-flex h-2 w-2 bg-emerald-700" />
              </span>
              <span>Available for New Projects &amp; Website Audits</span>
            </div>

            {/* Classic Editorial Display Name & Mono Role */}
            <div className="reveal-on-scroll delay-2 space-y-2.5">
              <p className="inline-block px-2.5 py-1 bg-[#fef3c7] border-2 border-[#141413] text-xs font-mono font-bold text-[#141413] tracking-wider uppercase">
                {contactInfo.role}
              </p>
              <h1 className="retro-display text-6xl xl:text-7xl font-bold tracking-tight text-[#141413] leading-[1.05]">
                {contactInfo.fullName}
              </h1>
            </div>

            {/* Bio Framed Paper Card */}
            <div className="reveal-on-scroll delay-3 space-y-3 max-w-2xl bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413] p-6 text-[#27272a] text-base leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Retro Service Highlights */}
            <div className="reveal-on-scroll delay-4 flex flex-wrap items-center gap-3 text-xs font-mono font-bold text-[#141413]">
              <span className="inline-flex items-center gap-2 bg-[#ebe3d5] px-4 py-2 border-2 border-[#141413] shadow-[3px_3px_0_#141413]">
                <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Passive Website Security Audits</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-[#ebe3d5] px-4 py-2 border-2 border-[#141413] shadow-[3px_3px_0_#141413]">
                <Search className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>SEO &amp; Speed Optimization</span>
              </span>
            </div>

            {/* Tactile Retro Action Buttons */}
            <div className="reveal-on-scroll delay-5 pt-2 flex items-center gap-4">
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

          {/* Right Column: Classic Retro Window Frame Portrait */}
          <div className="reveal-on-scroll delay-3 col-span-5 flex justify-end">
            <div className="w-full max-w-[360px] xl:max-w-[380px] bg-[#fffdf9] border-2 border-[#141413] shadow-[7px_7px_0_#141413] glow-card">
              {/* Classic Retro Title Bar */}
              <div className="flex items-center justify-between px-3.5 py-2 bg-[#ebe3d5] border-b-2 border-[#141413]">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#141413]">
                  OM_DOHE.PORTRAIT
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 border border-[#141413] bg-[#fffdf9] block" />
                  <span className="w-2.5 h-2.5 border border-[#141413] bg-[#141413] block" />
                </div>
              </div>

              <div className="relative aspect-[3/4] w-full bg-[#ebe3d5] overflow-hidden border-b-2 border-[#141413]">
                <img
                  src="/om-dohe.jpg"
                  alt="Om Dohe — Web Technologies Specialist & Full-Stack Builder"
                  width={380}
                  height={506}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-4 bg-[#fffdf9]">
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
