import { useEffect, useRef } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle } from 'lucide-react';

type Page = 'home' | 'about' | 'skills' | 'work' | 'experience' | 'contact';

interface ExperienceProps {
  onNavigate: (page: Page) => void;
}

const workExperience = [
  {
    role: 'UI/UX Designer & Graphic Designer',
    company: 'Pemlix Technology Solutions Pvt Ltd',
    location: 'Kolkata',
    period: 'Sep 2025 – Present',
    type: 'Full-time',
    current: true,
    color: 'from-rose-400 to-rose-600',
    highlights: [
      'Improved user engagement 40% designing 30+ responsive Figma screens across 4 web products using a comprehensive design system.',
      'Cut design-to-handoff revisions 30% and task time 20% via usability testing and user research (2+ participants), delivering accessibility-compliant, pixel-perfect design specifications.',
      'Produced 50+ visual assets (web banners, social graphics, brand identity materials), maintaining 100% brand consistency across digital touchpoints.',
    ],
    tags: ['Figma', 'Design Systems', 'Photoshop', 'Brand Identity'],
  },
  {
    role: 'UI/UX Designer',
    company: 'Hih7 Webtech Pvt Ltd',
    location: 'Kolkata',
    period: 'Feb 2025 – Aug 2025',
    type: 'Full-time',
    current: false,
    color: 'from-mauve-400 to-mauve-600',
    highlights: [
      'Aligned design, engineering, and business goals with cross-functional teams across 10+ live products by gathering requirements and defining user needs.',
      'Built 20+ wireframes, user flows, and Figma prototypes using responsive design principles, developing high-fidelity mockups adhering to WCAG accessibility guidelines.',
      'Reduced stakeholder feedback by 50% before engineering handoff through rigorous prototype reviews and clear design documentation.',
    ],
    tags: ['Figma', 'Wireframing', 'User Flows', 'WCAG', 'Prototyping'],
  },
];

const education = [
  {
    degree: 'B.A Honours – Bengali',
    institution: 'Wardiere University, School of Business',
    period: '2023 – Present',
    icon: GraduationCap,
    color: 'from-rose-400 to-rose-600',
    note: 'Currently pursuing',
  },
  {
    degree: 'Multimedia Design Course',
    institution: 'Aya Vission Animation, Bardhaman',
    period: '2023 – 2025',
    icon: GraduationCap,
    color: 'from-mauve-400 to-mauve-600',
    note: 'Design & Animation',
  },
  {
    degree: 'Higher Secondary Education (12th Grade)',
    institution: 'Bankisole A.K. Institution',
    period: '2023',
    icon: GraduationCap,
    color: 'from-gold-400 to-gold-600',
    note: 'Completed',
  },
];

const keyProjects = [
  {
    title: 'Brand Identity & Web UI Design',
    tools: ['Figma', 'Adobe Photoshop', 'Canva'],
    desc: 'Designed cohesive brand identity systems (logos, color palettes, typography) and responsive web UI components using Figma prototypes for developer handoff, resolving inconsistent brand perception across digital channels for 10+ brand projects in 5+ industries.',
    metric: '10+ Brands',
  },
  {
    title: 'Social Media & Digital Marketing Creatives',
    tools: ['Adobe Photoshop', 'Canva', 'Corel Draw', 'Adobe Illustrator'],
    desc: 'Designed brand identity systems and responsive web UI components with Figma prototypes for developer handoff across 10+ brand projects in 5+ industries, spanning both print and digital media.',
    metric: '50+ Creatives',
  },
];

export default function Experience({ onNavigate }: ExperienceProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-screen bg-cream-50">
      {/* Header */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="container-max section-padding text-center">
          <span className="section-label reveal">Journey</span>
          <h1 className="heading-lg text-rose-900 mb-3 reveal">Experience & Education</h1>
          <div className="divider mx-auto mb-6 reveal" />
          <p className="body-lg text-neutral-500 max-w-xl mx-auto reveal">
            A timeline of my professional growth — from foundational education to real-world design impact.
          </p>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="flex items-center gap-3 mb-12 reveal">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center">
              <Briefcase size={18} className="text-white" />
            </div>
            <div>
              <span className="label-text text-rose-400 block">Professional</span>
              <h2 className="heading-sm text-rose-900">Work Experience</h2>
            </div>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-rose-300 via-mauve-300 to-transparent hidden sm:block" />

            <div className="space-y-10">
              {workExperience.map((exp, i) => (
                <div key={i} className="relative reveal sm:pl-16" style={{ transitionDelay: `${i * 150}ms` }}>
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-0 w-12 h-12 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg shadow-rose-100 hidden sm:flex`}>
                    <Briefcase size={18} className="text-white" />
                  </div>

                  <div className={`relative bg-white rounded-3xl border ${exp.current ? 'border-rose-200 shadow-xl shadow-rose-50' : 'border-cream-200 shadow-sm'} p-8`}>
                    {/* Current badge */}
                    {exp.current && (
                      <div className="absolute -top-3 left-6 flex items-center gap-1.5 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        Currently Here
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        <h3 className="font-display font-semibold text-rose-900 text-xl mb-1">{exp.role}</h3>
                        <p className="text-neutral-600 font-medium">{exp.company}</p>
                      </div>
                      <div className="flex-shrink-0 flex flex-col items-start sm:items-end gap-1.5">
                        <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                          <Calendar size={13} className="text-rose-400" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                          <MapPin size={13} className="text-rose-400" />
                          {exp.location}
                        </div>
                        <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {exp.highlights.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-neutral-600 leading-relaxed">
                          <CheckCircle size={15} className="text-rose-400 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-cream-100">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-cream-50 border border-rose-100 text-rose-700 text-xs font-medium rounded-full hover:bg-rose-50 transition-colors">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Projects */}
      <section className="py-20 bg-cream-50">
        <div className="container-max section-padding">
          <div className="flex items-center gap-3 mb-12 reveal">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <span className="label-text text-gold-500 block">Portfolio</span>
              <h2 className="heading-sm text-rose-900">Key Projects</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {keyProjects.map((project, i) => (
              <div
                key={i}
                className="reveal bg-white rounded-3xl border border-cream-200 p-8 hover:shadow-xl hover:border-rose-200 hover:-translate-y-1 transition-all duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display font-semibold text-rose-900 text-lg leading-snug">{project.title}</h3>
                  <span className="flex-shrink-0 ml-3 px-3 py-1 bg-rose-500 text-white text-xs font-semibold rounded-full">
                    {project.metric}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tools.map((tool) => (
                    <span key={tool} className="px-2.5 py-0.5 bg-cream-50 border border-rose-100 text-rose-600 text-xs font-medium rounded-full">
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-neutral-500 leading-relaxed">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="flex items-center gap-3 mb-12 reveal">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mauve-400 to-mauve-600 flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <div>
              <span className="label-text text-mauve-500 block">Academic</span>
              <h2 className="heading-sm text-rose-900">Education</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {education.map(({ degree, institution, period, color, note }, i) => (
              <div
                key={i}
                className="reveal bg-cream-50 rounded-3xl border border-cream-200 p-7 hover:bg-white hover:shadow-lg hover:border-rose-100 transition-all duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-sm`}>
                  <GraduationCap size={20} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-rose-900 mb-1 leading-snug">{degree}</h3>
                <p className="text-sm text-neutral-600 mb-3">{institution}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                    <Calendar size={12} className="text-rose-300" />
                    {period}
                  </div>
                  <span className="text-xs font-medium text-rose-500 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                    {note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
