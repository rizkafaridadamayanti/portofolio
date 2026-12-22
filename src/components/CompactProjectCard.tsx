import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface CompactProjectCardProps {
  project: Project;
  onOpen: (p: Project) => void;
}

export const CompactProjectCard: React.FC<CompactProjectCardProps> = ({ project, onOpen }) => {
  const shownTech = project.featuredTech.slice(0, 3);
  const remaining = project.featuredTech.length - shownTech.length;

  return (
    <article className="compact-card">
      <button
        type="button"
        className="compact-media"
        onClick={() => onOpen(project)}
        aria-label={`Lihat detail ${project.title}`}
      >
        <ProjectPreview project={project} />
      </button>

      <div className="compact-body">
        <h3 className="compact-title">{project.title}</h3>
        <p className="compact-problem">{project.problem}</p>

        <div className="compact-tech">
          {shownTech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
          {remaining > 0 && (
            <span
              className="compact-more"
              title={project.featuredTech.slice(3).join(', ')}
            >
              +{remaining}
            </span>
          )}
        </div>

        <button type="button" className="compact-btn" onClick={() => onOpen(project)}>
          Lihat Detail <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};
