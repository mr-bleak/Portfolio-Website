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
      className="relative pt-6 sm:pt-12 md:pt-16 lg:pt-24 pb-14 sm:pb-20 lg:pb-32 overflow-hidden border-b border-slate-200/70"
      aria-label="Profile and Introduction"
    >
      {/* Background ambient lighting - responsive GPU transform & opacity */}
      <div 
        className="absolute top-0 right-1/4 -z-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 left-6 -z-10 w-40 h-40 sm:w-60 sm:h-60 bg-indigo-300/15 rounded-full blur-3xl pointer-events-none animate-float-slow"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Hero Text & Information */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-4 sm:space-y-6">
            
            {/* Badges row with staggered reveal and responsive wrapping */}
            <div className="reveal-on-scroll delay-1 flex flex-wrap items-center gap-2 sm:gap-2.5 w-full">
              {/* Active Availability Badge with Beacon Ring */}
              <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-semibold shadow-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="font-mono tracking-tight">{heroBadges[0]}</span>
              </div>

              {/* Title / Specialist Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] sm:text-xs font-medium shadow-xs">
                <Zap className="w-3.5 h-3.5 text-blue-600 animate-pulse-subtle shrink-0" />
                <span>{heroBadges[1]}</span>
              </div>
            </div>

            {/* Main Greeting & Fluid Big Heading */}
            <div className="reveal-on-scroll delay-2 space-y-1">
              <p className="text-xs sm:text-sm font-mono text-blue-600 font-semibold tracking-wider uppercase flex items-center gap-2">
                <span className="inline-block w-4 sm:w-5 h-[1.5px] bg-blue-600" />
                Hello, my name is
              </p>
              <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 leading-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-950 via-slate-800 to-blue-900">
                  {contactInfo.heroDisplay}
                </span>
              </h1>
            </div>

            {/* Biography Copy */}
            <div className="reveal-on-scroll delay-3 space-y-3 sm:space-y-4 max-w-2xl text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Micro Highlights Pill - Responsive Layout */}
            <div className="reveal-on-scroll delay-4 pt-1 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-2 sm:gap-3.5 text-xs font-medium text-slate-600 w-full xs:w-auto">
              <span className="inline-flex items-center gap-2 bg-white px-3 sm:px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Defense-in-Depth Security</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-white px-3 sm:px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-xs">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>60 FPS Mobile-First Engineering</span>
              </span>
            </div>

            {/* Action Buttons with Designer Polish - Responsive Stacking */}
            <div className="reveal-on-scroll delay-5 pt-2 sm:pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#technologies"
                className="cyber-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] rounded-xl transition-all shadow-md shadow-blue-500/25 interactive-touch"
              >
                <span>Explore Technologies</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-emerald-500/50 active:scale-[0.98] rounded-xl transition-all interactive-touch shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: High-Performance Portrait Card */}
          <div className="reveal-on-scroll delay-3 lg:col-span-5 flex justify-center lg:justify-end mt-4 sm:mt-6 lg:mt-0">
            <div className="relative w-full max-w-[270px] xs:max-w-[310px] sm:max-w-[340px] md:max-w-[360px] lg:max-w-[380px] group">
              
              {/* Subtle outer gradient halo */}
              <div 
                className="absolute -inset-2 bg-gradient-to-b from-blue-400/20 via-indigo-300/15 to-transparent rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 transform translate-z-0" 
                aria-hidden="true" 
              />

              {/* Card Container with Corner Brackets */}
              <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-card-light glow-card">
                
                {/* Designer Corner Highlight Accents */}
                <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute bottom-16 sm:bottom-18 left-2.5 w-3 h-3 border-b-2 border-l-2 border-blue-500/60 z-10 pointer-events-none" />
                <div className="absolute bottom-16 sm:bottom-18 right-2.5 w-3 h-3 border-b-2 border-r-2 border-blue-500/60 z-10 pointer-events-none" />

                {/* Image element with explicit dimensions & fetchpriority="high" to eliminate CLS */}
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
                  {/* Subtle light gradient overlay at the bottom for smooth transition */}
                  <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Overlay Label */}
                <div className="p-3.5 sm:p-5 bg-white border-t border-slate-100 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                      {contactInfo.fullName}
                    </h2>
                    <span className="text-[10px] sm:text-[11px] font-mono px-2 sm:px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 font-medium flex items-center gap-1.5 shrink-0">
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
