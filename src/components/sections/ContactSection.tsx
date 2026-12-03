import React, { useState } from 'react';
import { contactInfo } from '../../data/portfolio';
import {
  MessageSquare,
  Phone,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const whatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    contactInfo.whatsAppPreFill
  )}`;

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => {
        setCopiedType(null);
      }, 2000);
    }
  };

  return (
    <section
      id="contact"
      className="lg:min-h-[calc(100svh-5rem)] flex flex-col justify-center py-10 pb-12 sm:py-24 lg:py-32 mb-6 sm:mb-16 lg:mb-20 relative overflow-x-clip scroll-mt-16 sm:scroll-mt-20"
      aria-label="Contact Om Dohe"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* Section Header (Left -> Right) */}
        <div className="reveal-on-scroll reveal-left delay-1 max-w-3xl mb-7 sm:mb-12 lg:mb-14">
          <h2 className="retro-display text-3xl xs:text-4xl sm:text-5xl font-bold text-[#141413] tracking-tight">
            Contact me
          </h2>
          <p className="mt-2.5 sm:mt-3 text-[#27272a] text-sm sm:text-base lg:text-lg leading-relaxed">
            Available for web development, Passive Website Security Audits, and SEO optimization projects. Reach out directly through your preferred channel.
          </p>
        </div>

        {/* Retro 2x2 Direct Contact Grid (Alternating Right <-> Left Bounce) */}
        <address className="not-italic grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">

          {/* 1. WhatsApp (Right -> Left) */}
          <div className="reveal-on-scroll reveal-right delay-1 glow-card p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-11 h-11 bg-[#dcfce7] border-2 border-[#141413] text-emerald-800 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="retro-display text-xl font-bold text-[#141413]">WhatsApp</h3>
                <p className="text-xs sm:text-sm text-[#27272a] mt-1">
                  Quickest channel for project discussions, website audit requests, and scoping.
                </p>
              </div>
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 2. Email (Left -> Right) */}
          <div className="reveal-on-scroll reveal-left delay-2 glow-card p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 bg-[#dbeafe] border-2 border-[#141413] text-blue-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="retro-display text-xl font-bold text-[#141413]">Direct Email</h3>
                  <p className="text-xs sm:text-sm text-[#27272a] mt-1">
                    Send website URLs for security/SEO audits, briefs, or formal proposals.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#ebe3d5] border-2 border-[#141413] flex items-center justify-between gap-2 mb-4">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#141413] truncate">
                  {contactInfo.email}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  className="px-2.5 py-1 bg-[#fffdf9] hover:bg-[#f4efe6] border-2 border-[#141413] text-[#141413] text-xs font-mono font-bold uppercase transition-colors flex items-center gap-1.5 shrink-0"
                  aria-label="Copy Email Address"
                >
                  {copiedType === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={`mailto:${contactInfo.email}`}
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
            >
              <span>Send Email</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 3. Phone (Right -> Left) */}
          <div className="reveal-on-scroll reveal-right delay-3 glow-card p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 bg-[#fef3c7] border-2 border-[#141413] text-[#141413] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="retro-display text-xl font-bold text-[#141413]">Phone</h3>
                  <p className="text-xs sm:text-sm text-[#27272a] mt-1">
                    Direct call for urgent consultations and project alignment.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#ebe3d5] border-2 border-[#141413] flex items-center justify-between gap-2 mb-4">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#141413]">
                  {contactInfo.phoneDisplay}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.phoneDisplay, 'phone')}
                  className="px-2.5 py-1 bg-[#fffdf9] hover:bg-[#f4efe6] border-2 border-[#141413] text-[#141413] text-xs font-mono font-bold uppercase transition-colors flex items-center gap-1.5 shrink-0"
                  aria-label="Copy Phone Number"
                >
                  {copiedType === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#141413] hover:bg-zinc-800 text-[#f4efe6] font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
            >
              <span>Call {contactInfo.phoneDisplay}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 4. LinkedIn (Left -> Right) */}
          <div className="reveal-on-scroll reveal-left delay-4 glow-card p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 bg-[#e0f2fe] border-2 border-[#141413] text-[#0077b5] flex items-center justify-center shrink-0">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="retro-display text-xl font-bold text-[#141413]">LinkedIn</h3>
                  <p className="text-xs sm:text-sm text-[#27272a] mt-1">
                    Connect professionally for ongoing engineering and audit engagements.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#ebe3d5] border-2 border-[#141413] mb-4">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#141413] truncate block">
                  linkedin.com/in/om-dohe-947435369
                </span>
              </div>
            </div>

            <a
              href={contactInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0077b5] hover:bg-[#005f93] text-white font-mono font-bold uppercase text-xs tracking-wider interactive-touch"
            >
              <span>View LinkedIn Profile</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

        </address>

      </div>
    </section>
  );
};
