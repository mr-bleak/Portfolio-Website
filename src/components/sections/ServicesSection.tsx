import React from 'react';
import { servicesData, auditPromotionData, contactInfo } from '../../data/portfolio';
import {
  Globe,
  UserCheck,
  Layers,
  Lock,
  ShieldAlert,
  Search,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
  Mail,
} from 'lucide-react';

const serviceIcons: Record<string, React.ElementType> = {
  'service-business-websites': Globe,
  'service-portfolios': UserCheck,
  'service-webapps': Layers,
  'service-hardening': Lock,
  'service-security-audit': ShieldAlert,
  'service-seo-optimization': Search,
};

export const ServicesSection: React.FC = () => {
  const auditWhatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    auditPromotionData.ctaWhatsAppText
  )}`;

  return (
    <section
      id="services"
      className="lg:min-h-[calc(100svh-5rem)] flex flex-col justify-start pt-10 pb-12 sm:pt-[68px] sm:pb-28 lg:pt-[76px] lg:pb-32 mb-10 sm:mb-24 lg:mb-36 relative overflow-x-clip scroll-mt-16 sm:scroll-mt-20"
      aria-label="Services — Websites, Web Apps, Security Audits and SEO"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* Section Title (Left -> Right) */}
        <div className="reveal-on-scroll reveal-left delay-1 max-w-3xl mb-7 sm:mb-12 lg:mb-14">
          <h2 className="retro-display text-3xl xs:text-4xl sm:text-5xl font-bold text-[#141413] tracking-tight">
            Services
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[#27272a] text-sm sm:text-base lg:text-lg leading-relaxed">
            Custom websites, personal portfolios, and full-stack web applications—alongside Passive Website Security Audits and SEO optimization to keep existing sites fast, visible, and secure.
          </p>
        </div>

        {/* 6 Retro Service Cards (Strictly Alternating Right <-> Left Bounce) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-14 lg:mb-16">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Globe;
            const directionClass = index % 2 === 0 ? 'reveal-right' : 'reveal-left';
            const delayClass = `delay-${(index % 3) + 1}`;

            return (
              <article
                key={service.id}
                tabIndex={0}
                className={`reveal-on-scroll ${directionClass} ${delayClass} service-card group p-5 sm:p-7 flex flex-col justify-between relative focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
              >
                {/* Retro Dark Ink Hover Layer */}
                <div
                  className="absolute inset-0 bg-[#141413] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-start gap-3.5 mb-3.5">
                      <div className="w-10 h-10 bg-[#ebe3d5] border-2 border-[#141413] flex items-center justify-center text-[#141413] shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-400 transition-colors duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="retro-display text-lg sm:text-xl font-bold text-[#141413] group-hover:text-[#f4efe6] tracking-tight transition-colors duration-300 leading-snug pt-0.5">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-[#27272a] group-hover:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-5 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {service.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs font-medium text-[#141413] group-hover:text-zinc-200 transition-colors duration-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-700 group-hover:text-amber-400 shrink-0 mt-0.5 transition-colors duration-300" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Client-Attraction Banner (Right -> Left Bounce) */}
        <div className="reveal-on-scroll reveal-right delay-2 bg-[#141413] text-[#f4efe6] border-2 border-[#141413] shadow-[5px_5px_0_#2563eb] sm:shadow-[7px_7px_0_#2563eb] p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                {auditPromotionData.eyebrow}
              </p>
              <h3 className="retro-display text-2xl sm:text-3xl font-bold tracking-tight text-[#f4efe6]">
                {auditPromotionData.title}
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {auditPromotionData.description}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {auditPromotionData.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs font-mono text-[#f4efe6] bg-zinc-900 border-2 border-zinc-700 p-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={auditWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-[#f4efe6] shadow-[4px_4px_0_#2563eb] font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Send Site on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                  'Request: Passive Website Security Audit & SEO Review'
                )}`}
                className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#f4efe6] hover:bg-[#ebe3d5] text-[#141413] border-2 border-[#f4efe6] shadow-[4px_4px_0_#2563eb] font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
              >
                <Mail className="w-4 h-4 text-blue-700 shrink-0" />
                <span>Email Your Site URL</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
