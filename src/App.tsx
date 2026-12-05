import React, { useEffect, useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import {
  EXPERIENCE,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
} from './data/portfolioData';
import { SectionHeading } from './components/SectionHeading';

const projectBar: Record<Project['iconKey'], string> = {
  commerce: 'bg-brand',
  systems: 'bg-brand',
  robotics: 'bg-brand',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveSection(NAV_ITEMS[i].id);
          return;
        }
      }
      setActiveSection('about');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="min-h-screen bg-white text-ink overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-xl font-semibold tracking-tight"
          >
            Ashish Kurkule
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`py-1 text-sm font-medium border-b-2 transition-colors ${
                  activeSection === item.id
                    ? 'border-brand text-brand'
                    : 'border-transparent text-ink/70 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-md border border-brand px-4 py-2 text-sm font-medium text-brand hover:bg-brand hover:text-white transition-colors"
            >
              <FileText className="w-4 h-4" /> Resume
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="md:hidden rounded-md border border-line p-2"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-line bg-white px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="block w-full text-left py-2.5 text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="block py-2.5 text-sm font-medium">
              Resume
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="about" className="py-10 sm:py-14 bg-tint border-b border-line scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="font-display font-semibold tracking-tight leading-[1.05] text-5xl sm:text-7xl">
                Ashish Kurkule
              </h1>
              <div aria-hidden="true" className="mt-4 h-[3px] w-20 bg-brand" />
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{PROFILE.intro}</p>
              <p className="mt-2 max-w-2xl text-sm text-ink/60">{PROFILE.byline}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => go('projects')}
                  className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark transition-colors"
                >
                  View projects
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-md border border-line p-2.5 hover:bg-brand hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-md border border-line p-2.5 hover:bg-brand hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <dl className="lg:col-span-5 rounded-2xl border border-line bg-white p-6 shadow-sm divide-y divide-line">
              {[
                ['Role', 'Associate Software Engineer'],
                ['Company', 'Thinkhumble Creative Solutions'],
                ['Location', 'Pune, Maharashtra, India'],
                ['Focus', 'Backend, payments, distributed workers'],
                ['Certified', 'AWS Cloud Practitioner'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 py-2.5 first:pt-0 last:pb-0">
                  <dt className="w-24 shrink-0 text-sm text-ink/60">{k}</dt>
                  <dd className="text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-10 sm:py-14 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionHeading title="Skills" />
            <dl className="divide-y divide-line">
              {SKILL_GROUPS.map((g) => (
                <div key={g.label} className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 py-3">
                  <dt className="font-display text-lg font-semibold">{g.label}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full bg-tint px-3 py-1 text-sm font-medium text-brand">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="pb-10 sm:pb-14 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionHeading title="Projects" />
            <div className="space-y-8">
              {PROJECTS.map((p) => (
                <article key={p.id} className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-4">
                  <div className="md:col-span-5 flex gap-4">
                    <span className={`w-1.5 shrink-0 rounded-full ${projectBar[p.iconKey]}`} aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-semibold leading-tight">{p.title}</h3>
                      <p className="mt-1 text-sm text-ink/60">{p.tag}</p>
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-base text-ink/80">{p.summary}</p>
                    <ul className="mt-3 space-y-1.5 list-disc pl-5 marker:text-brand">
                      {p.highlights.map((h) => (
                        <li key={h} className="text-[15px] leading-snug">
                          {h}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-ink/70 leading-relaxed">{p.stack.join(', ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="pb-10 sm:pb-14 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionHeading title="Experience" />

            <div className="mb-6" aria-label="2026 timeline: internship March to June, full-time July onward">
              <div className="grid grid-cols-12 gap-0.5">
                <div className="col-start-3 col-span-4 h-3 rounded-sm bg-brand/40" />
                <div className="col-start-7 col-span-6 h-3 rounded-sm bg-brand" />
              </div>
              <div className="mt-1 grid grid-cols-12 text-[11px] text-ink/60">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
              <p className="mt-1 text-xs text-ink/60">2026. Light purple is the internship, dark purple is the full-time role.</p>
            </div>

            <div className="space-y-8">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-3">
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl font-semibold leading-tight">{exp.role}</h3>
                    <p className="mt-1 text-sm">{exp.company}</p>
                    <p className="mt-1 text-sm text-ink/60">
                      {exp.period} ({exp.type})
                    </p>
                  </div>
                  <ul className="md:col-span-8 space-y-2 list-disc pl-5 marker:text-brand">
                    {exp.bullets.map((b) => (
                      <li key={b} className="text-[15px] leading-snug">
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-brand text-white py-12 sm:py-14 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Contact</h2>
            <div aria-hidden="true" className="mt-4 h-[3px] w-16 bg-white/60" />
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-8 block break-all font-display text-2xl sm:text-4xl font-semibold text-white hover:underline underline-offset-4"
            >
              {PROFILE.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-brand transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-brand transition-colors"
              >
                <FileText className="w-4 h-4" /> Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-brand transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm hover:bg-white hover:text-brand transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
            <p className="mt-12 text-xs text-white/60">
              © 2026 {PROFILE.name}. {PROFILE.location}.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
