import React, { useEffect, useState } from 'react';
import {
  Database,
  Server,
  Code2,
  Terminal,
  ShieldCheck,
  Globe,
  Cpu,
  Braces,
} from 'lucide-react';

interface WelcomeScreenProps {
  onFadeStart: () => void;
  onComplete: () => void;
}

const CONCEPT_ICONS = [
  { Icon: Database, label: 'Database', tx: '38px', ty: '-54px', rot: '-18deg', color: 'text-blue-700' },
  { Icon: Server, label: 'API', tx: '72px', ty: '-28px', rot: '16deg', color: 'text-emerald-700' },
  { Icon: Code2, label: 'Language', tx: '78px', ty: '14px', rot: '-12deg', color: 'text-indigo-700' },
  { Icon: Braces, label: 'Syntax', tx: '48px', ty: '54px', rot: '22deg', color: 'text-amber-700' },
  { Icon: Terminal, label: 'CLI', tx: '-10px', ty: '-62px', rot: '-14deg', color: 'text-[#141413]' },
  { Icon: ShieldCheck, label: 'Security', tx: '-16px', ty: '58px', rot: '14deg', color: 'text-blue-700' },
  { Icon: Globe, label: 'Web', tx: '22px', ty: '-72px', rot: '20deg', color: 'text-sky-700' },
  { Icon: Cpu, label: 'Systems', tx: '64px', ty: '-58px', rot: '-20deg', color: 'text-rose-700' },
];

/**
 * Centered retro Welcome screen with a 2.5s 300px × 25px blue loading bar,
 * concept-icon blast at the right edge upon reaching 100%, and smooth fade-out.
 */
export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onFadeStart, onComplete }) => {
  const [phase, setPhase] = useState<'loading' | 'blast' | 'fadeout'>('loading');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onFadeStart();
      onComplete();
      return;
    }

    // 2.5s loading bar reaches 100% -> trigger mini concept icons blast
    const blastTimer = window.setTimeout(() => {
      setPhase('blast');
    }, 2500);

    // Begin fade-out after burst peaks & trigger Hero entrance
    const fadeTimer = window.setTimeout(() => {
      setPhase('fadeout');
      onFadeStart();
    }, 3100);

    // Unmount cleanly once fade-out completes
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 3550);

    return () => {
      window.clearTimeout(blastTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFadeStart, onComplete]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 bg-[#f4efe6] flex items-center justify-center p-4 transition-opacity duration-[450ms] ease-out ${
        phase === 'fadeout' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        {/* Welcome Heading */}
        <p
          className="pixel-retro text-4xl xs:text-5xl text-[#141413] tracking-wide mb-5 select-none"
          style={{ textShadow: '3px 3px 0px #93c5fd' }}
        >
          Welcome
        </p>

        {/* 300px x 25px Blue Loading Bar with 2px Black Border */}
        <div className="relative w-[300px] max-w-[calc(100vw-2rem)] h-[25px] bg-[#fffdf9] border-2 border-[#141413] shadow-[4px_4px_0_#141413]">
          <div className="w-full h-full overflow-hidden">
            <div className="welcome-bar-fill w-full h-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 origin-left" />
          </div>

          {/* Concept Mini Icons Blast at the Loading Bar's Right End when hitting 100% */}
          {phase !== 'loading' && (
            <div className="absolute right-0 top-1/2 pointer-events-none">
              {CONCEPT_ICONS.map(({ Icon, label, tx, ty, rot, color }, idx) => (
                <div
                  key={label}
                  className="welcome-icon-blast absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-[#fffdf9] border-2 border-[#141413] shadow-[2px_2px_0_#141413] flex items-center justify-center"
                  style={
                    {
                      '--tx': tx,
                      '--ty': ty,
                      '--rot': rot,
                      animationDelay: `${idx * 20}ms`,
                    } as React.CSSProperties
                  }
                >
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
