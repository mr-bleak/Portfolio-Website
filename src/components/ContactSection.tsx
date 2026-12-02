import React, { useState } from 'react';
import { contactInfo } from '../data/portfolioData';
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
      className="py-12 sm:py-16 lg:py-24 relative"
      aria-label="Contact Om Dohe"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1.5">
            Get in Touch
          </p>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Contact me
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            Available for web development, Passive Website Security Audits, and SEO optimization projects. Reach out directly through your preferred channel.
          </p>
        </div>

        {/* Clean 2x2 Direct Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

          {/* 1. WhatsApp */}
          <div className="reveal-on-scroll delay-1 rounded-2xl glow-card p-5 sm:p-6 flex flex-col justify-between bg-white">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">WhatsApp</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Quickest channel for project discussions, website audit requests, and scoping.
                </p>
              </div>
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold interactive-touch shadow-xs"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 2. Email */}
          <div className="reveal-on-scroll delay-2 rounded-2xl glow-card p-5 sm:p-6 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-slate-900">Direct Email</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Send website URLs for security/SEO audits, briefs, or formal proposals.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 mb-4">
                <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                  {contactInfo.email}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-blue-600 text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0"
                  aria-label="Copy Email Address"
                >
                  {copiedType === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied</span>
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
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold interactive-touch shadow-xs"
            >
              <span>Send Email</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 3. Phone */}
          <div className="reveal-on-scroll delay-3 rounded-2xl glow-card p-5 sm:p-6 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Phone</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Direct call for urgent consultations and project alignment.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 mb-4">
                <span className="text-xs sm:text-sm font-semibold text-slate-900">
                  {contactInfo.phoneDisplay}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.phoneDisplay, 'phone')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-blue-600 text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0"
                  aria-label="Copy Phone Number"
                >
                  {copiedType === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied</span>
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
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold interactive-touch shadow-xs"
            >
              <span>Call {contactInfo.phoneDisplay}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* 4. LinkedIn */}
          <div className="reveal-on-scroll delay-4 rounded-2xl glow-card p-5 sm:p-6 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 text-[#0077b5] flex items-center justify-center shrink-0">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-slate-900">LinkedIn</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Connect professionally for ongoing engineering and audit engagements.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 mb-4">
                <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate block">
                  linkedin.com/in/om-dohe-947435369
                </span>
              </div>
            </div>

            <a
              href={contactInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0077b5] hover:bg-[#005f93] text-white text-sm font-semibold interactive-touch shadow-xs"
            >
              <span>View LinkedIn Profile</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
