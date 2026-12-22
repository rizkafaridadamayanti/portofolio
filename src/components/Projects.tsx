import React, { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { CompactProjectCard } from './CompactProjectCard';
import { gsap } from '../lib/gsap';

const BENTO_SPANS = ['span-7', 'span-5', 'span-5', 'span-7'];
const FEATURED_ORDER = ['finstart', 'safechat', 'kedataform', 'voice-to-text'];

interface ProjectsProps {
  onOpen: (p: Project) => void;
  onShowAll: () => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpen, onShowAll }) => {
  const rootRef = useRef<HTMLElement>(null);
  const featured = PROJECTS_DATA
    .filter((p) => p.featured)
    .sort((a, b) => FEATURED_ORDER.indexOf(a.id) - FEATURED_ORDER.indexOf(b.id));

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cells = Array.from(root.querySelectorAll('.showcase-cell')) as HTMLElement[];
    const index = root.querySelector<HTMLElement>('.section-index');
    const rule = root.querySelector<HTMLElement>('.showcase-rule');
    const titleLines = Array.from(root.querySelectorAll('.showcase-title-line > span')) as HTMLElement[];
    const desc = root.querySelector<HTMLElement>('.showcase-desc');
    const allRow = root.querySelector<HTMLElement>('.showcase-all-row');

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const header = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          defaults: { ease: 'power3.out' },
        });

        if (index) {
          gsap.set(index, { rotationX: -85, y: 18, opacity: 0, transformPerspective: 600 });
          header.to(index, { rotationX: 0, y: 0, opacity: 1, duration: 0.75 }, 0);
        }
        if (rule) {
          gsap.set(rule, { scaleX: 0 });
          header.to(rule, { scaleX: 1, duration: 0.65 }, 0.12);
        }
        if (titleLines.length) {
          gsap.set(titleLines, { yPercent: 115 });
          header.to(titleLines, { yPercent: 0, duration: 0.85, stagger: 0.08 }, 0.2);
        }
        if (desc) {
          gsap.set(desc, { opacity: 0, y: 16 });
          header.to(desc, { opacity: 1, y: 0, duration: 0.65 }, 0.45);
        }

        cells.forEach((cell, i) => {
          gsap.set(cell, { opacity: 0, x: i % 2 === 0 ? -60 : 60 });
          gsap.to(cell, {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: cell, start: 'top 88%', once: true },
          });
        });

        if (allRow) {
          gsap.set(allRow, { opacity: 0, y: 16 });
          gsap.to(allRow, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: { trigger: allRow, start: 'top 92%', once: true },
          });
        }
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const header = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: 'power3.out' },
        });

        if (index) {
          gsap.set(index, { y: 10, opacity: 0 });
          header.to(index, { y: 0, opacity: 1, duration: 0.6 }, 0);
        }
        if (rule) {
          gsap.set(rule, { scaleX: 0 });
          header.to(rule, { scaleX: 1, duration: 0.6 }, 0.08);
        }
        if (titleLines.length) {
          gsap.set(titleLines, { yPercent: 110 });
          header.to(titleLines, { yPercent: 0, duration: 0.65, stagger: 0.08 }, 0.14);
        }
        if (desc) {
          gsap.set(desc, { opacity: 0, y: 14 });
          header.to(desc, { opacity: 1, y: 0, duration: 0.6 }, 0.3);
        }

        cells.forEach((cell) => {
          gsap.set(cell, { opacity: 0, y: 24 });
          gsap.to(cell, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: { trigger: cell, start: 'top 90%', once: true },
          });
        });

        if (allRow) {
          gsap.set(allRow, { opacity: 0, y: 14 });
          gsap.to(allRow, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: allRow, start: 'top 94%', once: true },
          });
        }
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section id="karya" ref={rootRef} className="showcase section-light">
      <div className="showcase-inner">
        <div className="section-shell">
          <aside className="section-rail" aria-hidden="true">
            <span className="section-index">03</span>
            <span className="section-rail-line" />
            <span className="section-rail-label">PROYEK</span>
          </aside>

          <div className="section-main">
            <div className="showcase-kicker-row">
              <span className="chapter-kicker">Karya Pilihan</span>
              <span className="showcase-rule" aria-hidden="true" />
            </div>

            <div className="showcase-head">
              <h2 className="showcase-title">
                <span className="showcase-title-line"><span>Proyek yang</span></span>
                <span className="showcase-title-line"><span className="showcase-title-muted">saya banggakan</span></span>
              </h2>
              <p className="showcase-desc">
                Empat proyek unggulan yang menunjukkan cara saya membangun produk — dari masalah,
                solusi, sampai teknologi yang saya pakai.
              </p>
            </div>

            <div className="showcase-grid showcase-grid-bento">
              {featured.map((p, i) => (
                <div key={p.id} className={`showcase-cell ${BENTO_SPANS[i] ?? 'span-6'}`}>
                  <CompactProjectCard project={p} onOpen={onOpen} />
                </div>
              ))}
            </div>

            <div className="showcase-all-row">
              <a
                href="/proyek"
                onClick={(e) => { e.preventDefault(); onShowAll(); }}
                className="showcase-all-btn"
              >
                Lihat Semua Proyek
                <span>{PROJECTS_DATA.length} proyek</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
