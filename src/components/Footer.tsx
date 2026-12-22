import React from 'react';
import { Linkedin, Github, Instagram, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer section-dark">
      <div className="container-main footer-inner">
        <div className="footer-top">
          <div>
            <span className="footer-kicker">$ echo "mari bikin sesuatu yang bermanfaat"</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="footer-email">
              {PERSONAL_INFO.email} ↗
            </a>
          </div>

          <div className="footer-socials">
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="footer-icon" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="footer-icon" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.instagram} target="_blank" rel="noreferrer" className="footer-icon" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="footer-icon" aria-label="Email">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {PERSONAL_INFO.name}</span>
          <span className="footer-build">
            <span className="footer-dot" />
            React · Vite · Tailwind
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="footer-top-btn"
          >
            Kembali ke atas <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
