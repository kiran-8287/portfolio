import { buttonSound, prepareSound, quiet } from './components/effects';
import { useEffect, lazy, Suspense, useState } from 'react';
import { portfolioData } from './data/portfolio';
import type { Project } from './data/projects';
import { useTheme } from './hooks/useTheme';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import PortfolioSky from './components/PortfolioSky';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingDock from './components/FloatingDock';

const StackSection = lazy(() => import('./components/StackSection'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const AIChatAssistant = lazy(() => import('./components/AIChatAssistant'));

function App() {
  useEffect(() => {
    const hide = () => { if (document.hidden) quiet(); };
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, []);
  const { projects } = portfolioData;
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paused, setPaused] = useState(false);
  const toggleMotion = () => setPaused(value => !value);
  const [isChatOpen, setIsChatOpen] = useState<boolean | null>(null);

  return (
    <SmoothScrollProvider>
      <div className="min-h-[100svh] bg-canvas text-ink font-sans relative isolate" data-paused={paused}
        onPointerDownCapture={prepareSound} onKeyDownCapture={prepareSound} onClickCapture={e => buttonSound(e.target)}>
        <PortfolioSky />
        <Navbar onOpenChat={() => setIsChatOpen(true)} paused={paused} onToggleMotion={toggleMotion} theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection paused={paused} onToggleMotion={toggleMotion} theme={theme} onOpenChat={() => setIsChatOpen(true)} />
          <AboutSection paused={paused} />
          <ProjectsSection
            projects={projects}
            onSelectProject={setSelectedProject}
          />
          <ExperienceSection />
          <Suspense fallback={<div id="skills" className="min-h-[70svh]" />}>
            <StackSection theme={theme} onToggleTheme={toggleTheme}
              projects={projects} onSelectProject={setSelectedProject} />
          </Suspense>
          <ContactSection />
        </main>

        <Footer paused={paused} />

        <FloatingDock onOpenChat={() => setIsChatOpen(true)} />

        <Suspense fallback={null}>
          {selectedProject && (
            <ProjectModal project={selectedProject} projects={projects}
              onSelect={setSelectedProject} onClose={() => setSelectedProject(null)} />
          )}
          {isChatOpen !== null && <AIChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />}
        </Suspense>
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
