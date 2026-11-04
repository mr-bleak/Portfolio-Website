import React, { useState, useEffect } from 'react';
import { User, Cpu, Layers, MessageSquare } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('me');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['me', 'technologies', 'services', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'me', label: 'Me', href: '#me', icon: User },
    { id: 'technologies', label: 'Stack', href: '#technologies', icon: Cpu },
    { id: 'services', label: 'Services', href: '#services', icon: Layers },
    { id: 'contact', label: 'Contact', href: '#contact', icon: MessageSquare },
  ];

  return (
    <aside 
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0c101a] border-t border-white/10 px-3 pt-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-2xl"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 active:scale-95 interactive-touch ${
                isActive 
                  ? 'text-brand-accent bg-brand-500/15 font-semibold shadow-inner' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              aria-label={`Jump to ${item.label} section`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 mb-0.5 transition-transform duration-200 ${isActive ? 'scale-110 text-brand-accent' : ''}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse-subtle" />
                )}
              </div>
              <span className="text-[11px] tracking-tight">{item.label}</span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};
