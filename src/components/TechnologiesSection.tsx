import React, { useState, useMemo } from 'react';
import { 
  technologiesData, 
  arsenalHighlights 
} from '../data/portfolioData';
import { TechCategory } from '../types/portfolio';
import { 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Activity,
  Code2
} from 'lucide-react';

const categories: TechCategory[] = [
  'All Stack',
  'Frontend & UI',
  'Backend & APIs',
  'Database & Cloud',
  'Languages & Core',
];

export const TechnologiesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All Stack');

  const filteredTechnologies = useMemo(() => {
    if (selectedCategory === 'All Stack') {
      return technologiesData;
    }
    return technologiesData.filter((tech) => tech.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section 
      id="technologies" 
      className="py-16 sm:py-24 lg:py-28 border-b border-white/5 relative"
      aria-label="Technologies and Developer Toolchain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Staggered Scroll Reveal */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-accent text-xs font-semibold mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span className="font-mono">[ 02 ] Developer Toolchain</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Technologies
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg leading-relaxed">
            Languages, frameworks, and modern developer toolchains I leverage to engineer high-performance systems.
          </p>
        </div>

        {/* Filter Tabs with Active Cyber Accent */}
        <div className="reveal-on-scroll delay-2 flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-95 interactive-touch flex items-center gap-2 ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 border border-brand-400/40'
                    : 'bg-surface hover:bg-surface-light text-slate-300 hover:text-white border border-white/5'
                }`}
              >
                <span>{category}</span>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-subtle" />
                )}
              </button>
            );
          })}
        </div>

        {/* Technologies Grid with Magnetic Glow Cards & Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredTechnologies.map((tech, index) => {
            const staggerDelay = `delay-${(index % 4) + 1}`;
            return (
              <div
                key={tech.id}
                className={`reveal-on-scroll ${staggerDelay} glow-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group ${
                  tech.isFeatured
                    ? 'bg-gradient-to-b from-surface-light/90 to-surface border-brand-500/30 shadow-lg shadow-brand-950/40'
                    : 'bg-surface/80 hover:bg-surface'
                }`}
              >
                {/* Cyber Corner Marks for Featured Cards */}
                {tech.isFeatured && (
                  <>
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r border-brand-accent pointer-events-none" />
                    <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l border-brand-accent pointer-events-none" />
                  </>
                )}

                {/* Card Header */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide bg-brand-500/15 text-brand-accent border border-brand-500/25">
                      {tech.isFeatured && <Sparkles className="w-3 h-3 text-brand-400" />}
                      <span>{tech.badge}</span>
                    </div>

                    {/* Cyber Status Indicator with Beacon */}
                    <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                      <span>{tech.status}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-brand-accent transition-colors">
                    {tech.name}
                  </h3>
                  
                  <span className="text-[11px] text-slate-400 font-medium block mt-0.5 mb-3 font-mono">
                    {tech.category}
                  </span>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {tech.description}
                  </p>
                </div>

                {/* Tags / Sub-skills */}
                <div className="pt-3 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {tech.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/5 text-slate-300 border border-white/5 group-hover:border-white/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Key Arsenal Highlights Banner with Glow Card */}
        <div className="reveal-on-scroll delay-3 mt-12 sm:mt-16 rounded-2xl glow-card p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            
            <div className="flex items-start gap-3.5 pt-4 first:pt-0 md:pt-0 md:px-4 first:md:pl-0 group">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-accent shrink-0 group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base">
                  {arsenalHighlights[0].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {arsenalHighlights[0].description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-6 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base">
                  {arsenalHighlights[1].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {arsenalHighlights[1].description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:px-6 group">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm sm:text-base">
                  {arsenalHighlights[2].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {arsenalHighlights[2].description}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
