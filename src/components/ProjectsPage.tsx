import React, { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { CompactProjectCard } from './CompactProjectCard';

const PER_PAGE = 6;
const FILTERS = ['Semua', 'Full Stack', 'AI & Otomasi', 'Frontend'] as const;
type Filter = (typeof FILTERS)[number];

interface ProjectsPageProps {
  onOpen: (p: Project) => void;
  onBack: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpen, onBack }) => {
  const [filter, setFilter] = useState<Filter>('Semua');
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (filter === 'Semua' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter)),
    [filter]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setPage(1);
  };

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    setPage(clamped);
    document.getElementById('daftar-proyek')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="all-page section-light">
      <header className="all-topbar">
        <div className="all-topbar-inner">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); onBack(); }}
            className="all-logo"
          >
            PORTOFOLIO
          </a>
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); onBack(); }}
            className="all-back"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke beranda
          </a>
        </div>
      </header>

      <main className="all-main">
        <div className="all-container">
          <div className="all-head">
            <span className="chapter-kicker">Semua Proyek</span>
            <h1 className="all-title">Semua proyek <em>saya.</em></h1>
            <p className="all-desc">
              Kumpulan proyek yang pernah saya kerjakan — dari aplikasi web, AI, sampai
              eksplorasi frontend. Gunakan filter untuk melihat berdasarkan kategori.
            </p>
          </div>

          <div className="all-toolbar" id="daftar-proyek">
            <div className="all-filters" role="group" aria-label="Filter kategori proyek">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`all-filter ${filter === f ? 'on' : ''}`}
                  aria-pressed={filter === f}
                  onClick={() => changeFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="all-count">{filtered.length} proyek</span>
          </div>

          <div className="all-grid" key={`${filter}-${currentPage}`}>
            {visible.map((p, i) => (
              <div
                key={p.id}
                className="all-card-anim"
                style={{ '--i': i } as React.CSSProperties}
              >
                <CompactProjectCard project={p} onOpen={onOpen} />
              </div>
            ))}
          </div>

          <nav className="all-pagination" aria-label="Navigasi halaman proyek">
            <button
              type="button"
              className="all-page-btn"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Sebelumnya
            </button>

            <div className="all-pages">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`all-page-num ${n === currentPage ? 'on' : ''}`}
                  aria-current={n === currentPage ? 'page' : undefined}
                  onClick={() => goToPage(n)}
                >
                  {n}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="all-page-btn"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Berikutnya
            </button>
          </nav>
        </div>
      </main>
    </div>
  );
};
