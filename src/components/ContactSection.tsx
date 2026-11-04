import React from 'react';
import { contactInfo } from '../data/portfolioData';
import { ContactForm } from './ContactForm';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  Sparkles,
  Clock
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
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const whatsAppUrl = `https://wa.me/${contactInfo.whatsAppNumber}?text=${encodeURIComponent(
    contactInfo.whatsAppPreFill
  )}`;

  return (
    <section 
      id="contact" 
      className="py-10 sm:py-16 lg:py-24 relative"
      aria-label="Contact Om Dohe"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 2-second Scroll Fade-in */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-6 sm:mb-10">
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

        {/* Project Callout Banner with 2-second Scroll Fade-in */}
        <div className="reveal-on-scroll delay-2 mb-6 sm:mb-10 rounded-2xl glow-card p-4 sm:p-6 lg:p-8 bg-gradient-to-r from-blue-50/70 via-white to-indigo-50/50 border-blue-200/80 shadow-card-light">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-base xs:text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
                Ready to Start a Project?
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                Whether you need a full website build, UI revamp, custom web application, or backend systems, reach out directly below.
              </p>
            </div>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-emerald-600/25 active:scale-95 shrink-0 interactive-touch border border-emerald-500/20"
            >
              <MessageSquare className="w-4 h-4 text-emerald-100 shrink-0" />
              <span>Start on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Main Grid: Direct Channels on Left, Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          
          {/* Left: Contact Channels with 2-second Scroll Fade-in */}
          <div className="reveal-on-scroll delay-2 lg:col-span-5 space-y-4 sm:space-y-5">
            
            {/* WhatsApp Featured Action Box */}
            <div className="rounded-2xl glow-card p-4 sm:p-5 space-y-3 border-emerald-200 bg-gradient-to-br from-emerald-50/60 via-white to-white shadow-card-light">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] sm:text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="font-mono">Quickest Response · Instant</span>
                </span>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">Chat on WhatsApp</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Direct mobile conversation for instant requirement scoping.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 italic font-mono leading-relaxed">
                &ldquo;{contactInfo.whatsAppPreFill}&rdquo;
              </div>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 interactive-touch border border-emerald-500/20 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp &rarr;</span>
              </a>
            </div>

            {/* Direct Channel Tiles - Optimized for Android touch */}
            <div className="space-y-2.5 sm:space-y-3">
              
              {/* Phone / Call */}
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white border border-slate-200/80 hover:border-blue-400 active:scale-98 transition-all duration-200 group interactive-touch shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 block">Phone / Call</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 tracking-wide truncate block group-hover:text-blue-600 transition-colors">
                    {contactInfo.phoneDisplay}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white border border-slate-200/80 hover:border-blue-400 active:scale-98 transition-all duration-200 group interactive-touch shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 block">Direct Email</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate block group-hover:text-blue-600 transition-colors">
                    {contactInfo.email}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href={contactInfo.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white border border-slate-200/80 hover:border-blue-400 active:scale-98 transition-all duration-200 group interactive-touch shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors shrink-0">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 block">LinkedIn Profile</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate block group-hover:text-blue-600 transition-colors">
                    in/om-dohe-947435369
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
              </a>

            </div>

          </div>

          {/* Right: Interactive Zod-Validated API Form with 2-second Scroll Fade-in */}
          <div className="reveal-on-scroll delay-3 lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
};
