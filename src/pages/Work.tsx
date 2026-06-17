import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Layers, Monitor, Pen, Image, ArrowRight } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface WorkProps {
  onNavigate: (page: Page) => void;
}

type Category = 'All' | 'UI/UX' | 'Brand Identity' | 'Social Media';

const categories: Category[] = ['All', 'UI/UX', 'Brand Identity', 'Social Media'];

const projects = [
  {
    id: 1,
    title: 'Pemlix Dashboard Redesign',
    category: 'UI/UX',
    tags: ['Figma', 'Design System', 'Responsive'],
    desc: 'Redesigned the core dashboard across 4 web products using a unified design system. Improved user engagement by 40% through data-informed, accessibility-compliant interfaces.',
    stats: ['30+ Screens', '40% Engagement', 'WCAG AA'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-rose-500 to-rose-700',
    featured: true,
  },
  {
    id: 2,
    title: 'Multi-Industry Brand Identity System',
    category: 'Brand Identity',
    tags: ['Logo Design', 'Typography', 'Color Palette'],
    desc: 'Created cohesive brand identity systems — logos, colour palettes, and typography — for 10+ brands across 5+ industries, resolving inconsistent brand perception.',
    stats: ['10+ Brands', '5+ Industries', 'Full Guidelines'],
    image: 'https://images.pexels.com/photos/1591061/pexels-photo-1591061.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-mauve-500 to-mauve-700',
    featured: true,
  },
  {
    id: 3,
    title: 'Hih7 Webtech UI Prototyping',
    category: 'UI/UX',
    tags: ['Wireframes', 'Prototypes', 'User Flows'],
    desc: 'Built 20+ wireframes, user flows, and Figma prototypes for 10+ live products. Reduced stakeholder feedback by 50% before engineering handoff.',
    stats: ['20+ Wireframes', '50% Less Revisions', '10+ Products'],
    image: 'https://images.pexels.com/photos/3182774/pexels-photo-3182774.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-rose-400 to-mauve-500',
    featured: false,
  },
  {
    id: 4,
    title: 'Social Media Visual Campaigns',
    category: 'Social Media',
    tags: ['Adobe Photoshop', 'Canva', 'Illustrator'],
    desc: 'Designed 50+ social graphics and web banners maintaining 100% brand consistency across digital touchpoints for multiple B2B and B2C clients.',
    stats: ['50+ Assets', '100% Brand Consistency', 'Multi-platform'],
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-gold-400 to-gold-600',
    featured: false,
  },
  {
    id: 5,
    title: 'Responsive Web UI Components',
    category: 'UI/UX',
    tags: ['Figma', 'Component Library', 'Handoff'],
    desc: 'Developed a scalable component library and developer handoff documentation, ensuring pixel-perfect implementation and cut revision cycles by 30%.',
    stats: ['Component Library', '30% Fewer Revisions', 'Dev Handoff'],
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-mauve-400 to-rose-500',
    featured: false,
  },
  {
    id: 6,
    title: 'Digital Marketing Creatives',
    category: 'Social Media',
    tags: ['Corel Draw', 'Adobe Illustrator', 'Photoshop'],
    desc: 'Produced brand identity materials and digital marketing creatives spanning print and digital across multiple industries, ensuring visual coherence.',
    stats: ['Multi-medium', 'Print & Digital', 'Cross-industry'],
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: 'from-rose-300 to-gold-500',
    featured: false,
  },
];

const categoryIcons: Record<string, React.FC<{ size?: number; className?: string }>> = {
  'UI/UX': Monitor,
  'Brand Identity': Pen,
  'Social Media': Image,
};

export default function Work({ onNavigate }: WorkProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-screen bg-cream-50">
      {/* Header */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="container-max section-padding text-center">
          <span className="section-label reveal">Portfolio</span>
          <h1 className="heading-lg text-rose-900 mb-3 reveal">Selected Work</h1>
          <div className="divider mx-auto mb-6 reveal" />
          <p className="body-lg text-neutral-500 max-w-xl mx-auto reveal">
            A curated selection of projects spanning UI/UX design, brand identity, and visual communication.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-rose-50 sticky top-16 md:top-20 z-30">
        <div className="container-max section-padding">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mr-2 hidden sm:block">Filter:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
                    : 'bg-cream-100 text-neutral-600 hover:bg-rose-50 hover:text-rose-600'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto text-sm text-neutral-400">{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => {
              const CategoryIcon = categoryIcons[project.category] || Layers;
              return (
                <a
                  href="https://dribbble.com/ishita-singha"
                  target="_blank"
                  rel="noopener noreferrer"
                  key={project.id}
                  className={`block reveal group relative bg-white rounded-3xl overflow-hidden border border-cream-200 hover:border-rose-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 ${
                    project.featured ? 'md:col-span-1' : ''
                  }`}
                  style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-48 sm:h-52">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-50 group-hover:opacity-60 transition-opacity duration-300`} />

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm">
                      <CategoryIcon size={12} className="text-rose-600" />
                      <span className="text-xs font-semibold text-rose-700">{project.category}</span>
                    </div>

                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-gold-400 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-rose-50 text-rose-600 text-xs font-medium rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display font-semibold text-rose-900 text-lg mb-2 leading-snug">{project.title}</h3>
                    <p className="text-sm text-neutral-500 leading-relaxed mb-4">{project.desc}</p>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-cream-100">
                      {project.stats.map((stat) => (
                        <span key={stat} className="text-xs text-neutral-600 font-medium bg-cream-50 px-3 py-1 rounded-full border border-cream-200">
                          {stat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover reveal arrow */}
                  <div className="absolute inset-0 flex items-center justify-center bg-rose-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-white rounded-full p-4 shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ExternalLink size={20} className="text-rose-600" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding text-center">
          <div className="max-w-xl mx-auto">
            <span className="section-label reveal">Let's Work Together</span>
            <h2 className="heading-md text-rose-900 mb-4 reveal">Have a Project in Mind?</h2>
            <div className="divider mx-auto mb-6 reveal" />
            <p className="body-md text-neutral-500 mb-8 reveal">
              I'm currently available for freelance projects and full-time opportunities. Let's create something meaningful together.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="btn-primary reveal"
            >
              Get In Touch <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
