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
      className="relative pt-6 sm:pt-12 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 border-b border-slate-200/70"
      aria-label="Profile and Introduction"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* ====================================================================
            MOBILE / TABLET HERO (< lg)
            ==================================================================== */}
        <div className="lg:hidden flex flex-col items-start space-y-5">

          {/* Availability Pill */}
          <div className="reveal-on-scroll delay-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span>Available for Projects</span>
          </div>

          {/* Mobile Identity Header */}
          <div className="reveal-on-scroll delay-2 w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 ring-1 ring-slate-200">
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
              <h1 className="text-2xl xs:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                {contactInfo.fullName}
              </h1>
              <p className="text-xs xs:text-sm text-blue-700 font-semibold leading-snug mt-0.5">
                {contactInfo.role}
              </p>
            </div>
          </div>

          {/* Bio Copy */}
          <div className="reveal-on-scroll delay-3 space-y-3 text-slate-600 text-sm leading-relaxed">
            {heroBioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Core Client Value Highlights */}
          <div className="reveal-on-scroll delay-4 grid grid-cols-1 xs:grid-cols-2 gap-2.5 w-full">
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Passive Website Security Audits</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 text-xs text-slate-700 font-medium">
              <Search className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Technical SEO Optimization</span>
            </div>
          </div>

          {/* Mobile Action Buttons */}
          <div className="reveal-on-scroll delay-5 flex flex-col xs:flex-row items-stretch gap-2.5 w-full pt-1">
            <a
              href="#services"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-emerald-100" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>

        {/* ====================================================================
            DESKTOP HERO (>= lg)
            ==================================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-center">

          {/* Left Column */}
          <div className="col-span-7 flex flex-col items-start space-y-6">

            {/* Status Pill */}
            <div className="reveal-on-scroll delay-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>Available for New Projects &amp; Website Audits</span>
            </div>

            {/* Name & Role */}
            <div className="reveal-on-scroll delay-2 space-y-2">
              <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
                {contactInfo.role}
              </p>
              <h1 className="text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-[1.08]">
                {contactInfo.fullName}
              </h1>
            </div>

            {/* Executive Bio */}
            <div className="reveal-on-scroll delay-3 space-y-4 max-w-2xl text-slate-600 text-base lg:text-lg leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Focused Client Pillars */}
            <div className="reveal-on-scroll delay-4 pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Passive Website Security Audits</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <Search className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>SEO &amp; Performance Optimization</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="reveal-on-scroll delay-5 pt-2 flex items-center gap-4">
              <a
                href="#services"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm interactive-touch"
              >
                <span>View Services &amp; Audits</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-emerald-500/50 rounded-xl interactive-touch shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Clean Editorial Portrait */}
          <div className="reveal-on-scroll delay-3 col-span-5 flex justify-end">
            <div className="w-full max-w-[350px] xl:max-w-[370px] rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-sm glow-card">
              <div className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                <img
                  src="/om-dohe.jpg"
                  alt="Om Dohe — Web Technologies Specialist & Full-Stack Builder"
                  width={370}
                  height={493}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 bg-white border-t border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                  {contactInfo.fullName}
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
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
