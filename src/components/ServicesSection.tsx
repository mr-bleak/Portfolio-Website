import React from 'react';
import { servicesData, auditPromotionData, contactInfo } from '../data/portfolioData';
import {
  ShieldAlert,
  Search,
  Layout,
  Server,
  Lock,
  Workflow,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
  Mail,
} from 'lucide-react';

const serviceIcons: Record<string, React.ElementType> = {
  'service-security-audit': ShieldAlert,
  'service-seo-optimization': Search,
  'service-ui': Layout,
  'service-backend': Server,
  'service-auth-security': Lock,
  'service-custom-apps': Workflow,
};

export const ServicesSection: React.FC = () => {
  const auditWhatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    auditPromotionData.ctaWhatsAppText
  )}`;

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-24 border-b border-slate-200/70 relative"
      aria-label="Services, Security Audits and SEO Optimization"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1.5">
            Services &amp; Capabilities
          </p>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            What I Provide
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            End-to-end web engineering paired with Passive Website Security Audits and Technical SEO Optimization to protect your infrastructure and grow client conversions.
          </p>
        </div>

        {/* 6 Clean Executive Service Cards (Smooth GPU Dark Slate Hover, Zero Visual Clutter) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 mb-10 sm:mb-14">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Layout;
            const delayClass = `delay-${(index % 6) + 1}`;

            return (
              <div
                key={service.id}
                tabIndex={0}
                className={`reveal-on-scroll ${delayClass} service-card group p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
              >
                {/* GPU Compositor Dark Slate Hover Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    {/* Category Tag */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold transition-colors duration-300 ${
                          service.featured
                            ? 'bg-blue-600 text-white group-hover:bg-blue-500'
                            : 'bg-blue-50 text-blue-700 border border-blue-200/80 group-hover:bg-slate-800 group-hover:border-slate-700 group-hover:text-blue-300'
                        }`}
                      >
                        {service.category}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="flex items-start gap-3.5 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-white tracking-tight transition-colors duration-300 leading-snug pt-1">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 group-hover:text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="pt-3.5 border-t border-slate-100 group-hover:border-slate-800 space-y-2 transition-colors duration-300">
                    {service.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-700 group-hover:text-slate-200 transition-colors duration-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 group-hover:text-blue-400 shrink-0 mt-0.5 transition-colors duration-300" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Client-Attraction Promotion: Passive Security Audit & SEO Review */}
        <div className="reveal-on-scroll delay-2 rounded-2xl bg-slate-900 text-white p-6 sm:p-8 lg:p-10 shadow-lg border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-block px-3 py-1 rounded-md bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                {auditPromotionData.eyebrow}
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white">
                {auditPromotionData.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {auditPromotionData.description}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {auditPromotionData.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-200 bg-slate-800/70 border border-slate-700/70 rounded-xl p-3"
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
                className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-sm interactive-touch"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Request Audit on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                  'Request: Passive Website Security Audit & SEO Review'
                )}`}
                className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-semibold text-sm interactive-touch"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Send Site URL via Email</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
