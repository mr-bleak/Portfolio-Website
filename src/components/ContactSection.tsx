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
      className="py-16 sm:py-24 lg:py-28 relative"
      aria-label="Contact Om Dohe"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Staggered Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-accent text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-mono">[ 04 ] Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Contact me
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg leading-relaxed">
            Let&apos;s build something great together. Open for freelance, startup, and business projects.
          </p>
        </div>

        {/* Project Callout Banner with Magnetic Glow */}
        <div className="reveal-on-scroll delay-2 mb-12 rounded-2xl glow-card p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Ready to Start a Project?
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you need a full website build, UI revamp, custom web application, or backend systems, reach out directly below.
              </p>
            </div>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-950/50 active:scale-[0.98] shrink-0 interactive-touch border border-emerald-500/30"
            >
              <MessageSquare className="w-4 h-4 text-emerald-200" />
              <span>Start on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Main Grid: Direct Channels on Left, Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Featured Action Box with Emerald Glow */}
            <div className="reveal-on-scroll delay-3 rounded-2xl glow-card p-6 space-y-4 border-emerald-500/30">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-mono text-[11px]">Quickest Response · Instant Message</span>
                </span>
              </div>

              <div>
                <h4 className="text-xl font-bold text-white tracking-tight">Chat on WhatsApp</h4>
                <p className="text-xs text-slate-300 mt-1">
                  Direct mobile conversation for instant requirement scoping.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-light/80 border border-white/5 text-xs text-slate-300 italic font-mono">
                &ldquo;{contactInfo.whatsAppPreFill}&rdquo;
              </div>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all active:scale-[0.98] interactive-touch border border-emerald-500/40"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp &rarr;</span>
              </a>
            </div>

            {/* Direct Channel Cards with Smooth Transform */}
            <div className="reveal-on-scroll delay-4 space-y-3">
              
              {/* Phone / Call */}
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/5 hover:border-brand-500/30 transition-all duration-200 group interactive-touch hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-brand-accent group-hover:bg-brand-500/10 transition-colors shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-mono text-slate-400 block">Phone / Call</span>
                  <span className="text-sm font-semibold text-white tracking-wide truncate block group-hover:text-brand-accent transition-colors">
                    {contactInfo.phoneDisplay}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand-accent transition-colors shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/5 hover:border-brand-500/30 transition-all duration-200 group interactive-touch hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-brand-accent group-hover:bg-brand-500/10 transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-mono text-slate-400 block">Direct Email</span>
                  <span className="text-sm font-semibold text-white truncate block group-hover:text-brand-accent transition-colors">
                    {contactInfo.email}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand-accent transition-colors shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* LinkedIn */}
              <a
                href={contactInfo.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/5 hover:border-brand-500/30 transition-all duration-200 group interactive-touch hover:translate-x-1"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-brand-accent group-hover:bg-brand-500/10 transition-colors shrink-0">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-mono text-slate-400 block">LinkedIn Profile</span>
                  <span className="text-sm font-semibold text-white truncate block group-hover:text-brand-accent transition-colors">
                    in/om-dohe-947435369
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand-accent transition-colors shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

            </div>

          </div>

          {/* Right: Interactive Zod-Validated API Form */}
          <div className="reveal-on-scroll delay-3 lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
};
