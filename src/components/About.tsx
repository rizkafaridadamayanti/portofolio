import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE } from '../data/profile';
import { Chapter } from './Chapter';
import { gsap } from '../lib/gsap';

const CAPABILITIES = [
  'Pengembangan Web',
  'Desain UI/UX',
  'Pemecahan Masalah',
  'Komunikasi',
];

const jump = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const About: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set('.about-intro', { opacity: 0, x: -60 });
        gsap.set('.about-profile-card', { opacity: 0, x: 60 });
        gsap.set('.exp-item', { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' });
        gsap.set('.exp-node', { scale: 0 });

        tl.to('.about-intro', { opacity: 1, x: 0, duration: 0.8 }, 0)
          .to('.about-profile-card', { opacity: 1, x: 0, duration: 0.8 }, 0.1)
          .to('.exp-item', { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, stagger: 0.12 }, 0.25)
          .to('.exp-node', { scale: 1, duration: 0.6, stagger: 0.12 }, 0.35);
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set('.about-intro', { opacity: 0, y: 20 });
        gsap.set('.about-profile-card', { opacity: 0, y: 20 });
        gsap.set('.exp-item', { opacity: 0, y: 20 });
        gsap.set('.exp-node', { scale: 0 });

        tl.to('.about-intro', { opacity: 1, y: 0, duration: 0.65 }, 0)
          .to('.about-profile-card', { opacity: 1, y: 0, duration: 0.65 }, 0.08)
          .to('.exp-item', { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.15)
          .to('.exp-node', { scale: 1, duration: 0.6, stagger: 0.08 }, 0.2);
      });
    }, root);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <Chapter id="tentang" num="02" path="about" railLabel="TENTANG" theme="light" kicker="Siapa Saya" title={<>Tentang <em>saya.</em></>}>
      <div ref={rootRef}>
        <div className="about-layout">
          <div className="about-intro">
            <span className="label">Siapa saya</span>
            <h3 className="about-greeting">
              <span className="about-hash">#</span> {PERSONAL_INFO.greeting},
            </h3>
            <p className="about-bio">{PERSONAL_INFO.bio}</p>

            <ul className="about-capabilities">
              {CAPABILITIES.map((c, i) => (
                <li key={c}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {c}
                </li>
              ))}
            </ul>

            <button onClick={() => jump('kontak')} className="btn-blue mt-8">
              Mari berbincang <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="about-side">
            <div className="info-card about-profile-card">
              <span className="label">Profil Singkat</span>
              <div className="info-row">
                <span>Status</span>
                <strong className="info-status">
                  <span className="info-dot" />
                  {PERSONAL_INFO.status}
                </strong>
              </div>
              <div className="info-row">
                <span>Peran</span>
                <strong>{PERSONAL_INFO.currentJob} · {PERSONAL_INFO.currentCompany}</strong>
              </div>
              <div className="info-row">
                <span>Pendidikan</span>
                <strong>{PERSONAL_INFO.education} — {PERSONAL_INFO.campus}</strong>
              </div>
              <div className="info-row">
                <span>IPK</span>
                <strong>3.88 / 4.00</strong>
              </div>
              <div className="info-row">
                <span>Lokasi</span>
                <strong>{PERSONAL_INFO.campusLocation}</strong>
              </div>
              <div className="info-row">
                <span>Respons</span>
                <strong>{PERSONAL_INFO.responseTime}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="info-card about-exp-card">
          <span className="label">Pengalaman &amp; Riset</span>
          <div className="exp-grid">
            {EXPERIENCE.map((e, idx) => {
              const open = Boolean(expanded[idx]);
              const points = open ? e.points : e.points.slice(0, 2);
              return (
                <div key={e.role} className="exp-item">
                  <span className="exp-node" aria-hidden="true" />
                  <div className="exp-head">
                    <span className="exp-period">{e.period}</span>
                    {e.now && <span className="exp-head-tag">Saat ini</span>}
                  </div>
                  <span className="exp-role">{e.role}</span>
                  <span className="exp-org">{e.org}</span>
                  <span className="exp-location">{e.location}</span>
                  <ul className="exp-points">
                    {points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {e.points.length > 2 && (
                    <button
                      type="button"
                      className="exp-toggle"
                      aria-expanded={open}
                      onClick={() => setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    >
                      {open ? 'Tutup' : 'Selengkapnya'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Chapter>
  );
};
