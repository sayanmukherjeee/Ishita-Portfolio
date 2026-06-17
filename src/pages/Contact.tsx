import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, MessageCircle, Clock, CheckCircle, Github, Dribbble } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ishusingha40@gmail.com',
    href: 'mailto:ishusingha40@gmail.com',
    color: 'from-rose-400 to-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 339325539',
    href: 'tel:+91339325539',
    color: 'from-mauve-400 to-mauve-600',
    bg: 'bg-mauve-50',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bankura, West Bengal, India',
    href: null,
    color: 'from-gold-400 to-gold-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/ishita-singha',
    color: 'from-rose-500 to-mauve-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View my code',
    href: 'https://github.com/IshitaSingha/My-Works',
    color: 'from-neutral-700 to-neutral-900',
    bg: 'bg-neutral-50',
  },
  {
    icon: Dribbble,
    label: 'Dribbble',
    value: 'See my shots',
    href: 'https://dribbble.com/ishita-singha',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
  },
];

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<FormData>>({});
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

    const reveals = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    // Simulate sending
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div ref={sectionRef} className="min-h-screen bg-cream-50">
      {/* Header */}
      <section className="pt-32 pb-20 mesh-gradient">
        <div className="container-max section-padding text-center">
          <span className="section-label reveal">Contact</span>
          <h1 className="heading-lg text-rose-900 mb-3 reveal">Let's Work Together</h1>
          <div className="divider mx-auto mb-6 reveal" />
          <p className="body-lg text-neutral-500 max-w-xl mx-auto reveal">
            Have a project in mind or just want to say hi? I'd love to hear from you. Let's create something beautiful together.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-5 gap-12 xl:gap-16">
            {/* Info Side */}
            <div className="lg:col-span-2 reveal-left">
              <h2 className="heading-sm text-rose-900 mb-3">Get In Touch</h2>
              <p className="body-md text-neutral-500 mb-8 leading-relaxed">
                I'm currently available for freelance projects, full-time roles, and collaborative opportunities. Response time is typically within 24 hours.
              </p>

              <div className="space-y-4 mb-8">
                {contactInfo.map(({ icon: Icon, label, value, href, color, bg }) => (
                  <div key={label} className="flex items-center gap-4 group">
                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300`}>
                      <Icon size={17} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-neutral-700 hover:text-rose-600 transition-colors duration-200"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-neutral-700">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Availability */}
              <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-semibold text-green-700">Available for Work</span>
                </div>
                <p className="text-sm text-green-600">Currently open to freelance projects and full-time opportunities.</p>
              </div>

              {/* Response time */}
              <div className="mt-4 flex items-center gap-2 text-sm text-neutral-400">
                <Clock size={14} />
                <span>Usually responds within 24 hours</span>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-3 reveal-right">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-10 bg-rose-50 rounded-3xl border border-rose-100">
                  <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-rose-500" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-rose-900 mb-3">Message Sent!</h3>
                  <p className="text-neutral-500 mb-6 max-w-xs">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-cream-50 rounded-3xl border border-cream-200 p-8">
                  <div className="flex items-center gap-2 mb-7">
                    <MessageCircle size={18} className="text-rose-500" />
                    <h3 className="font-display font-semibold text-rose-900 text-lg">Send a Message</h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2" htmlFor="name">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Priya Sharma"
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-neutral-800 placeholder-neutral-300 transition-all duration-200 outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 ${
                          errors.name ? 'border-red-300' : 'border-cream-200 hover:border-rose-200'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2" htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="priya@example.com"
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-neutral-800 placeholder-neutral-300 transition-all duration-200 outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 ${
                          errors.email ? 'border-red-300' : 'border-cream-200 hover:border-rose-200'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mb-5">
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2" htmlFor="subject">
                      Subject *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="UI/UX Design for my app..."
                      className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-neutral-800 placeholder-neutral-300 transition-all duration-200 outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 ${
                        errors.subject ? 'border-red-300' : 'border-cream-200 hover:border-rose-200'
                      }`}
                    />
                    {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="mb-7">
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2" htmlFor="message">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, and how I can help..."
                      className={`w-full px-4 py-3 bg-white border rounded-xl text-sm text-neutral-800 placeholder-neutral-300 transition-all duration-200 outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-400 resize-none ${
                        errors.message ? 'border-red-300' : 'border-cream-200 hover:border-rose-200'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map / Location Visual */}
      <section className="py-16 bg-cream-50">
        <div className="container-max section-padding text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-cream-200 shadow-sm reveal">
            <MapPin size={18} className="text-rose-500" />
            <span className="font-medium text-neutral-700">Based in</span>
            <span className="font-display font-semibold text-rose-800">Bankura, West Bengal, India</span>
            <span className="text-neutral-400">•</span>
            <span className="text-sm text-neutral-500">Open to remote & on-site opportunities</span>
          </div>
        </div>
      </section>
    </div>
  );
}
