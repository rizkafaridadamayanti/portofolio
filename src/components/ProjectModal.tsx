import React from 'react';
import { X, CheckCircle2, Server, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 bg-[#0a0a0a]/75 backdrop-blur-[2px]" />

      <div className="modal">
        <div className="modal-accent" />

        <div className="modal-header">
          <div className="modal-head-row">
            <span className="modal-cat">{project.category}</span>
            <button onClick={onClose} className="modal-close" aria-label="Tutup detail proyek">
              <X className="w-4 h-4" />
            </button>
          </div>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-tagline">{project.tagline}</p>
        </div>

        <div className="modal-body">
          <div className="modal-media">
            <ProjectPreview project={project} />
          </div>

          <div className="modal-case">
            <section className="case-block">
              <span className="label">Masalah</span>
              <p className="modal-text">{project.problem}</p>
            </section>
            <section className="case-block case-block-solution">
              <span className="label">Solusi</span>
              <p className="modal-text">{project.solution}</p>
            </section>
          </div>

          <section>
            <span className="label">Latar belakang</span>
            <p className="modal-text">{project.fullStory}</p>
          </section>

          <div className="note-panel">
            <span className="label flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5" /> Arsitektur
            </span>
            <p className="modal-arch">{project.architecture}</p>
          </div>

          <section>
            <span className="label">Fitur utama</span>
            <div className="feature-list">
              {project.features.map((feat) => (
                <div key={feat} className="feature-item">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <span className="label">Metrik</span>
            <div className="metric-grid">
              {project.metrics.map((m) => (
                <div key={m.label} className="metric-card">
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <span className="label">Teknologi</span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {project.featuredTech.map((tech) => (
                <span key={tech} className="chip">{tech}</span>
              ))}
            </div>
          </section>
        </div>

        <div className="modal-footer">
          <div className="flex flex-wrap items-center gap-2">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-blue py-2.5 px-4 text-[.66rem]">
                <Github className="w-3.5 h-3.5" /> GitHub <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-outline py-2.5 px-4 text-[.66rem]">
                Demo <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
          <button onClick={onClose} className="btn-outline py-2.5 px-4 text-[.66rem]">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
