import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProjectCard from './components/ProjectCard';
import CmsDrawer from './components/CmsDrawer';
import { AboutModal, ContactModal, ProjectModal } from './components/Modals';
import {
  DEFAULT_SETTINGS,
  getDefaultProjects,
  loadProjects,
  loadSettings,
  resetCmsStore,
  saveProjects,
  saveSettings,
} from './utils/projectStore';
import './styles/App.css';

export default function App() {
  const [projects, setProjects] = useState(() => getDefaultProjects());
  const [settings, setSettings] = useState(() => ({ ...DEFAULT_SETTINGS }));
  const [activeModal, setActiveModal] = useState(null); // 'contact' | 'about' | null
  const [selectedProject, setSelectedProject] = useState(null);
  const [isCmsOpen, setIsCmsOpen] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin'
  );

  // Hydrate persisted projects & settings from IndexedDB on load.
  useEffect(() => {
    let active = true;
    Promise.all([loadProjects(), loadSettings()]).then(([storedProjects, storedSettings]) => {
      if (!active) return;
      setProjects(storedProjects);
      setSettings(storedSettings);
    });
    return () => {
      active = false;
    };
  }, []);

  // Support opening CMS via #admin hash or Ctrl/Cmd + Shift + A.
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsCmsOpen(true);
      }
    };
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsCmsOpen((prev) => !prev);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCloseCms = () => {
    setIsCmsOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleSaveProjects = async (nextProjects) => {
    setProjects(nextProjects);
    const persisted = await saveProjects(nextProjects);
    setProjects(persisted);
  };

  const handleSaveSettings = async (nextSettings) => {
    setSettings(nextSettings);
    const persisted = await saveSettings(nextSettings);
    setSettings(persisted);
  };

  const handleResetAll = async () => {
    const result = await resetCmsStore();
    setProjects(result.projects);
    setSettings(result.settings);
  };

  const handleNavigate = (sectionId) => {
    if (sectionId === 'home') {
      setActiveModal(null);
      setIsCmsOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'contact' || sectionId === 'about') {
      setActiveModal(sectionId);
    }
  };

  const visibleProjects = projects.filter((p) => p.published !== false);
  const activeNav = activeModal || 'home';

  return (
    <div id="top" className="portfolio-page">
      <div className="portfolio-layout">
        <div className="left-column">
          <div className="left-sticky">
            <Navbar activeSection={activeNav} onNavigate={handleNavigate} />
            <Sidebar
              onConnectClick={() => setActiveModal('contact')}
              projectCount={settings.counterLabel || `${visibleProjects.length}+`}
              onOpenCms={() => setIsCmsOpen(true)}
            />
          </div>
        </div>

        <main className="projects-feed" aria-label="Selected portfolio projects">
          {visibleProjects.length === 0 ? (
            <div className="projects-empty-state">
              <p>No published projects yet.</p>
              <button
                type="button"
                className="cta-button"
                onClick={() => setIsCmsOpen(true)}
              >
                Open CMS
              </button>
            </div>
          ) : (
            visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={(proj) => setSelectedProject(proj)}
              />
            ))
          )}
        </main>
      </div>

      {activeModal === 'contact' && (
        <ContactModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === 'about' && (
        <AboutModal
          onClose={() => setActiveModal(null)}
          onConnectClick={() => setActiveModal('contact')}
        />
      )}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {isCmsOpen && (
        <CmsDrawer
          projects={projects}
          settings={settings}
          onSaveProjects={handleSaveProjects}
          onSaveSettings={handleSaveSettings}
          onResetAll={handleResetAll}
          onClose={handleCloseCms}
        />
      )}
    </div>
  );
}
