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
      className="py-10 sm:py-16 lg:py-24 border-b border-slate-200/70 relative"
      aria-label="Technologies and Developer Toolchain"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 2-second Scroll Fade-in */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-2">
            <Code2 className="w-3.5 h-3.5" />
            <span className="font-mono">[ 02 ] Developer Toolchain</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Technologies
          </h2>
          <p className="mt-2 text-slate-600 text-xs xs:text-sm sm:text-base lg:text-lg leading-relaxed">
            Languages, frameworks, and modern developer toolchains I leverage to engineer high-performance systems.
          </p>
        </div>

        {/* Android Material-Style Filter Chips with Horizontal Scroll */}
        <div className="reveal-on-scroll delay-2 flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0 touch-pan-x">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
                className={`whitespace-nowrap px-3.5 xs:px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 interactive-touch flex items-center gap-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 border border-blue-600 font-semibold'
                    : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200/90 shadow-xs'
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

        {/* Technologies Grid: Reshaped for Android Mobile Screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {filteredTechnologies.map((tech, idx) => (
            <div
              key={tech.id}
              className={`reveal-on-scroll delay-${(idx % 4) + 1} glow-card rounded-2xl p-4 sm:p-5 lg:p-6 flex flex-col justify-between group ${
                tech.isFeatured
                  ? 'bg-gradient-to-b from-blue-50/40 via-white to-white border-blue-200 shadow-md'
                  : 'bg-white'
              }`}
            >
              {tech.isFeatured && (
                <>
                  <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-blue-500 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-blue-500 pointer-events-none" />
                </>
              )}

              {/* Card Header & Content */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-semibold tracking-wide bg-blue-50 text-blue-700 border border-blue-200/80">
                    {tech.isFeatured && <Sparkles className="w-3 h-3 text-blue-600 shrink-0" />}
                    <span className="truncate">{tech.badge}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-700 font-mono font-medium shrink-0">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600" />
                    </span>
                    <span>{tech.status}</span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {tech.name}
                </h3>
                
                <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium block mt-0.5 mb-2 font-mono">
                  {tech.category}
                </span>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3.5">
                  {tech.description}
                </p>
              </div>

              {/* Tags / Sub-skills */}
              <div className="pt-2.5 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {tech.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] sm:text-[11px] font-mono rounded-md bg-slate-100 text-slate-700 border border-slate-200/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Key Arsenal Highlights Banner with 2-second Scroll Fade-in */}
        <div className="reveal-on-scroll delay-2 mt-8 sm:mt-12 lg:mt-16 rounded-2xl glow-card p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            
            <div className="flex items-start gap-3 pt-3 first:pt-0 sm:pt-0 sm:px-4 first:sm:pl-0 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                <Layers className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-slate-900 font-bold text-xs sm:text-base">
                  {arsenalHighlights[0].title}
                </h4>
                <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                  {arsenalHighlights[0].description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 sm:pt-0 sm:px-4 lg:px-6 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-slate-900 font-bold text-xs sm:text-base">
                  {arsenalHighlights[1].title}
                </h4>
                <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                  {arsenalHighlights[1].description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 sm:pt-0 sm:px-4 lg:px-6 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
                <Activity className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-slate-900 font-bold text-xs sm:text-base">
                  {arsenalHighlights[2].title}
                </h4>
                <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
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
