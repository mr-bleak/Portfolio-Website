import React from 'react';
import { servicesData } from '../data/portfolioData';
import { 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Workflow, 
  Server, 
  ShieldCheck, 
  Cpu, 
  Lock 
} from 'lucide-react';

const serviceIcons: Record<string, React.ElementType> = {
  'service-01': Sparkles,
  'service-02': Cpu,
  'service-03': Server,
  'service-04': ShieldCheck,
  'service-05': Workflow,
  'service-06': Lock,
};

// Lightweight Vector 4-Point Sparkle Star
const StarGlitter: React.FC<{ className?: string; color: string }> = ({ className = '', color }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={`w-4 h-4 shrink-0 ${className}`}
    style={{ color }}
    aria-hidden="true"
  >
    <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
  </svg>
);

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="py-10 sm:py-16 lg:py-24 border-b border-slate-200/70 relative overflow-visible"
      aria-label="Services and Solutions"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">
        
        {/* Section Title with 2-second Scroll Fade-in */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span className="font-mono">[ 03 ] Core Deliverables</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            What I Can Provide
          </h2>
          <p className="mt-2 text-slate-600 text-xs xs:text-sm sm:text-base lg:text-lg leading-relaxed">
            From modern responsive interfaces to battle-tested backend architecture and secure custom software, here is what I deliver for your business.
          </p>
        </div>

        {/* 6 Services Grid with 2-second Scroll Fade-in + Lightweight 1.8s Glitter Burst & Compositor Dark Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-visible">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Layers;
            const delayClass = `delay-${(index % 6) + 1}`;

            return (
              <div
                key={service.id}
                tabIndex={0}
                className={`reveal-on-scroll ${delayClass} service-card-wrapper group cursor-pointer focus:outline-none`}
              >
                {/* ==========================================================
                    LIGHTWEIGHT GLITTER & SPRINKLES BURST LAYER
                    Decreased speed (1.8s graceful float), 100% GPU compositor
                    ========================================================== */}
                <div className="sprinkles-burst-layer" aria-hidden="true">
                  {/* Top-Left: Warm Gold Sparkle Star */}
                  <span className="glitter-particle p-tl top-2.5 left-2.5">
                    <StarGlitter color="#f59e0b" />
                  </span>

                  {/* Top-Right: Electric Cyan Sparkle Star */}
                  <span className="glitter-particle p-tr top-2.5 right-3">
                    <StarGlitter color="#38bdf8" />
                  </span>

                  {/* Bottom-Right: Lavender Violet Sparkle Star */}
                  <span className="glitter-particle p-br bottom-3 right-3">
                    <StarGlitter color="#c084fc" />
                  </span>

                  {/* Bottom-Left: Colorful Sprinkle Pill */}
                  <span className="glitter-particle p-bl bottom-3 left-3">
                    <span className="block w-4 h-1.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-400" />
                  </span>
                </div>

                {/* ==========================================================
                    THE SERVICE CARD BODY
                    Zero-Lag Dark Mode Morphing via Hardware-Accelerated Opacity
                    ========================================================== */}
                <div className="service-card p-4 sm:p-6 lg:p-7 flex flex-col justify-between h-full relative">
                  
                  {/* GPU Compositor-Accelerated Dark Theme Layer (Exact 1.4s Transition) */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-[#0c1222] via-[#090e1c] to-[#060a14] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-[1400ms] ease-out pointer-events-none rounded-[1.2rem]"
                    aria-hidden="true"
                  />

                  {/* Inner Content (Elevated above dark overlay) */}
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      {/* Top Bar: Index & Domain Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                        <span className="font-mono text-xs font-bold text-blue-600 group-hover:text-cyan-400 tracking-wider transition-colors duration-[1400ms]">
                          [{service.index}]
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-blue-50 border border-blue-200/80 text-blue-700 group-hover:bg-blue-950/80 group-hover:border-blue-400/40 group-hover:text-cyan-300 text-[10px] sm:text-xs font-medium font-mono transition-all duration-[1400ms]">
                          {service.badge}
                        </span>
                      </div>

                      {/* Icon & Title */}
                      <div className="flex items-start gap-3 sm:gap-3.5 mb-2.5">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 group-hover:scale-105 transition-all duration-[1400ms]">
                          <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-[1400ms] group-hover:scale-110" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 group-hover:text-white tracking-tight transition-colors duration-[1400ms]">
                            {service.title}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-cyan-300 font-medium truncate transition-colors duration-[1400ms]">
                            {service.domain}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-600 group-hover:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 transition-colors duration-[1400ms]">
                        {service.description}
                      </p>
                    </div>

                    {/* Key Highlights List */}
                    <div className="pt-3 border-t border-slate-100 group-hover:border-slate-800/80 space-y-1.5 sm:space-y-2 transition-colors duration-[1400ms]">
                      <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 group-hover:text-cyan-400 uppercase tracking-wider block mb-1 font-mono transition-colors duration-[1400ms]">
                        Key Highlights
                      </span>
                      {service.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 group-hover:text-slate-200 transition-colors duration-[1400ms]">
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 group-hover:text-cyan-400 shrink-0 mt-0.5 transition-colors duration-[1400ms]" />
                          <span className="leading-tight sm:leading-normal">{highlight}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
