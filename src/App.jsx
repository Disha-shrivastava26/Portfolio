import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ProjectModal } from './components/ProjectModal';

const CASE_STUDY_HASH = '#/case-study/visiting-faculty-iips';

export default function App() {
  const [activeView, setActiveView] = useState(() =>
    window.location.hash === CASE_STUDY_HASH ? 'case-study' : 'home'
  );
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(window.location.hash === CASE_STUDY_HASH ? 'case-study' : 'home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openCaseStudy = () => {
    window.location.hash = CASE_STUDY_HASH;
    setActiveView('case-study');
  };

  const navigateHome = () => {
    if (window.location.hash === CASE_STUDY_HASH) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeView={activeView} onNavigateHome={navigateHome} />

      <main id="main-content" tabIndex={-1}>
        {activeView === 'case-study' ? (
          <CaseStudyPage onBack={navigateHome} />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Experience onOpenCaseStudy={openCaseStudy} />
            <Projects onSelectProject={setSelectedProject} />
            <Achievements />
            <Contact />
          </>
        )}
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}
