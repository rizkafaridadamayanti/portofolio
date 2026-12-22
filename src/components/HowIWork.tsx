import React, { useLayoutEffect, useRef } from 'react';
import { Search, PenTool, Hammer, Rocket } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/profile';
import { Chapter } from './Chapter';
import { gsap } from '../lib/gsap';

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  Search,
  PenTool,
  Hammer,
  Rocket,
};

export const HowIWork: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll('.how-card')) as HTMLElement[];
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(cards, { opacity: 0, scale: 0.92, y: 24 });
        gsap.to(cards, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        });
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set(cards, { opacity: 0, y: 18 });
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: 'top 84%', once: true },
        });
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <Chapter id="cara-kerja" num="05" railLabel="CARA KERJA" theme="light" kicker="Cara Kerja" title={<>Cara saya <em>bekerja.</em></>}>
      <div ref={rootRef}>
        <p className="chapter-intro">
          Pendekatan yang saya pakai dari ide awal sampai rilis — sederhana, terukur, dan fokus ke hasil.
        </p>
        <div className="how-grid">
          {JOURNEY_STEPS.map((s) => {
            const Icon = ICONS[s.icon] || Search;
            return (
              <div key={s.n} className="how-card">
                <div className="how-top">
                  <span className="how-num">{s.n}</span>
                  <span className="how-icon">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="how-title">{s.title}</h3>
                <p className="how-desc">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Chapter>
  );
};
