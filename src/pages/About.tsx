import { useEffect, useRef } from 'react';
import { MapPin, Mail, Phone, Linkedin, Music, Plane, PenLine, BookOpen, Palette, Monitor, Github, Dribbble } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

const interests = [
  { icon: Monitor, label: 'UI/UX Research', color: 'text-rose-500 bg-rose-50' },
  { icon: Palette, label: 'Graphic Design', color: 'text-mauve-600 bg-mauve-50' },
  { icon: PenLine, label: 'Writing', color: 'text-gold-600 bg-amber-50' },
  { icon: Music, label: 'Music', color: 'text-rose-600 bg-rose-50' },
  { icon: Plane, label: 'Traveling', color: 'text-mauve-500 bg-mauve-50' },
  { icon: BookOpen, label: 'Design Systems', color: 'text-gold-500 bg-amber-50' },
];

const languages = [
  { lang: 'English', level: 'Professional', pct: 90 },
  { lang: 'Hindi', level: 'Fluent', pct: 85 },
  { lang: 'Bengali', level: 'Native', pct: 100 },
];

const values = [
  { title: 'User-First Thinking', desc: 'Every pixel decision is grounded in how real users interact and feel.' },
  { title: 'Pixel Precision', desc: 'Obsessive attention to detail, spacing, and visual hierarchy.' },
  { title: 'Brand Consistency', desc: 'Cohesive design language across every touchpoint and medium.' },
  { title: 'Accessibility', desc: 'WCAG-compliant designs that work beautifully for everyone.' },
];

export default function About({ onNavigate }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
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
      {/* Hero */}
      <section className="pt-32 pb-20 about-gradient">
        <div className="container-max section-padding">
          <div className="text-center mb-4">
            <span className="section-label reveal">About Me</span>
          </div>
          <h1 className="heading-lg text-rose-900 text-center mb-3 reveal">
            The Designer Behind the Work
          </h1>
          <div className="divider mx-auto mb-6 reveal" />
          <p className="body-lg text-neutral-500 text-center max-w-2xl mx-auto reveal">
            Passionate about transforming complex ideas into intuitive, beautiful experiences that connect brands with their audiences.
          </p>
        </div>
      </section>

      {/* Main About Grid */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <div className="reveal-left">
              <div className="relative">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-rose-100">
                  <img
                    src="/images/Ishita_about.png"
                    alt="Ishita Singha working on design"
                    className="w-full h-[480px] lg:h-[540px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-900/30 via-transparent to-transparent" />

                  {/* Overlay tag */}
                  <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-lg">
                    <p className="text-xs text-neutral-400 font-medium mb-0.5">Currently at</p>
                    <p className="font-display font-semibold text-rose-800 text-sm">Pemlix Technology</p>
                    <p className="text-xs text-rose-500">UI/UX & Graphic Designer</p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 rounded-3xl bg-gradient-to-br from-rose-100 to-rose-200 -z-10" />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full bg-gradient-to-br from-mauve-100 to-mauve-200 -z-10" />
                <div className="absolute top-8 -right-4 bg-white rounded-2xl shadow-md px-4 py-3 border border-rose-50">
                  <p className="text-xl font-display font-bold text-rose-600">40%</p>
                  <p className="text-xs text-neutral-500">Engagement boost</p>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="reveal-right">
              <span className="section-label">My Story</span>
              <h2 className="heading-md text-rose-900 mb-5">
                Where Creativity Meets Purpose
              </h2>
              <div className="divider mb-6" />

              <div className="space-y-4 text-neutral-600 body-md leading-[1.8] mb-8">
                <p>
                  I'm <strong className="text-rose-800">Ishita Singha</strong>, a UI/UX & Graphic Designer based in Bankura, West Bengal. My design journey began with a Multimedia Design course at Aya Vission Animation, where I developed a deep passion for visual storytelling and user experience.
                </p>
                <p>
                  I blend strategic thinking with creative craft — designing systems that are not just visually compelling but genuinely improve how people interact with products. From wireframes and user flows to high-fidelity mockups and brand identities, every project I touch is driven by intentionality.
                </p>
                <p>
                  Currently at <strong className="text-rose-800">Pemlix Technology Solutions</strong>, I've improved user engagement by 40% and led design across 4 web products. I believe great design solves real problems while creating emotional resonance.
                </p>
              </div>

              {/* Contact info */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {[
                  { icon: Mail, text: 'ishusingha40@gmail.com', href: 'mailto:ishusingha40@gmail.com' },
                  { icon: Phone, text: '+91 339325539', href: 'tel:+91339325539' },
                  { icon: MapPin, text: 'Bankura, West Bengal', href: null },
                  { icon: Linkedin, text: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/ishita-singha' },
                  { icon: Github, text: 'GitHub Profile', href: 'https://github.com/IshitaSingha/My-Works' },
                  { icon: Dribbble, text: 'Dribbble Profile', href: 'https://dribbble.com/ishita-singha' },
                ].map(({ icon: Icon, text, href }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-rose-500" />
                    </div>
                    {href ? (
                      <a href={href} className="text-sm text-neutral-600 hover:text-rose-600 transition-colors truncate">
                        {text}
                      </a>
                    ) : (
                      <span className="text-sm text-neutral-600 truncate">{text}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onNavigate('work')}
                  className="btn-primary"
                >
                  See My Work
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="btn-secondary"
                >
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-cream-50">
        <div className="container-max section-padding">
          <div className="text-center mb-14">
            <span className="section-label reveal">Design Philosophy</span>
            <h2 className="heading-md text-rose-900 reveal">What I Stand For</h2>
            <div className="divider mx-auto mt-4 reveal" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, desc }, i) => (
              <div
                key={title}
                className="reveal p-6 bg-white rounded-2xl border border-rose-50 hover:border-rose-200 hover:shadow-md transition-all duration-300 group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-sm">0{i + 1}</span>
                </div>
                <h3 className="font-display font-semibold text-rose-900 mb-2 text-base">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages + Interests */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Languages */}
            <div className="reveal-left">
              <span className="section-label">Languages</span>
              <h2 className="heading-sm text-rose-900 mb-6">I Communicate In</h2>
              <div className="space-y-5">
                {languages.map(({ lang, level, pct }) => (
                  <div key={lang}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-neutral-700 text-sm">{lang}</span>
                      <span className="text-xs text-neutral-400 font-medium">{level}</span>
                    </div>
                    <div className="h-2 bg-rose-50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-rose-400 to-mauve-500 rounded-full skill-bar-fill"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="reveal-right">
              <span className="section-label">Interests</span>
              <h2 className="heading-sm text-rose-900 mb-6">Beyond the Screen</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {interests.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 p-4 bg-cream-50 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-rose-100 group"
                  >
                    <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon size={16} />
                    </div>
                    <span className="text-sm font-medium text-neutral-700">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
