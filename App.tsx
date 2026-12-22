import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { PortfolioModal } from './components/PortfolioModal';
import { PortfolioItem, RouteKey } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

export default function App() {
  const [route, setRoute] = useState<RouteKey>('home');
  const [preselectedService, setPreselectedService] = useState('');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as RouteKey;
    if (['home', 'about', 'services', 'portfolio', 'contact'].includes(hash)) {
      setRoute(hash);
    }
  }, []);

  const handleNavigate = (next: RouteKey) => {
    setRoute(next);
    window.history.replaceState(null, '', next === 'home' ? '#' : `#${next}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireService = (service: string) => {
    setPreselectedService(service);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-obsidian text-ivory flex flex-col">
      <CustomCursor />
      <IntroScreen />
      <Navbar activeRoute={route} onNavigate={handleNavigate} />

      <main className="pt-20 flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onInquireService={handleInquireService}
            onSelectProject={setSelectedProject}
          />
        )}
        {route === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route === 'services' && <ServicesPage onInquireService={handleInquireService} />}
        {route === 'portfolio' && <PortfolioPage onSelectProject={setSelectedProject} />}
        {route === 'contact' && <ContactPage preselectedService={preselectedService} />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTop />

      <PortfolioModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireService}
      />
    </div>
  );
}
