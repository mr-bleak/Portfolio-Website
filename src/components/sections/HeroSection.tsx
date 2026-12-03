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
      className="relative flex items-center py-6 pb-10 sm:py-14 lg:min-h-[calc(100svh-70px)] lg:py-16 mb-10 sm:mb-24 lg:mb-36 overflow-x-clip"
      aria-label="Profile and Introduction"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

          {/* Portrait Card: First on Android/Mobile (order-1), Right Column on Desktop (lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="reveal-hero reveal-right delay-1 w-full max-w-[260px] xs:max-w-[290px] sm:max-w-[340px] xl:max-w-[400px] bg-[#fffdf9] border-2 border-[#141413] shadow-[5px_5px_0_#141413] sm:shadow-[7px_7px_0_#141413] glow-card p-2.5 sm:p-4">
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

              <div className="pt-3 px-1 pb-0.5 sm:pt-3.5 sm:pb-1 bg-[#fffdf9]">
                <h2 className="retro-display text-base sm:text-xl font-bold text-[#141413] tracking-tight">
                  {contactInfo.fullName}
                </h2>
                <p className="text-[11px] sm:text-xs font-mono text-zinc-700 mt-0.5 uppercase tracking-wide">
                  {contactInfo.role}
                </p>
              </div>
            </div>
          </div>

          {/* Name + Description Box paired with Action Buttons: After Portrait on Android (order-2), Left Column on Desktop (lg:order-1) */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-4 sm:gap-5">

            {/* Combined Retro Name Header + Description Box */}
            <div className="reveal-hero reveal-left delay-2 w-full max-w-2xl bg-[#fffdf9] border-2 border-[#141413] shadow-[4px_4px_0_#141413] sm:shadow-[6px_6px_0_#141413]">
              {/* Crisp White Pixelated Retro Name placed directly on Description Box */}
              <div className="bg-[#141413] px-4 xs:px-5 sm:px-7 py-3 sm:py-4">
                <h1 className="pixel-retro text-3xl xs:text-4xl sm:text-5xl xl:text-6xl text-white leading-none">
                  {contactInfo.fullName}
                </h1>
              </div>

              {/* Bio Description Copy */}
              <div className="space-y-3 p-4 xs:p-5 sm:p-6 text-[#27272a] text-sm sm:text-base lg:text-[17px] leading-relaxed">
                {heroBioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Tactile Action Buttons placed closely beneath Description Box */}
            <div className="reveal-hero reveal-right delay-3 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-3.5">
              <a
                href="#services"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-white bg-blue-700 hover:bg-blue-800 interactive-touch"
              >
                <span>View Services &amp; Audits</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-[#141413] bg-[#fffdf9] hover:bg-[#ebe3d5] interactive-touch"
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
