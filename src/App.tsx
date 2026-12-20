import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HomeView, ProjectsView } from './components/HomeAndProjects';
import { LegalModal, ProjectModal, TeamModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { AboutView, ContactView, PartnersView, TeamView } from './components/StudioPages';
import type { PageId, StudioProject, TeamMember } from './data/studio';

const VALID_PAGES: PageId[] = ['home', 'projects', 'about', 'team', 'partners', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-rb-bg text-rb-text">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView onNavigate={navigate} onSelectProject={setSelectedProject} />
        )}
        {activePage === 'projects' && <ProjectsView onSelectProject={setSelectedProject} />}
        {activePage === 'about' && <AboutView onNavigate={navigate} />}
        {activePage === 'team' && (
          <TeamView onSelectMember={setSelectedMember} onNavigate={navigate} />
        )}
        {activePage === 'partners' && <PartnersView onNavigate={navigate} />}
        {activePage === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegalDoc} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContact={() => navigate('contact')}
      />
      <TeamModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
