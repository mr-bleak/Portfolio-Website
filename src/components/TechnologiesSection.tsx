import React, { useState, useMemo } from 'react';
import { technologiesData } from '../data/portfolioData';
import { TechCategory } from '../types/portfolio';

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
      className="py-12 sm:py-16 lg:py-24 border-b border-slate-200/70 relative"
      aria-label="Technologies and Core Stack"
    >
      <div className="max-w-7xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="reveal-on-scroll delay-1 max-w-3xl mb-6 sm:mb-10">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1.5">
            Core Technology Stack
          </p>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Technologies
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            Modern frameworks, languages, and infrastructure tools used to engineer reliable web systems.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="reveal-on-scroll delay-2 flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0 touch-pan-x">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 interactive-touch shrink-0 ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold shadow-xs'
                    : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200/90'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean 4-Column Technologies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {filteredTechnologies.map((tech, idx) => (
            <div
              key={tech.id}
              className={`reveal-on-scroll delay-${(idx % 4) + 1} glow-card rounded-2xl p-5 flex flex-col justify-between group bg-white`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80">
                    {tech.role}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {tech.name}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2 mb-4">
                  {tech.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {tech.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
