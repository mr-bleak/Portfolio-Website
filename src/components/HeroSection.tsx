import React from 'react';
import { 
  contactInfo, 
  heroBadges, 
  heroBioParagraphs 
} from '../data/portfolioData';
import { ArrowDown, MessageSquare, ShieldCheck, Zap } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section 
      id="me" 
      className="relative pt-4 sm:pt-10 md:pt-14 lg:pt-20 pb-12 sm:pb-16 lg:pb-28 overflow-hidden border-b border-slate-200/70"
      aria-label="Profile and Introduction"
    >
      {/* Background ambient lighting */}
      <div 
        className="absolute top-0 right-1/4 -z-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 left-6 -z-10 w-40 h-40 sm:w-60 sm:h-60 bg-indigo-300/15 rounded-full blur-3xl pointer-events-none animate-float-slow"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">
        
        {/* ====================================================================
            ANDROID / MOBILE DEDICATED HERO HEADER (< lg viewports)
            Reshaped & re-arranged specifically so Om's portrait, identity, and status
            are immediately visible above the fold on Android phone screens.
            ==================================================================== */}
        <div className="lg:hidden flex flex-col items-start space-y-4 mb-2">
          
          {/* Status Badges Row */}
          <div className="reveal-on-scroll delay-1 flex flex-wrap items-center gap-2 w-full">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold shadow-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span className="font-mono tracking-tight">{heroBadges[0]}</span>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-medium shadow-xs">
              <Zap className="w-3 h-3 text-blue-600 animate-pulse-subtle shrink-0" />
              <span>Full-Stack Specialist</span>
            </div>
          </div>

          {/* Android Mobile Profile Identity Card */}
          <div className="reveal-on-scroll delay-2 w-full flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
            {/* Portrait Thumbnail with rounded corners and ring */}
            <div className="relative w-20 h-20 xs:w-22 xs:h-22 rounded-xl overflow-hidden bg-slate-100 shrink-0 ring-2 ring-blue-500/20 shadow-xs">
              <img
                src="/om-dohe.jpg"
                alt="Om Dohe"
                width={88}
                height={88}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>

            {/* Profile Info beside portrait on Android */}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono text-blue-600 font-semibold tracking-wider uppercase">
                Hello, my name is
              </p>
              <h1 className="text-3xl xs:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                OM DOHE
              </h1>
              <p className="text-xs text-slate-500 font-medium leading-tight mt-0.5 truncate">
                {contactInfo.role}
              </p>
            </div>
          </div>

          {/* Biography Text for Mobile */}
          <div className="reveal-on-scroll delay-3 space-y-2.5 text-slate-600 text-[13px] xs:text-sm leading-relaxed p-1">
            {heroBioParagraphs.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Key Highlights Chips */}
          <div className="reveal-on-scroll delay-4 grid grid-cols-1 xs:grid-cols-2 gap-2 w-full pt-1">
            <div className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200/90 shadow-xs text-xs text-slate-700">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="font-medium">OWASP Defense-in-Depth</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200/90 shadow-xs text-xs text-slate-700">
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="font-medium">60 FPS Fluid Android UI</span>
            </div>
          </div>

          {/* Action Buttons for Mobile */}
          <div className="reveal-on-scroll delay-5 flex flex-col xs:flex-row items-stretch gap-2.5 w-full pt-2">
            <a
              href="#technologies"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs xs:text-sm shadow-md shadow-blue-500/25 active:scale-95 transition-transform"
            >
              <span>Explore Technologies</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <a
              href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-xs xs:text-sm shadow-sm active:scale-95 transition-transform"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-100" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>

        {/* ====================================================================
            DESKTOP / LARGE TABLET HERO LAYOUT (>= lg viewports)
            Maintains the spacious 2-column aesthetic on desktop displays.
            ==================================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text & Information */}
          <div className="col-span-7 flex flex-col items-start space-y-6">
            
            {/* Badges row */}
            <div className="reveal-on-scroll delay-1 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="font-mono tracking-tight">{heroBadges[0]}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-medium shadow-xs">
                <Zap className="w-3.5 h-3.5 text-blue-600 animate-pulse-subtle shrink-0" />
                <span>{heroBadges[1]}</span>
              </div>
            </div>

            {/* Main Greeting & Heading */}
            <div className="reveal-on-scroll delay-2 space-y-1">
              <p className="text-sm font-mono text-blue-600 font-semibold tracking-wider uppercase flex items-center gap-2">
                <span className="inline-block w-5 h-[1.5px] bg-blue-600" />
                Hello, my name is
              </p>
              <h1 className="text-7xl xl:text-8xl font-black tracking-tight text-slate-900 leading-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-950 via-slate-800 to-blue-900">
                  {contactInfo.heroDisplay}
                </span>
              </h1>
            </div>

            {/* Biography Copy */}
            <div className="reveal-on-scroll delay-3 space-y-4 max-w-2xl text-slate-600 text-base lg:text-lg leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Micro Highlights Pill */}
            <div className="reveal-on-scroll delay-4 pt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Defense-in-Depth Security</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>60 FPS Mobile-First Engineering</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="reveal-on-scroll delay-5 pt-3 flex items-center gap-4">
              <a
                href="#technologies"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] rounded-xl transition-all shadow-md shadow-blue-500/25 interactive-touch"
              >
                <span>Explore Technologies</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-emerald-500/50 active:scale-[0.98] rounded-xl transition-all interactive-touch shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Full Portrait Card */}
          <div className="reveal-on-scroll delay-3 col-span-5 flex justify-end">
            <div className="relative w-full max-w-[360px] xl:max-w-[380px] group">
              
              <div 
                className="absolute -inset-2 bg-gradient-to-b from-blue-400/20 via-indigo-300/15 to-transparent rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 transform translate-z-0" 
                aria-hidden="true" 
              />

              <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-card-light glow-card">
                
                <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute bottom-18 left-2.5 w-3 h-3 border-b-2 border-l-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute bottom-18 right-2.5 w-3 h-3 border-b-2 border-r-2 border-blue-500/60 z-10 pointer-events-none" />

                <div className="relative aspect-[3/4] w-full bg-slate-100 overflow-hidden">
                  <img
                    src="/om-dohe.jpg"
                    alt="Om Dohe - Web Technologies Specialist & Full-Stack Builder"
                    width={380}
                    height={506}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top filter brightness-[1.01] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
                </div>

                <div className="p-5 bg-white border-t border-slate-100 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-slate-900 tracking-tight truncate">
                      {contactInfo.fullName}
                    </h2>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 font-medium flex items-center gap-1.5 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-subtle" />
                      Full-Stack
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium truncate">
                    {contactInfo.role}
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
