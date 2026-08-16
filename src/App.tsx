import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import AIProductStudio from './components/AIProductStudio';
import AIVideoTheater from './components/AIVideoTheater';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CustomCursor from './components/CustomCursor';
import Toast from './components/Toast';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  const handleInquireFromProject = (projectName: string) => {
    setSelectedServiceForInquiry(`Campaign for: ${projectName}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedServiceForInquiry(serviceName);
  };

  return (
    <div className="min-h-screen bg-[#050505] glass-bg text-white relative selection:bg-blue-500/30 selection:text-blue-200">
      {/* Custom interactive cursor */}
      <CustomCursor />

      {/* Toast notifications */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />

      {/* Sticky navigation */}
      <Navbar onNotify={showNotification} />

      {/* Main content sections */}
      <main className="relative">
        <Hero />
        <About />
        <AIProductStudio onInquireProduct={handleInquireFromProject} />
        <AIVideoTheater onInquireVideo={handleInquireFromProject} />
        <Services onSelectService={handleSelectService} />
        <Skills />
        <Projects onSelectProject={(p) => setSelectedProject(p)} />
        <Achievements />
        <Contact 
          initialService={selectedServiceForInquiry} 
          onNotify={showNotification} 
        />
      </main>

      {/* Project detail modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromProject}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
