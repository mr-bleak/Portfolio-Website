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
      className="relative min-h-[calc(100svh-4.5rem)] sm:min-h-[calc(100svh-5rem)] flex items-center py-12 sm:py-16 lg:py-20 mb-20 sm:mb-28 lg:mb-36 overflow-x-clip"
      aria-label="Profile and Introduction"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* 1. Single Canonical Heading Block (Left -> Right on Load) */}
          <div className="lg:col-span-7 space-y-2.5 order-1">
            <div className="reveal-hero reveal-left delay-1 space-y-2">
              <p className="text-xs sm:text-sm font-mono font-bold text-blue-700 tracking-wider uppercase">
                {contactInfo.role}
              </p>
              <h1 className="retro-display text-4xl xs:text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#141413] leading-[1.06]">
                {contactInfo.fullName}
              </h1>
            </div>
          </div>

          {/* 2. Portrait Window Card (Right -> Left on Load) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-3 flex justify-center lg:justify-end order-2">
            <div className="reveal-hero reveal-right delay-2 w-full max-w-[320px] sm:max-w-[360px] xl:max-w-[400px] bg-[#fffdf9] border-2 border-[#141413] shadow-[7px_7px_0_#141413] glow-card p-3 sm:p-4">
              <div className="relative aspect-[3/4] w-full bg-[#ebe3d5] overflow-hidden">
                <picture>
                  <source srcSet="/om-dohe.webp" type="image/webp" />
                  <img
                    src="/om-dohe.jpg"
                    alt="Om Dohe — Web Developer"
                    width={400}
                    height={533}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>

              <div className="pt-3.5 px-1 pb-1 bg-[#fffdf9]">
                <h2 className="retro-display text-lg sm:text-xl font-bold text-[#141413] tracking-tight">
                  {contactInfo.fullName}
                </h2>
                <p className="text-xs font-mono text-zinc-700 mt-0.5 uppercase tracking-wide">
                  {contactInfo.role}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Bio Paper Card (Left -> Right on Load) */}
          <div className="lg:col-span-7 order-3">
            <div className="reveal-hero reveal-left delay-3 space-y-3.5 max-w-2xl bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413] p-5 sm:p-7 text-[#27272a] text-sm sm:text-base lg:text-lg leading-relaxed">
              {heroBioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 4. Tactile Action Buttons (Right -> Left on Load) */}
          <div className="lg:col-span-7 order-4">
            <div className="reveal-hero reveal-right delay-4 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3.5 sm:gap-4">
              <a
                href="#services"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-700 hover:bg-blue-800 interactive-touch"
              >
                <span>View Services &amp; Audits</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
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

        </div>
      </div>
    </section>
  );
};
