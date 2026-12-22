import React, { useLayoutEffect, useRef } from 'react';
import { Chapter } from './Chapter';
import { SKILLS_DATA } from '../data/skills';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { Terminal, Code2, Palette, Server, Layers } from 'lucide-react';
import { gsap } from '../lib/gsap';

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  Terminal,
  Code2,
  Palette,
  Server,
  Layers,
};

const SKILL_PROJECT_MAP: Record<string, string[]> = {
  Python: [],
  HTML: ['wanacafe', 'produktifku', 'nusastay'],
  CSS: ['produktifku', 'nusastay'],
  PHP: ['wanacafe'],
  'Vue.js': ['teman-belajar', 'finstart', 'nusastay'],
  Laravel: ['wanacafe'],
};

const TECH_LOGOS = [
  { name: 'Laravel', slug: 'laravel' },
  { name: 'Vue.js', slug: 'vuedotjs' },
  { name: 'React', slug: 'react' },
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Express', slug: 'express' },
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'Tailwind CSS', slug: 'tailwindcss' },
  { name: 'MySQL', slug: 'mysql' },
  { name: 'MongoDB', slug: 'mongodb' },
  { name: 'Docker', slug: 'docker' },
  { name: 'Python', slug: 'python' },
  { name: 'Supabase', slug: 'supabase' },
  { name: 'GitHub', slug: 'github' },
];

const getRelatedProjects = (skillName: string): Project[] =>
  (SKILL_PROJECT_MAP[skillName] ?? [])
    .map((id) => PROJECTS_DATA.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

export const Skills: React.FC<{ onOpen: (p: Project) => void }> = ({ onOpen }) => {
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    const setup = (horizontal: boolean) => {
      rowRefs.current.forEach((row: HTMLDivElement | null, i: number) => {
        if (!row) return;
        if (horizontal) {
          gsap.set(row, { opacity: 0, x: i % 2 === 0 ? -44 : 44 });
          gsap.to(row, {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 88%', once: true },
            onComplete: () => gsap.set(row, { clearProps: 'transform' }),
          });
        } else {
          gsap.set(row, { opacity: 0, y: 18 });
          gsap.to(row, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 90%', once: true },
            onComplete: () => gsap.set(row, { clearProps: 'transform' }),
          });
        }
      });
    };

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => setup(true));
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => setup(false));

    return () => mm.revert();
  }, []);

  return (
    <Chapter id="perkakas" num="04" path="stack" railLabel="KEAHLIAN" theme="light" kicker="Keahlian Teknis" title={<>Keahlian &amp; <em>alat kerja.</em></>}>
      <p className="chapter-intro">
        Ringkasan keahlian yang saya pakai sehari-hari dan proyek yang memakainya.
      </p>

      <div className="skills-grid">
        {SKILLS_DATA.map((skill, i) => {
          const Icon = ICONS[skill.icon] || Terminal;
          const related = getRelatedProjects(skill.name);
          return (
            <div
              key={skill.name}
              className="skill-card"
              ref={(el) => { rowRefs.current[i] = el; }}
            >
              <div className="skill-top">
                <span className="skill-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="skill-icon">
                  <Icon className="w-4 h-4" />
                </span>
              </div>

              <div className="skill-body">
                <div className="skill-head">
                  <h3>{skill.name}</h3>
                  <span className="skill-cat">{skill.category}</span>
                </div>
                <div className="skill-projects">
                  <span className="skill-projects-label">Dipakai di</span>
                  {related.length > 0 ? (
                    related.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className="skill-project"
                        onClick={() => onOpen(p)}
                      >
                        {p.title}
                      </button>
                    ))
                  ) : (
                    <span className="skill-project-empty">Belum ada proyek tertaut</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="tech-marquee" aria-label="Logo teknologi yang digunakan">
        <div className="tech-marquee-track">
          {[0, 1].map((copy) => (
            <div className="tech-marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {TECH_LOGOS.map((t) => (
                <div className="tech-logo" key={`${copy}-${t.name}`}>
                  <img
                    src={`https://cdn.simpleicons.org/${t.slug}/0a0a0a`}
                    alt=""
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <span>{t.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
};
