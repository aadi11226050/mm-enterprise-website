import React, { useEffect, useState } from 'react';
import { PageId } from './data/business';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'services', 'about', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('contact');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F3] text-[#13261B]">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigate} onEnquireService={handleEnquireService} />
        )}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={navigate} onEnquireService={handleEnquireService} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage preselectedService={preselectedService} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;
