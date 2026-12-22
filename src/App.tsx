import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ProjectsPage } from './components/ProjectsPage';
import { Skills } from './components/Skills';
import { HowIWork } from './components/HowIWork';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { Footer } from './components/Footer';
import { Project, Certificate } from './types';

export default function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProject(null);
        setCertificate(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPath(to);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isProjectsPage = path.replace(/\/+$/, '') === '/proyek';

  return (
    <div id="atas" className="min-h-screen font-sans antialiased">
      <a
        href={isProjectsPage ? '#daftar-proyek' : '#karya'}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-black focus:text-sm"
      >
        Lompat ke konten
      </a>

      {isProjectsPage ? (
        <>
          <ProjectsPage onOpen={setProject} onBack={() => navigate('/')} />
          <Footer />
        </>
      ) : (
        <>
          <Hero />
          <main>
            <About />
            <Projects onOpen={setProject} onShowAll={() => navigate('/proyek')} />
            <Skills onOpen={setProject} />
            <HowIWork />
            <Certificates onOpen={setCertificate} />
            <Contact />
          </main>
          <Footer />
        </>
      )}

      <ProjectModal project={project} onClose={() => setProject(null)} />
      <CertificateModal certificate={certificate} onClose={() => setCertificate(null)} />
    </div>
  );
}
