import React, { useLayoutEffect, useRef } from 'react';
import { BadgeCheck } from 'lucide-react';
import { CERTIFICATES } from '../data/certifications';
import { PERSONAL_INFO } from '../data/profile';
import { Certificate } from '../types';
import { CertificateArt } from './CertificateArt';
import { Chapter } from './Chapter';
import { Reveal } from './Reveal';
import { gsap } from '../lib/gsap';

export const Certificates: React.FC<{ onOpen: (c: Certificate) => void }> = ({ onOpen }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll('.cert-card')) as HTMLButtonElement[];
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set('.cert-curtain', { clipPath: 'inset(0% 50% 0% 50%)' });
        cards.forEach((card, i) => {
          gsap.set(card, {
            opacity: 0,
            y: 50,
            rotation: i % 2 === 0 ? -7 : 7,
            transformPerspective: 900,
          });
        });
        gsap.set('.note-panel', { opacity: 0, y: 16 });

        tl.to('.cert-curtain', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9 }, 0)
          .to(cards, { opacity: 1, y: 0, rotation: 0, duration: 0.75, stagger: 0.12 }, 0.18)
          .to('.note-panel', { opacity: 1, y: 0, duration: 0.65 }, 0.4);
      });

      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: 'power3.out' },
        });

        gsap.set(cards, { opacity: 0, y: 24 });
        gsap.set('.note-panel', { opacity: 0, y: 16 });

        tl.to(cards, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, 0)
          .to('.note-panel', { opacity: 1, y: 0, duration: 0.6 }, 0.2);
      });
    }, root);

    const canTilt =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cleanups: Array<() => void> = [];
    if (canTilt) {
      cards.forEach((card) => {
        const move = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateX: -py * 10,
            rotateY: px * 10,
            transformPerspective: 900,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };
        const leave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            transformPerspective: 900,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
            onComplete: () => gsap.set(card, { clearProps: 'transform' }),
          });
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', leave);
        });
      });
    }

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <Chapter id="sertifikat" num="06" path="credentials" railLabel="SERTIFIKASI" theme="dark" kicker="Sertifikasi" title={<>Sertifikasi <em>saya.</em></>}>
      <Reveal>
        <p className="chapter-intro">
          Dua sertifikasi Cisco Networking Academy yang saya tuntaskan —
          keamanan siber dan dasar Python.
        </p>
      </Reveal>

      <div ref={rootRef}>
        <div className="cert-curtain">
          <div className="cert-grid">
            {CERTIFICATES.map((c, i) => (
              <button key={c.id} onClick={() => onOpen(c)} className="cert-card">
                <div className="cert-preview">
                  <CertificateArt
                    cert={c}
                    recipient={PERSONAL_INFO.name}
                    className="w-full h-auto block"
                    titleId={`cert-card-${c.id}`}
                  />
                </div>
                <div className="cert-body">
                  <div className="cert-row">
                    <div>
                      <div className="cert-title">{c.title}</div>
                      <div className="cert-issuer">
                        {c.issuer}{c.partner ? ` · ${c.partner}` : ''}
                      </div>
                    </div>
                    <span className="cert-stamp">Terverifikasi</span>
                  </div>
                  <div className="cert-meta">
                    <span>{c.issued}</span>
                    <span>REF: CRT-{String(i + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="note-panel mt-8">
            <span className="label">Verification Notes</span>
            <div className="space-y-1.5">
              {[
                'Diterbitkan Cisco Networking Academy',
                'Python Essentials 1 bersertifikat Python Institute',
              ].map((t) => (
                <div key={t} className="note-item">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chapter>
  );
};
