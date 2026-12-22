import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Github, Instagram, Linkedin, Menu, Mail, X } from 'lucide-react';
import { PERSONAL_INFO, CV_URL } from '../data/profile';
import { ProfileImage } from './ProfileImage';

const LINKS = [
  { id: 'pembuka', num: '01', label: 'Perkenalan' },
  { id: 'tentang', num: '02', label: 'Tentang' },
  { id: 'karya', num: '03', label: 'Proyek' },
  { id: 'perkakas', num: '04', label: 'Keahlian' },
  { id: 'cara-kerja', num: '05', label: 'Cara Kerja' },
  { id: 'sertifikat', num: '06', label: 'Sertifikasi' },
  { id: 'kontak', num: '07', label: 'Kontak' },
];

export const Hero: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const navItems = gsap.utils.toArray<HTMLElement>('.cine-nav-anim');
      const lineInners = gsap.utils.toArray<HTMLElement>('.cine-line-inner');

      if (reduced) {
        gsap.set(
          ['.cine-photo-inner', '.cine-title', '.cine-rule', '.cine-intro', '.cine-intro-line', '.cine-actions', ...lineInners, ...navItems],
          { opacity: 1, x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, yPercent: 0 }
        );
        return;
      }

      gsap.set('.cine-photo-inner', { opacity: 0, scale: 1.08 });
      gsap.set('.cine-title', { yPercent: 112 });
      gsap.set('.cine-rule', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(lineInners, { yPercent: 120, opacity: 0 });
      gsap.set('.cine-actions', { opacity: 0, y: 14 });
      gsap.set('.cine-intro', { x: -34, opacity: 0 });
      gsap.set('.cine-intro-line', { scaleY: 0, transformOrigin: 'top center' });
      gsap.set(navItems, { opacity: 0, y: -10 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to('.cine-photo-inner', { opacity: 1, scale: 1, duration: 1.1 }, 0)
        .to('.cine-title', { yPercent: 0, duration: 0.85 }, 0.18)
        .to('.cine-rule', { scaleX: 1, duration: 0.6 }, 0.68)
        .to(lineInners, { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.09 }, 0.86)
        .to('.cine-actions', { opacity: 1, y: 0, duration: 0.6 }, 1.28)
        .to('.cine-intro', { x: 0, opacity: 1, duration: 0.6 }, 1.02)
        .to('.cine-intro-line', { scaleY: 1, duration: 0.6 }, 1.18)
        .to(navItems, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 1.72);
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const root = heroRef.current;
    const wrap = photoWrapRef.current;
    if (!root || !wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = root.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(wrap, {
        x: nx * 18,
        y: ny * 12,
        duration: 0.9,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      gsap.to(wrap, { x: 0, y: 0, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    };

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const jump = (id: string) => {
    setMenuOpen(false);
    if (id === 'pembuka') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef}>
      <header className={`cine-nav ${scrolled ? 'scrolled' : ''}`}>
        <a
          href="#atas"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="cine-logo cine-nav-anim"
        >
          PORTOFOLIO
        </a>

        <div className="cine-nav-right">
          <div className="cine-socials cine-nav-anim">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="cine-menu-btn cine-nav-anim"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="cine-menu">
          <nav className="cine-menu-links" aria-label="Navigasi utama">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); jump(l.id); }}
                className="cine-menu-link"
              >
                <span>{l.num}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="cine-menu-foot">
            <a href={`mailto:${PERSONAL_INFO.email}`}>
              <Mail className="w-4 h-4" /> {PERSONAL_INFO.email}
            </a>
            <span>{PERSONAL_INFO.campusLocation}</span>
          </div>
        </div>
      )}

      <section id="pembuka" ref={heroRef} className="cine-hero">
        <div className="cine-photo" ref={photoWrapRef} aria-hidden="true">
          <div className="cine-photo-inner">
            <ProfileImage className="cine-portrait" rounded="" alt="" />
          </div>
        </div>
        <div className="cine-photo-fade" aria-hidden="true" />

        <div className="cine-inner">
          <div className="cine-layout">
            <div className="cine-intro" aria-hidden="true">
              <span className="cine-index">01</span>
              <span className="cine-intro-line" />
              <span className="cine-vertical">PERKENALAN</span>
            </div>

            <div className="cine-body">
              <div className="cine-title-mask">
                <h1 className="cine-title">Halo</h1>
              </div>
              <div className="cine-rule" aria-hidden="true" />

              <div className="cine-copy">
                <p className="cine-line">
                  <span className="cine-line-inner cine-name">Rizka Farida Damayanti</span>
                </p>
                <p className="cine-line">
                  <span className="cine-line-inner cine-role">Full-Stack Developer</span>
                </p>
                <p className="cine-line">
                  <span className="cine-line-inner">Mengubah ide menjadi</span>
                </p>
                <p className="cine-line">
                  <span className="cine-line-inner">
                    <strong>pengalaman digital yang bermakna.</strong>
                  </span>
                </p>
              </div>

              <div className="cine-actions">
                <button type="button" onClick={() => jump('karya')} className="cine-btn cine-btn-primary">
                  Lihat Proyek
                </button>
                {CV_URL ? (
                  <a href={CV_URL} target="_blank" rel="noreferrer" className="cine-btn cine-btn-outline">
                    Unduh CV
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="cine-btn cine-btn-outline is-pending"
                    title="File CV belum tersedia"
                    aria-label="Unduh CV — file belum tersedia"
                  >
                    Unduh CV <span className="cine-btn-note">segera</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
