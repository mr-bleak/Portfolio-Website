import React, { useState, useEffect } from 'react';
import { User, ShieldCheck, MessageSquare } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('me');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['me', 'services', 'contact'];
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
    { id: 'me', label: 'About', href: '#me', icon: User },
    { id: 'services', label: 'Services', href: '#services', icon: ShieldCheck },
    { id: 'contact', label: 'Contact', href: '#contact', icon: MessageSquare },
  ];

  return (
    <aside
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#f4efe6] border-t-2 border-[#141413] px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 transition-all duration-150 interactive-touch border-2 ${
                isActive
                  ? 'bg-[#fffdf9] text-[#141413] border-[#141413] shadow-[2px_2px_0_#141413] font-bold'
                  : 'text-zinc-700 hover:text-[#141413] border-transparent font-medium'
              }`}
              aria-label={`Jump to ${item.label} section`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-blue-700' : ''}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider leading-none mt-0.5">{item.label}</span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};
