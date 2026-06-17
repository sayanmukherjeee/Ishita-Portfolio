import { Heart, Mail, Phone, MapPin, Linkedin, Github, Dribbble } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const quickLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Skills', page: 'skills' },
  { label: 'Work', page: 'work' },
  { label: 'Experience', page: 'experience' },
  { label: 'Contact', page: 'contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-rose-900 text-rose-100 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-rose-800/40 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-mauve-900/30 translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="relative container-max section-padding pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-rose-300 flex items-center justify-center shadow-lg">
                <span className="text-rose-900 font-display font-bold text-sm">IS</span>
              </div>
              <span className="font-display text-xl font-semibold text-white">Ishita Singha</span>
            </div>
            <p className="text-rose-300 text-sm leading-relaxed mb-5">
              UI/UX & Graphic Designer crafting beautiful, user-centred digital experiences with a passion for storytelling through design.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/ishita-singha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-800/60 hover:bg-rose-700/60 rounded-full text-sm text-rose-200 hover:text-white transition-all duration-200 border border-rose-700/40"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href="https://github.com/IshitaSingha/My-Works"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-800/60 hover:bg-rose-700/60 rounded-full text-sm text-rose-200 hover:text-white transition-all duration-200 border border-rose-700/40"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href="https://dribbble.com/ishita-singha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-800/60 hover:bg-rose-700/60 rounded-full text-sm text-rose-200 hover:text-white transition-all duration-200 border border-rose-700/40"
              >
                <Dribbble size={15} />
                Dribbble
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-sm text-rose-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-rose-500 group-hover:bg-gold-400 transition-colors" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm tracking-widest uppercase">
              Get In Touch
            </h4>
            <ul className="flex flex-col gap-3.5">
              <li>
                <a
                  href="mailto:ishusingha40@gmail.com"
                  className="flex items-start gap-3 text-sm text-rose-300 hover:text-white transition-colors group"
                >
                  <Mail size={15} className="mt-0.5 text-rose-400 group-hover:text-gold-400 transition-colors flex-shrink-0" />
                  ishusingha40@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+91339325539"
                  className="flex items-center gap-3 text-sm text-rose-300 hover:text-white transition-colors group"
                >
                  <Phone size={15} className="text-rose-400 group-hover:text-gold-400 transition-colors flex-shrink-0" />
                  +91 339325539
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-rose-300">
                <MapPin size={15} className="text-rose-400 flex-shrink-0" />
                Bankura, West Bengal, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-rose-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-rose-400">
          <p>© {new Date().getFullYear()} Ishita Singha. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <Heart size={12} className="text-rose-400 fill-rose-400" /> in West Bengal
          </p>
        </div>
      </div>
    </footer>
  );
}
