import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Skills', page: 'skills' },
  { label: 'Work', page: 'work' },
  { label: 'Experience', page: 'experience' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm shadow-rose-100/50'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max section-padding">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-2 group"
              aria-label="Ishita Singha - Home"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-400 to-mauve-500 flex items-center justify-center shadow-md group-hover:shadow-rose-200 transition-shadow duration-300">
                <span className="text-white font-display font-bold text-sm">IS</span>
              </div>
              <span className="font-display font-semibold text-lg text-rose-900 hidden sm:block">
                Ishita Singha
              </span>
            </button>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      currentPage === page
                        ? 'text-rose-600 bg-rose-50'
                        : 'text-neutral-600 hover:text-rose-600 hover:bg-rose-50/60'
                    }`}
                  >
                    {label}
                    {currentPage === page && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-rose-500" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNav('contact')}
                className="hidden md:inline-flex btn-primary text-sm py-2.5 px-5"
              >
                Hire Me
              </button>
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden p-2 rounded-full text-neutral-700 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl flex flex-col transition-transform duration-500 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-rose-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-mauve-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-xs">IS</span>
              </div>
              <span className="font-display font-semibold text-rose-900">Ishita Singha</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-full text-neutral-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col gap-1 px-4 py-6">
            {navLinks.map(({ label, page }, i) => (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`text-left px-5 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  currentPage === page
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
                    : 'text-neutral-700 hover:bg-rose-50 hover:text-rose-600'
                }`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="px-6 pb-8">
            <button
              onClick={() => handleNav('contact')}
              className="btn-primary w-full justify-center"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
