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
      className="relative pt-8 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32 overflow-hidden border-b border-white/5"
      aria-label="Profile and Introduction"
    >
      {/* Background ambient lighting - strictly GPU transform & opacity, zero CPU layout cost */}
      <div 
        className="absolute top-0 right-1/4 -z-10 w-72 h-72 sm:w-96 sm:h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none animate-float-slow"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 left-10 -z-10 w-60 h-60 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none animate-float-slow"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Hero Text & Information */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Badges row with staggered reveal */}
            <div className="reveal-on-scroll delay-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Active Availability Badge with Beacon Ring */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] tracking-tight">{heroBadges[0]}</span>
              </div>

              {/* Title / Specialist Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/60 border border-brand-500/30 text-brand-accent text-xs font-medium">
                <Zap className="w-3.5 h-3.5 text-brand-400 animate-pulse-subtle" />
                <span>{heroBadges[1]}</span>
              </div>
            </div>

            {/* Main Greeting & Big Heading */}
            <div className="reveal-on-scroll delay-2 space-y-1">
              <p className="text-xs sm:text-sm font-mono text-brand-400 tracking-wider uppercase flex items-center gap-2">
                <span className="inline-block w-4 h-[1px] bg-brand-400" />
                Hello, my name is
              </p>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  {contactInfo.heroDisplay}
                </span>
              </h1>
            </div>

            {/* Biography Copy */}
            <div className="reveal-on-scroll delay-3 space-y-4 max-w-2xl text-slate-300 text-base sm:text-lg leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Micro Highlights Pill */}
            <div className="reveal-on-scroll delay-4 pt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/5">
                <ShieldCheck className="w-4 h-4 text-brand-accent" />
                <span>Defense-in-Depth Security</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>60 FPS Mobile-First Engineering</span>
              </span>
            </div>

            {/* Action Buttons with Cyber Shimmer */}
            <div className="reveal-on-scroll delay-5 pt-3 flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#technologies"
                className="cyber-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-brand-600 hover:bg-brand-500 active:scale-[0.98] rounded-xl transition-all shadow-lg shadow-brand-600/25 interactive-touch"
              >
                <span>Explore Technologies</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href={`https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(contactInfo.whatsAppPreFill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-200 bg-surface-light hover:bg-surface border border-white/10 hover:border-emerald-500/40 active:scale-[0.98] rounded-xl transition-all interactive-touch shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: High-Performance Portrait Card with Cyber Accents */}
          <div className="reveal-on-scroll delay-3 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
              
              {/* Subtle outer gradient halo (GPU opacity transition only) */}
              <div 
                className="absolute -inset-2 bg-gradient-to-b from-brand-500/20 via-brand-accent/20 to-transparent rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 transform translate-z-0" 
                aria-hidden="true" 
              />

              {/* Card Container with Corner Brackets */}
              <div className="relative rounded-2xl overflow-hidden bg-surface border border-white/10 shadow-2xl glow-card">
                
                {/* Cyber Corner Highlight Accents */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-brand-accent/60 z-10 pointer-events-none" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-brand-accent/60 z-10 pointer-events-none" />
                <div className="absolute bottom-16 left-2 w-3 h-3 border-b-2 border-l-2 border-brand-accent/60 z-10 pointer-events-none" />
                <div className="absolute bottom-16 right-2 w-3 h-3 border-b-2 border-r-2 border-brand-accent/60 z-10 pointer-events-none" />

                {/* Image element with explicit dimensions & fetchpriority="high" to eliminate CLS */}
                <div className="relative aspect-[3/4] w-full bg-surface-light overflow-hidden">
                  <img
                    src="/om-dohe.jpg"
                    alt="Om Dohe - Web Technologies Specialist & Full-Stack Builder"
                    width={380}
                    height={506}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Subtle dark gradient overlay at the bottom for typography contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Overlay Label */}
                <div className="p-4 sm:p-5 bg-surface/95 border-t border-white/5 space-y-1">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white tracking-tight">
                      {contactInfo.fullName}
                    </h2>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-accent border border-brand-500/30 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse-subtle" />
                      Full-Stack
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">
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
