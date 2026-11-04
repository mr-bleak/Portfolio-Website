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
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 border-t border-slate-200/90 px-2 xs:px-3 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-xl"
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
              className={`flex flex-col items-center justify-center py-1 px-2.5 xs:px-3 rounded-xl transition-all duration-200 active:scale-95 interactive-touch shrink-0 ${
                isActive 
                  ? 'text-blue-600 bg-blue-50/90 font-semibold shadow-xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              aria-label={`Jump to ${item.label} section`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative">
                <Icon className={`w-4.5 h-4.5 xs:w-5 xs:h-5 mb-0.5 transition-transform duration-200 ${isActive ? 'scale-110 text-blue-600' : ''}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-subtle" />
                )}
              </div>
              <span className="text-[10px] xs:text-[11px] tracking-tight leading-none mt-0.5">{item.label}</span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};
