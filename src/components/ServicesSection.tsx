import React from 'react';
import { servicesData, auditPromotionData, contactInfo } from '../data/portfolioData';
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
      className="py-12 sm:py-16 lg:py-24 border-b-2 border-[#141413] relative"
      aria-label="What I Provide — Websites, Web Apps, Security Audits and SEO"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* Retro Section Title */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <span className="inline-block px-2.5 py-1 bg-[#ebe3d5] border-2 border-[#141413] text-[11px] font-mono font-bold text-[#141413] uppercase tracking-wider mb-3">
            Services // What I Build &amp; Audit
          </span>
          <h2 className="retro-display text-3xl xs:text-4xl sm:text-5xl font-bold text-[#141413] tracking-tight">
            What I Provide
          </h2>
          <p className="mt-2.5 text-[#27272a] text-sm sm:text-base lg:text-lg leading-relaxed">
            Custom websites, personal portfolios, and full-stack web applications—alongside Passive Website Security Audits and SEO optimization to keep existing sites fast, visible, and secure.
          </p>
        </div>

        {/* 6 Retro Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 mb-10 sm:mb-14">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Globe;
            const delayClass = `delay-${(index % 6) + 1}`;

            return (
              <div
                key={service.id}
                tabIndex={0}
                className={`reveal-on-scroll ${delayClass} service-card group p-5 sm:p-6 flex flex-col justify-between relative focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
              >
                {/* Retro Dark Ink Hover Layer */}
                <div
                  className="absolute inset-0 bg-[#141413] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    {/* Retro Card Header Strip */}
                    <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-[#141413] group-hover:border-zinc-700 transition-colors duration-300">
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider border-2 border-[#141413] transition-colors duration-300 ${
                          service.featured
                            ? 'bg-[#fef3c7] text-[#141413] group-hover:bg-amber-400 group-hover:border-amber-300'
                            : 'bg-[#ebe3d5] text-[#141413] group-hover:bg-zinc-800 group-hover:text-[#f4efe6] group-hover:border-zinc-600'
                        }`}
                      >
                        {service.category}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="flex items-start gap-3.5 mb-3">
                      <div className="w-10 h-10 bg-[#ebe3d5] border-2 border-[#141413] flex items-center justify-center text-[#141413] shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-400 transition-colors duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="retro-display text-lg sm:text-xl font-bold text-[#141413] group-hover:text-[#f4efe6] tracking-tight transition-colors duration-300 leading-snug pt-0.5">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-[#27272a] group-hover:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-5 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  {/* Key Deliverables */}
                  <div className="pt-3.5 border-t-2 border-dashed border-zinc-300 group-hover:border-zinc-700 space-y-2 transition-colors duration-300">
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
              </div>
            );
          })}
        </div>

        {/* Retro Dark Terminal Promotion Card: Passive Security Audit & SEO Review */}
        <div className="reveal-on-scroll delay-2 bg-[#141413] text-[#f4efe6] border-2 border-[#141413] shadow-[7px_7px_0_#2563eb] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-block px-3 py-1 bg-[#fef3c7] border-2 border-[#f4efe6] text-[#141413] text-[11px] font-mono font-bold uppercase tracking-wider">
                {auditPromotionData.eyebrow}
              </span>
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
