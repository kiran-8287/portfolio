import { useState } from 'react';
import { portfolioData } from './data/portfolio';
import type { Project } from './data/projects';
import { useTheme } from './hooks/useTheme';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import StackSection from './components/StackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import FloatingDock from './components/FloatingDock';
import AIChatAssistant from './components/AIChatAssistant';

function App() {
  const { projects } = portfolioData;
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <SmoothScrollProvider>
      <div className="min-h-[100svh] bg-canvas text-ink font-sans paper-grain relative">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection theme={theme} onOpenChat={() => setIsChatOpen(true)} />
          <AboutSection />
          <ProjectsSection
            projects={projects}
            onSelectProject={setSelectedProject}
          />
          <ExperienceSection />
          <StackSection
            theme={theme}
            projects={projects}
            onSelectProject={setSelectedProject}
          />
          <ContactSection />
        </main>

        <Footer />

        <FloatingDock onOpenChat={() => setIsChatOpen(true)} />

        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        <AIChatAssistant
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
