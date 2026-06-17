import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Sparkles, Layers, Pen, Monitor, Star } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const roles = ['UI/UX Designer', 'Graphic Designer', 'Brand Identity Expert', 'Visual Storyteller'];

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '50+', label: 'Visual Assets' },
  { value: '30+', label: 'Figma Screens' },
  { value: '10+', label: 'Brand Projects' },
];

const services = [
  {
    icon: Monitor,
    title: 'UI/UX Design',
    desc: 'User-centred interfaces, wireframes, prototypes, and high-fidelity mockups.',
    color: 'from-rose-400 to-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Pen,
    title: 'Brand Identity',
    desc: 'Logos, colour systems, typography, and cohesive brand guidelines.',
    color: 'from-mauve-400 to-mauve-600',
    bg: 'bg-mauve-50',
  },
  {
    icon: Layers,
    title: 'Graphic Design',
    desc: 'Social media creatives, web banners, and marketing collateral.',
    color: 'from-gold-400 to-gold-600',
    bg: 'bg-amber-50',
  },
];

const tools = ['Figma', 'Photoshop', 'Illustrator', 'Canva', 'Corel Draw'];

export default function Home({ onNavigate }: HomeProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex];

    const type = () => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
          typingRef.current = setTimeout(type, 80);
        } else {
          typingRef.current = setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
          typingRef.current = setTimeout(type, 45);
        } else {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    };

    typingRef.current = setTimeout(type, 100);
    return () => { if (typingRef.current) clearTimeout(typingRef.current); };
  }, [displayText, isDeleting, roleIndex]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
        {/* Floating decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 md:right-20 lg:right-32 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-rose-200/60 to-mauve-200/40 blur-3xl animate-pulse-soft" />
          <div className="absolute bottom-20 left-10 w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-gold-200/40 to-rose-200/30 blur-3xl animate-pulse-soft animation-delay-400" />

          {/* Floating shapes */}
          <div className="absolute top-1/4 right-1/4 w-4 h-4 rounded-full bg-rose-300/60 animate-float" />
          <div className="absolute top-1/3 right-1/6 w-3 h-3 rounded-full bg-gold-400/60 animate-float-slow animation-delay-300" />
          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 rounded-full bg-mauve-400/50 animate-float-medium animation-delay-200" />
          <div className="absolute top-2/3 left-1/4 w-5 h-5 rotate-45 bg-rose-200/50 animate-float animation-delay-500" />
          <div className="absolute top-1/5 left-1/3 w-3 h-3 rotate-12 bg-gold-300/40 animate-float-slow" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(#C96B6B 1px, transparent 1px), linear-gradient(90deg, #C96B6B 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div ref={heroRef} className="container-max section-padding w-full pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className={`transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="flex items-center gap-2 mb-6">
                <span className="section-label">Portfolio 2025</span>
                <div className="w-6 h-px bg-rose-400" />
                <Sparkles size={14} className="text-gold-500" />
              </div>

              <h1 className="heading-xl text-rose-900 mb-4">
                Hi, I'm{' '}
                <span className="relative">
                  <span className="gradient-text">Ishita</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" preserveAspectRatio="none">
                    <path d="M0 6 Q50 1 100 5 Q150 9 200 4" stroke="#D97B74" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <div className="flex items-center gap-3 mb-6 h-12">
                <span className="heading-md text-neutral-700">
                  {displayText}
                </span>
                <span className="w-0.5 h-8 bg-rose-500 cursor-blink inline-block" />
              </div>

              <p className="body-lg text-neutral-500 mb-8 max-w-lg leading-[1.75]">
                Crafting pixel-perfect digital experiences through thoughtful UI/UX design and compelling visual storytelling. Based in West Bengal, India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  onClick={() => onNavigate('work')}
                  className="btn-primary"
                >
                  View My Work <ArrowRight size={17} />
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="btn-secondary"
                >
                  Get In Touch
                </button>
              </div>

              {/* Tool badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="label-text text-neutral-400 mr-1">Tools I use:</span>
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-white/80 border border-rose-100 text-neutral-600 text-xs font-medium rounded-full shadow-sm hover:border-rose-300 hover:text-rose-700 transition-colors duration-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Side */}
            <div className={`relative flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {/* Main card */}
              <div className="relative">
                {/* Photo placeholder with creative design */}
                <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                  {/* Background circle */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-200 via-rose-100 to-mauve-100 animate-pulse-soft" />

                  {/* Inner circle - portrait area */}
                  <div className="absolute inset-4 rounded-full bg-gradient-to-br from-rose-300 to-mauve-400 overflow-hidden shadow-2xl shadow-rose-200/50">
                    <img
                      src="/images/Ishita_home.png"
                      alt="Ishita Singha - Designer"
                      className="w-full h-full object-cover object-top"
                    />
                    {/* Overlay for warmth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent" />
                  </div>

                  {/* Rotating ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-rose-200 animate-spin-slow" />
                </div>

                {/* Floating info cards */}
                <div className="absolute -top-4 -left-6 md:-left-10 bg-white rounded-2xl shadow-lg shadow-rose-100/60 px-4 py-3 flex items-center gap-3 animate-float border border-rose-50">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center">
                    <Star size={16} className="text-rose-500 fill-rose-500" />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 font-medium">Current Role</p>
                    <p className="text-sm font-semibold text-rose-800">Pemlix Tech</p>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 md:-right-8 bg-white rounded-2xl shadow-lg shadow-mauve-100/60 px-4 py-3 animate-float-slow animation-delay-300 border border-rose-50">
                  <p className="text-xs text-neutral-400 font-medium mb-1">Design Tools</p>
                  <div className="flex gap-1.5">
                    {['F', 'Ps', 'Ai', 'Cv'].map((t) => (
                      <span key={t} className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-100 to-mauve-100 flex items-center justify-center text-xs font-bold text-rose-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute top-1/2 -right-8 md:-right-12 -translate-y-1/2 bg-white rounded-2xl shadow-lg shadow-gold-100/60 px-4 py-3 animate-float-medium animation-delay-200 border border-amber-50">
                  <p className="text-xs text-neutral-400 font-medium">Experience</p>
                  <p className="text-xl font-display font-bold text-gold-600">2+</p>
                  <p className="text-xs text-neutral-400">Years</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center p-5 bg-white/60 backdrop-blur-sm rounded-2xl border border-rose-100/60 hover:border-rose-200 hover:shadow-md transition-all duration-300">
                <p className="font-display text-3xl font-bold gradient-text mb-1">{value}</p>
                <p className="text-sm text-neutral-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="label-text text-neutral-400 text-[10px]">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-rose-300 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-rose-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <span className="section-label">What I Do</span>
            <h2 className="heading-lg text-rose-900 mb-4">Services I Offer</h2>
            <div className="divider mx-auto mb-4" />
            <p className="body-lg text-neutral-500 max-w-xl mx-auto">
              From concept to pixel-perfect delivery, I help brands shine through intentional design.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <div
                key={title}
                className="group relative p-8 rounded-3xl border border-cream-200 bg-cream-50/50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-400 cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className={`bg-gradient-to-br ${color} bg-clip-text`} style={{ color: 'transparent', backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }} />
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                </div>

                <h3 className="heading-sm text-rose-900 mb-3">{title}</h3>
                <p className="body-md text-neutral-500">{desc}</p>

                <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-20 bg-gradient-to-r from-rose-500 via-rose-600 to-mauve-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        </div>
        <div className="relative container-max section-padding text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Let's Create Something Beautiful
          </h2>
          <p className="text-rose-100 text-lg mb-8 max-w-xl mx-auto">
            Have a project in mind? I'd love to collaborate and bring your vision to life.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-rose-600 font-semibold rounded-full hover:bg-rose-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            Start a Conversation <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
