import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectsModal from './components/ProjectsModal';
import RemoteWork from './components/RemoteWork';
import ResumeModal from './components/ResumeModal';
import SelectedWork from './components/SelectedWork';
import TechnicalToolkit from './components/TechnicalToolkit';
import WorkHistory from './components/WorkHistory';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const openProjects = useCallback(() => {
    setProjectsOpen(true);
  }, []);

  const closeProjects = useCallback(() => {
    setProjectsOpen(false);
  }, []);

  const openResume = useCallback(() => {
    setResumeOpen(true);
  }, []);

  const closeResume = useCallback(() => {
    setResumeOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(id);
        }
      }

      document.querySelectorAll('.fade-up').forEach((element) => {
        if (element.getBoundingClientRect().top <= window.innerHeight * 0.88) {
          element.classList.add('visible');
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text relative">
      <Navbar
        activeSection={activeSection}
        onOpenProjects={openProjects}
        onOpenResume={openResume}
      />

      <main className="relative z-10">
        <Hero onOpenProjects={openProjects} />
        <About onOpenResume={openResume} />
        <TechnicalToolkit />
        <SelectedWork onOpenProjects={openProjects} />
        <WorkHistory />
        <RemoteWork />
        <Contact />
      </main>

      <Footer />
      <ProjectsModal isOpen={projectsOpen} onClose={closeProjects} />
      <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
    </div>
  );
}
