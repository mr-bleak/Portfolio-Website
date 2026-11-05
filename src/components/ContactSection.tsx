import React, { useState } from 'react';
import { contactInfo } from '../data/portfolioData';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  Sparkles, 
  Clock, 
  Copy, 
  Check, 
  ShieldCheck, 
  Zap, 
  UserCheck 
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
        
        {/* ====================================================================
            SECTION HEADER
            ==================================================================== */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-mono">[ 04 ] Get in Touch</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Contact me
          </h2>
          <p className="mt-2 text-slate-600 text-xs xs:text-sm sm:text-base lg:text-lg leading-relaxed">
            Let&apos;s build something great together. Open for freelance, startup, and business projects.
          </p>
        </div>

        {/* ====================================================================
            FEATURED PROJECT CALLOUT HERO CARD
            ==================================================================== */}
        <div className="reveal-on-scroll delay-2 mb-8 sm:mb-12 rounded-3xl glow-card p-5 sm:p-8 lg:p-10 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/60 border-blue-200/90 shadow-card-light relative overflow-hidden">
          
          {/* Subtle Ambient Backlight */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-400/10 via-indigo-300/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="space-y-3 max-w-2xl">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="font-mono">Available for New Projects · Fast Turnaround</span>
              </div>

              <h3 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Ready to Start a Project?
              </h3>
              
              <p className="text-xs xs:text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you need a full website build, UI revamp, custom web application, or backend systems, reach out directly below. I respond promptly to discuss timelines, scope, and technical deliverables.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-emerald-600/25 active:scale-95 interactive-touch border border-emerald-500/20"
              >
                <MessageSquare className="w-4 h-4 text-emerald-100 shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              <a
                href={`mailto:${contactInfo.email}`}
                className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 hover:text-blue-600 font-semibold text-xs sm:text-sm transition-all border border-slate-200/90 shadow-xs active:scale-95 interactive-touch"
              >
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* ====================================================================
            THE 4 DIRECT CONTACT GATEWAY CARDS
            Redesigned into a balanced, high-end 2x2 grid
            ==================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          
          {/* Card 1: WhatsApp (Instant Chat) */}
          <div className="reveal-on-scroll delay-2 rounded-2xl glow-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between group border-emerald-200/90 bg-gradient-to-br from-emerald-50/40 via-white to-white shadow-card-light">
            <div>
              {/* Badge & Top Bar */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-[11px] sm:text-xs font-semibold font-mono">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Quickest Response · Instant</span>
                </span>
                <span className="text-xs font-mono font-bold text-emerald-600 tracking-wider">
                  [ 01 ]
                </span>
              </div>

              {/* Title & Icon */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-600/30 group-hover:scale-105 transition-transform duration-300">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                    WhatsApp Chat
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Direct mobile conversation for rapid requirement scoping
                  </p>
                </div>
              </div>

              {/* Pre-fill message snippet */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 italic font-mono leading-relaxed mb-5">
                &ldquo;{contactInfo.whatsAppPreFill}&rdquo;
              </div>
            </div>

            {/* Action Button */}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 interactive-touch border border-emerald-500/20 shadow-sm"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>Open WhatsApp Chat</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Card 2: Phone / Voice Call */}
          <div className="reveal-on-scroll delay-2 rounded-2xl glow-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between group border-blue-200/90 bg-gradient-to-br from-blue-50/40 via-white to-white shadow-card-light">
            <div>
              {/* Badge & Top Bar */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-100/80 border border-blue-200 text-blue-800 text-[11px] sm:text-xs font-semibold font-mono">
                  <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Direct Line · Voice Sync</span>
                </span>
                <span className="text-xs font-mono font-bold text-blue-600 tracking-wider">
                  [ 02 ]
                </span>
              </div>

              {/* Title & Icon */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-blue-600/30 group-hover:scale-105 transition-transform duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                    Phone / Voice Call
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Immediate phone consultation, urgent queries & voice briefing
                  </p>
                </div>
              </div>

              {/* Number Tile with Copy Action */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 mb-5">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Direct Contact</span>
                  <span className="text-sm font-bold text-slate-900 tracking-wide font-mono">
                    {contactInfo.phoneDisplay}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.phoneDisplay, 'phone')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-blue-600 text-xs font-medium transition-all flex items-center gap-1.5 active:scale-95"
                  title="Copy Phone Number"
                >
                  {copiedType === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied!</span>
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

            {/* Action Button */}
            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 interactive-touch border border-blue-500/20 shadow-sm"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call Now ({contactInfo.phoneDisplay})</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Card 3: Email (Proposals & RFPs) */}
          <div className="reveal-on-scroll delay-3 rounded-2xl glow-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between group border-indigo-200/90 bg-gradient-to-br from-indigo-50/40 via-white to-white shadow-card-light">
            <div>
              {/* Badge & Top Bar */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-100/80 border border-indigo-200 text-indigo-800 text-[11px] sm:text-xs font-semibold font-mono">
                  <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Formal Proposals · 24h Response</span>
                </span>
                <span className="text-xs font-mono font-bold text-indigo-600 tracking-wider">
                  [ 03 ]
                </span>
              </div>

              {/* Title & Icon */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-indigo-600/30 group-hover:scale-105 transition-transform duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-700 transition-colors">
                    Direct Email
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Send project briefs, RFP specifications & detailed roadmaps
                  </p>
                </div>
              </div>

              {/* Email Tile with Copy Action */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 mb-5">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Official Email</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-wide font-mono truncate block">
                    {contactInfo.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-indigo-600 text-xs font-medium transition-all flex items-center gap-1.5 active:scale-95 shrink-0"
                  title="Copy Email Address"
                >
                  {copiedType === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied!</span>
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

            {/* Action Button */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 interactive-touch border border-indigo-500/20 shadow-sm"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Compose Email Directly</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Card 4: LinkedIn Profile (Professional Network) */}
          <div className="reveal-on-scroll delay-3 rounded-2xl glow-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between group border-sky-200/90 bg-gradient-to-br from-sky-50/40 via-white to-white shadow-card-light">
            <div>
              {/* Badge & Top Bar */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-100/80 border border-sky-200 text-sky-800 text-[11px] sm:text-xs font-semibold font-mono">
                  <LinkedInIcon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>Professional Network · Verified</span>
                </span>
                <span className="text-xs font-mono font-bold text-sky-600 tracking-wider">
                  [ 04 ]
                </span>
              </div>

              {/* Title & Icon */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-xl bg-[#0077b5] text-white flex items-center justify-center shrink-0 shadow-sm shadow-sky-600/30 group-hover:scale-105 transition-transform duration-300">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight group-hover:text-sky-700 transition-colors">
                    LinkedIn Connection
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Connect professionally, view verified experience & message
                  </p>
                </div>
              </div>

              {/* LinkedIn Handle Tile */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 mb-5">
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Public Profile</span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-wide font-mono truncate block">
                  linkedin.com/in/om-dohe-947435369
                </span>
              </div>
            </div>

            {/* Action Button */}
            <a
              href={contactInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0077b5] hover:bg-[#005f93] text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 interactive-touch border border-sky-500/20 shadow-sm"
            >
              <LinkedInIcon className="w-4 h-4 shrink-0" />
              <span>View Profile on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

        </div>

        {/* ====================================================================
            COLLABORATION GUARANTEES BOTTOM TRUST STRIP
            ==================================================================== */}
        <div className="reveal-on-scroll delay-4 rounded-2xl glow-card p-5 sm:p-6 bg-slate-50/80 border-slate-200/90 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
            
            <div className="flex items-start gap-3 pt-3 first:pt-0 md:pt-0 md:px-4 first:md:pl-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                <UserCheck className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-bold text-slate-900">
                  100% Direct Communication
                </h5>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Work directly with Om from scoping to final delivery — no intermediaries or agency overhead.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 md:pt-0 md:px-4">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-bold text-slate-900">
                  Rapid & Transparent Milestones
                </h5>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Continuous staging previews, clear architecture documentation, and sprint deliverables.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 md:pt-0 md:px-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-bold text-slate-900">
                  Production-Ready Quality
                </h5>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Strict TypeScript, zero-bloat Tailwind styling, OWASP security, and 60 FPS mobile responsiveness.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
