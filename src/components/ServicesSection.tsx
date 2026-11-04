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

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="py-16 sm:py-24 lg:py-28 border-b border-white/5 relative"
      aria-label="Services and Solutions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title with Staggered Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-accent text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span className="font-mono">[ 03 ] Core Deliverables</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            What I Can Provide
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg leading-relaxed">
            From modern responsive interfaces to battle-tested backend architecture and secure custom software, here is what I deliver for your business.
          </p>
        </div>

        {/* 6 Services Grid with Magnetic Glow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Layers;
            const staggerDelay = `delay-${index + 1}`;
            return (
              <div
                key={service.id}
                className={`reveal-on-scroll ${staggerDelay} glow-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group shadow-sm`}
              >
                <div>
                  {/* Top Bar: Index & Domain Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-xs font-bold text-brand-accent/80 tracking-wider">
                      [{service.index}]
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-brand-accent text-xs font-medium font-mono">
                      {service.badge}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-accent shrink-0 group-hover:bg-brand-500 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-brand-accent transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        {service.domain}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 mt-3">
                    {service.description}
                  </p>
                </div>

                {/* Key Highlights List */}
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2 font-mono">
                    Key Highlights
                  </span>
                  {service.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 group/item">
                      <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5 group-hover/item:text-brand-400 transition-colors" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
