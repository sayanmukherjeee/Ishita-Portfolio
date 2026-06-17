import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Work from './pages/Work';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

const pageComponents: Record<Page, React.FC<{ onNavigate: (page: Page) => void }>> = {
  home: Home,
  about: About,
  skills: Skills,
  work: Work,
  experience: Experience,
  contact: Contact,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigate = (page: Page) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 280);
  };

  useEffect(() => {
    const titles: Record<Page, string> = {
      home: 'Ishita Singha — UI/UX & Graphic Designer',
      about: 'About — Ishita Singha',
      skills: 'Skills — Ishita Singha',
      work: 'Work — Ishita Singha',
      experience: 'Experience — Ishita Singha',
      contact: 'Contact — Ishita Singha',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  const PageComponent = pageComponents[currentPage];

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main
        className={`flex-1 transition-opacity duration-280 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <PageComponent onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
