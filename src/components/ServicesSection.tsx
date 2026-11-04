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
      className="py-12 sm:py-20 lg:py-28 border-b border-slate-200/70 relative"
      aria-label="Services and Solutions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title with Staggered Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-2.5 sm:mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span className="font-mono">[ 03 ] Core Deliverables</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            What I Can Provide
          </h2>
          <p className="mt-2.5 sm:mt-3 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            From modern responsive interfaces to battle-tested backend architecture and secure custom software, here is what I deliver for your business.
          </p>
        </div>

        {/* 6 Services Grid with Magnetic Glow Cards - Responsive 1 -> 2 -> 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = serviceIcons[service.id] || Layers;
            const staggerDelay = `delay-${(index % 3) + 1}`;
            return (
              <div
                key={service.id}
                className={`reveal-on-scroll ${staggerDelay} glow-card rounded-2xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between group shadow-card-light`}
              >
                <div>
                  {/* Top Bar: Index & Domain Badge */}
                  <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                    <span className="font-mono text-xs font-bold text-blue-600 tracking-wider">
                      [{service.index}]
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200/80 text-blue-700 text-[11px] sm:text-xs font-medium font-mono">
                      {service.badge}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3 sm:gap-3.5 mb-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium truncate">
                        {service.domain}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 mt-2">
                    {service.description}
                  </p>
                </div>

                {/* Key Highlights List */}
                <div className="pt-3.5 sm:pt-4 border-t border-slate-100 space-y-1.5 sm:space-y-2">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5 sm:mb-2 font-mono">
                    Key Highlights
                  </span>
                  {service.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 group/item">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0 mt-0.5 group-hover/item:text-blue-500 transition-colors" />
                      <span className="leading-tight sm:leading-normal">{highlight}</span>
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
