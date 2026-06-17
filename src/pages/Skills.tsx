import { useEffect, useRef, useState } from 'react';
import { Figma, Layers, Monitor, Palette, Type, Globe, Video, Users } from 'lucide-react';

const designToolSkills = [
  { name: 'Figma', level: 95, desc: 'Design systems, prototyping, auto-layout' },
  { name: 'Adobe Photoshop', level: 90, desc: 'Photo manipulation, visual compositing' },
  { name: 'Adobe Illustrator', level: 85, desc: 'Vector graphics, logo design, illustration' },
  { name: 'Canva', level: 92, desc: 'Social media, marketing materials' },
  { name: 'Corel Draw', level: 75, desc: 'Vector design, print materials' },
];

const uxSkills = [
  { name: 'Design Systems', level: 90, desc: 'Component libraries, tokens, documentation' },
  { name: 'Wireframing', level: 95, desc: 'Low-to-high fidelity wireframes' },
  { name: 'User Flows', level: 88, desc: 'Task analysis, flow mapping' },
  { name: 'High-Fidelity Mockups', level: 92, desc: 'Pixel-perfect screen designs' },
  { name: 'Usability Testing', level: 80, desc: 'User research, testing methodologies' },
  { name: 'Responsive Design', level: 90, desc: 'Mobile-first, cross-device design' },
  { name: 'Information Architecture', level: 82, desc: 'Content hierarchy, navigation design' },
];

const otherSkills = [
  { name: 'Brand Identity', level: 88, desc: 'Logo, guidelines, visual language' },
  { name: 'Visual Design', level: 90, desc: 'Composition, colour theory, typography' },
  { name: 'Social Media Graphics', level: 92, desc: 'Platform-optimised creatives' },
  { name: 'Video Editing', level: 70, desc: 'Motion, cuts, basic effects' },
  { name: 'HTML/CSS Basics', level: 60, desc: 'Dev handoff understanding' },
  { name: 'User Research', level: 78, desc: 'Interviews, surveys, insights' },
];

const toolCards = [
  { icon: Figma, name: 'Figma', category: 'Design', color: 'from-rose-400 to-rose-600' },
  { icon: Layers, name: 'Photoshop', category: 'Adobe', color: 'from-blue-400 to-blue-600' },
  { icon: Palette, name: 'Illustrator', category: 'Adobe', color: 'from-amber-400 to-orange-500' },
  { icon: Type, name: 'Canva', category: 'Design', color: 'from-teal-400 to-teal-600' },
  { icon: Monitor, name: 'Corel Draw', category: 'Design', color: 'from-mauve-400 to-mauve-600' },
  { icon: Globe, name: 'HTML/CSS', category: 'Web Basics', color: 'from-rose-300 to-mauve-400' },
  { icon: Video, name: 'Video Editing', category: 'Other', color: 'from-gold-400 to-gold-600' },
  { icon: Users, name: 'User Research', category: 'UX', color: 'from-rose-500 to-mauve-500' },
];

function SkillBar({ name, level, desc, delay = 0 }: { name: string; level: number; desc: string; delay?: number }) {
  const [filled, setFilled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setFilled(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  const getColor = (level: number) => {
    if (level >= 90) return 'from-rose-400 to-rose-600';
    if (level >= 80) return 'from-rose-300 to-mauve-500';
    if (level >= 70) return 'from-mauve-400 to-mauve-600';
    return 'from-gold-400 to-gold-600';
  };

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <div>
          <span className="font-medium text-neutral-800 text-sm">{name}</span>
          <span className="text-xs text-neutral-400 ml-2 hidden sm:inline">{desc}</span>
        </div>
        <span className="text-sm font-semibold text-rose-600 tabular-nums">{level}%</span>
      </div>
      <div className="h-2.5 bg-rose-50 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getColor(level)} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: filled ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
          <span className="section-label reveal">Expertise</span>
          <h1 className="heading-lg text-rose-900 mb-3 reveal">Skills & Capabilities</h1>
          <div className="divider mx-auto mb-6 reveal" />
          <p className="body-lg text-neutral-500 max-w-xl mx-auto reveal">
            A blend of creative intuition and technical precision — here's the full toolkit I bring to every project.
          </p>
        </div>
      </section>

      {/* Tool Cards Marquee */}
      <section className="py-10 bg-white overflow-hidden border-y border-rose-50">
        <div className="flex items-center gap-6 marquee-track">
          {[...toolCards, ...toolCards].map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 bg-cream-50 rounded-2xl border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all duration-200 flex-shrink-0 cursor-default"
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center`}>
                  <Icon size={15} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-700">{tool.name}</p>
                  <p className="text-xs text-neutral-400">{tool.category}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Skill Bars */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24">
            {/* Design Tools */}
            <div className="reveal-left">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center">
                  <Palette size={18} className="text-white" />
                </div>
                <div>
                  <span className="label-text text-rose-400 block">Category 01</span>
                  <h2 className="heading-sm text-rose-900">Design Tools</h2>
                </div>
              </div>
              <div className="space-y-5">
                {designToolSkills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 120} />
                ))}
              </div>
            </div>

            {/* UX Skills */}
            <div className="reveal-right">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mauve-400 to-mauve-600 flex items-center justify-center">
                  <Monitor size={18} className="text-white" />
                </div>
                <div>
                  <span className="label-text text-mauve-500 block">Category 02</span>
                  <h2 className="heading-sm text-rose-900">UI/UX Skills</h2>
                </div>
              </div>
              <div className="space-y-5">
                {uxSkills.map((skill, i) => (
                  <SkillBar key={skill.name} {...skill} delay={i * 100} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Skills */}
      <section className="py-20 bg-cream-50">
        <div className="container-max section-padding">
          <div className="mb-12 reveal">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Layers size={18} className="text-white" />
              </div>
              <div>
                <span className="label-text text-gold-500 block">Category 03</span>
                <h2 className="heading-sm text-rose-900">Other Skills</h2>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-5">
            {otherSkills.map((skill, i) => (
              <div key={skill.name} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <SkillBar {...skill} delay={i * 100} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Tags Cloud */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding text-center">
          <span className="section-label reveal">All Skills</span>
          <h2 className="heading-sm text-rose-900 mb-8 reveal">The Complete Toolkit</h2>

          <div className="flex flex-wrap justify-center gap-3 reveal">
            {[
              'Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Corel Draw',
              'Design Systems', 'Wireframing', 'User Flows', 'High-Fidelity Mockups',
              'Usability Testing', 'Responsive Design', 'Information Architecture',
              'Prototyping', 'WCAG Accessibility', 'Brand Identity', 'Visual Design',
              'Social Media Graphics', 'Video Editing', 'User Research', 'Typography',
              'Colour Theory', 'Developer Handoff', 'HTML (Basic)', 'CSS (Basic)',
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-cream-50 border border-rose-100 text-neutral-700 text-sm font-medium rounded-full hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
