import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import api from './lib/api';
import { useAuth } from './context/AuthContext';
import {
  achievements,
  certifications,
  heroStats,
  introHighlights,
  projects,
  roadmap,
  skillGroups,
  socialLinks
} from './data/siteData';

const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

const fadeIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
};

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.28 }} className="mb-10 max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.34em] text-aws-300/80">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{description}</p>
    </motion.div>
  );
}

function Badge({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200',
        className
      )}
    >
      {children}
    </span>
  );
}

function Button({ href, onClick, children, variant = 'primary', download, type = 'button' }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-aws-300/70 focus:ring-offset-2 focus:ring-offset-slate-950';
  const styles = {
    primary: 'bg-gradient-to-r from-aws-500 via-amber-400 to-cloud-400 text-slate-950 shadow-[0_20px_50px_-18px_rgba(255,153,0,0.65)] hover:brightness-110',
    secondary: 'border border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10',
    subtle: 'border border-cloud-400/30 bg-cloud-400/10 text-cloud-100 hover:bg-cloud-400/15'
  };

  if (href) {
    return (
      <a className={cn(base, styles[variant])} href={href} download={download} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(base, styles[variant])}>
      {children}
    </button>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="mt-4 rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-panel lg:hidden"
        >
          <div className="flex flex-col gap-3 text-sm text-slate-200">
            {['about', 'skills', 'certifications', 'projects', 'roadmap', 'achievement', 'contact'].map((item) => (
              <a key={item} href={`#${item}`} onClick={onClose} className="rounded-2xl px-4 py-3 transition hover:bg-white/5">
                {item === 'roadmap' ? 'Experience' : item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
            <a href="/admin/login" onClick={onClose} className="rounded-2xl border border-aws-400/30 bg-aws-400/10 px-4 py-3 font-semibold text-aws-200 transition hover:bg-aws-400/15">
              Admin Dashboard
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
      <div className="section-shell py-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-aws-400/25 bg-aws-400/10 text-lg font-bold text-aws-200 shadow-glow transition group-hover:scale-105">
              VP
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">Vraj Patel</p>
              <p className="text-xs text-slate-400">DevOps & Cloud Engineer</p>
            </div>
          </a>

          <nav className="hidden items-center gap-2 lg:flex">
            {['about', 'skills', 'certifications', 'projects', 'roadmap', 'achievement', 'contact'].map((item) => (
              <a key={item} href={`#${item}`} className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
                {item === 'roadmap' ? 'Experience' : item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
            <a href="/admin/login" className="ml-2 rounded-full border border-aws-400/30 bg-aws-400/10 px-4 py-2 text-sm font-semibold text-aws-200 transition hover:bg-aws-400/15">
              Admin
            </a>
          </nav>

          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white lg:hidden" onClick={() => setMenuOpen((value) => !value)}>
            <span className="sr-only">Toggle menu</span>
            <span className="flex flex-col gap-1.5">
              <span className={cn('h-0.5 w-5 rounded-full bg-current transition', menuOpen && 'translate-y-2 rotate-45')} />
              <span className={cn('h-0.5 w-5 rounded-full bg-current transition', menuOpen && 'opacity-0')} />
              <span className={cn('h-0.5 w-5 rounded-full bg-current transition', menuOpen && '-translate-y-2 -rotate-45')} />
            </span>
          </button>
        </div>
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-10 lg:pb-28 lg:pt-16">
      <div className="absolute inset-0 hero-grid opacity-40" />
      <div className="section-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div variants={sectionReveal} initial="hidden" animate="visible" className="max-w-3xl">
            <Badge className="mb-6 border-aws-400/20 bg-aws-400/10 text-aws-100">AWS Certified Cloud Practitioner</Badge>
            <h1 className="text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Vraj Patel
              <span className="mt-4 block gradient-text">DevOps Engineer | Cloud Engineer | AWS Certified</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Final-year Information Technology student focused on cloud-native infrastructure, automation, Linux operations, CI/CD, and reliable production systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={socialLinks.resume} download>
                Download Resume
              </Button>
              <Button href="#contact" variant="secondary">
                Contact Me
              </Button>
              <Button href={socialLinks.github} variant="subtle">
                GitHub
              </Button>
              <Button href={socialLinks.linkedin} variant="subtle">
                LinkedIn
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <motion.div key={stat.label} variants={fadeIn} initial="hidden" animate="visible" className="glass-panel rounded-3xl p-5">
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="relative">
            <div className="absolute -left-10 top-12 h-32 w-32 rounded-full bg-cloud-500/20 blur-3xl" />
            <div className="absolute -right-8 bottom-4 h-44 w-44 rounded-full bg-aws-500/15 blur-3xl" />
            <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/80 p-6">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono tracking-[0.24em]">CLOUD OPS STATUS</span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-emerald-200">Online</span>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    { label: 'Infrastructure as Code', value: 'Terraform, CloudFormation, Docker' },
                    { label: 'Delivery Pipeline', value: 'GitHub Actions, Build, Test, Deploy' },
                    { label: 'Observability', value: 'CloudWatch, Logs, Alerts, Dashboards' },
                    { label: 'Reliability', value: 'Linux, Nginx, Auto Scaling, High Availability' }
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="mt-1 text-sm text-slate-400">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs font-medium text-slate-300">
                  {['AWS', 'Docker', 'Linux'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-4">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="About Me"
          title="Cloud-first thinking, DevOps discipline, recruiter-friendly delivery."
          description="I build systems that are easy to understand in an interview and practical to run in production. My focus is on infrastructure that scales, observability that explains itself, and automation that removes repetition."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="glass-panel rounded-[2rem] p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {introHighlights.map((text) => (
                <div key={text} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm leading-7 text-slate-300">
                  {text}
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
              <p>
                AWS Certified Cloud Practitioner with a strong interest in scalable cloud architectures, resilient deployments, and practical platform engineering.
              </p>
              <p>
                I enjoy translating infrastructure decisions into clear, measurable outcomes for recruiters, hiring managers, and engineering teams alike.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="glass-panel rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cloud-300">Core Focus</p>
            <div className="mt-5 space-y-4">
              {[
                ['Cloud Infrastructure', 'Designing AWS environments with predictable scaling and secure access control.'],
                ['DevOps Automation', 'Reducing manual steps with pipelines, scripts, and container tooling.'],
                ['System Reliability', 'Using logs, metrics, and alerts to keep services understandable and stable.']
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-base font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Skills"
          title="A practical toolkit across cloud, DevOps, software, and data."
          description="The portfolio emphasizes the tools most relevant to cloud engineering interviews, production support, and DevOps-focused full stack roles."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <motion.div key={group.title} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.24 }} className="glass-panel rounded-[2rem] p-6">
              <div className={cn('rounded-2xl bg-gradient-to-br p-5', group.accent)}>
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-slate-300/80">{group.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} className="border-white/10 bg-slate-950/40 text-slate-100">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Certifications"
          title="Credentials that reinforce cloud and engineering credibility."
          description="Displayed as recruiter-friendly cards with issuer, context, and status cues for quick scanning."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((item, index) => (
            <motion.article key={item.title} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className={cn('glass-panel rounded-[2rem] p-6', index === certifications.length - 1 && 'xl:col-span-1')}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.28em] text-aws-300">Verified Credential</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                </div>
                <Badge className="border-aws-400/20 bg-aws-400/10 text-aws-100">{item.year}</Badge>
              </div>
              <p className="mt-4 text-sm font-medium text-cloud-200">{item.issuer}</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diagram({ nodes }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5 xl:gap-2">
        {nodes.map((node, index) => (
          <div key={node} className="relative flex items-center">
            <div className="w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center text-xs font-semibold text-slate-200">
              {node}
            </div>
            {index < nodes.length - 1 && <div className="hidden h-px flex-1 bg-gradient-to-r from-aws-400/70 to-cloud-400/70 xl:block" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} className="glass-panel group rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-white/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge className="border-cloud-400/20 bg-cloud-400/10 text-cloud-100">{project.label}</Badge>
        <div className="flex gap-2 text-xs text-slate-400">
          {project.features.slice(0, 3).map((feature) => (
            <span key={feature} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
              {feature}
            </span>
          ))}
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>

      <div className="mt-6">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.28em] text-slate-500">Architecture Diagram</p>
        <Diagram nodes={project.diagram} />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.features.map((feature) => (
          <Badge key={feature}>{feature}</Badge>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button href={project.githubUrl} variant="secondary">
          GitHub
        </Button>
        <Button href={project.liveUrl} variant="primary">
          Live Demo
        </Button>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Projects"
          title="Technical projects with architecture context, not just screenshots."
          description="Each card shows the problem area, the stack, the deployment path, and a recruiter-friendly summary of what was built."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="roadmap" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Experience Timeline"
          title="Learning roadmap built around practical operations and platform work."
          description="This timeline presents the progression from foundational Linux and Git knowledge through cloud, automation, and orchestration learning."
        />
        <div className="relative pl-6 md:pl-8">
          <div className="absolute left-2 top-0 h-full w-1 rounded-full timeline-line md:left-3" />
          <div className="space-y-6">
            {roadmap.map((item, index) => (
              <motion.div key={item.stage} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="relative rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-7">
                <div className="absolute -left-[1.75rem] top-7 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-slate-950 text-xs font-bold text-aws-200 shadow-glow">
                  {index + 1}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-white">{item.stage}</h3>
                  <Badge className={item.status === 'Learning' ? 'border-cloud-400/20 bg-cloud-400/10 text-cloud-100' : 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100'}>
                    {item.status}
                  </Badge>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievement() {
  return (
    <section id="achievement" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Achievement"
          title="Competition proof, not just coursework."
          description="A clear highlight for recruiters reviewing leadership, execution, and collaboration skills under time constraints."
        />
        <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="glass-panel rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-aws-300">Hackathon Result</p>
            <h3 className="mt-4 text-3xl font-bold text-white">2nd Runner-Up at Tark Shaashtra Hackathon</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Recognized for delivering a strong technical solution with clear product thinking, execution discipline, and presentation quality.
            </p>
          </div>
          <div className="glass-panel rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cloud-300">Highlights</p>
            <div className="mt-5 space-y-3">
              {achievements.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      await api.post('/contact', form);
      setStatus({ type: 'success', message: 'Your message has been sent and saved to MongoDB.' });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      const responseMessage = error?.response?.data?.message || 'Unable to send the message right now. Please try again.';
      setStatus({ type: 'error', message: responseMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Contact"
          title="A clean capture path for recruiters and opportunities."
          description="Contact submissions are sent through the backend API, validated, and saved to MongoDB for the admin dashboard."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] p-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cloud-300">Message Vraj</p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
              <p>Use the form if you want to discuss DevOps, cloud projects, internship opportunities, or technical collaborations.</p>
              <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                <p className="text-sm font-semibold text-white">Best for recruiters</p>
                <p className="mt-1 text-slate-400">Quick response path, simple layout, and a straightforward admin workflow behind the scenes.</p>
              </div>
            </div>
          </motion.div>

          <motion.form onSubmit={handleSubmit} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="glass-panel rounded-[2rem] p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aws-400/40"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aws-400/40"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="mt-4 block space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aws-400/40"
                placeholder="Tell me about the role, project, or opportunity."
              />
            </label>

            {status.message && (
              <div className={cn('mt-4 rounded-2xl border px-4 py-3 text-sm', status.type === 'success' ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100' : 'border-rose-400/20 bg-rose-400/10 text-rose-100')}>
                {status.message}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
              <Button href={socialLinks.email} variant="secondary">
                Email Directly
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="section-shell flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>Built for recruiter visibility, cloud credibility, and production-style deployment.</p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={socialLinks.github} className="transition hover:text-white">
            GitHub
          </a>
          <a href={socialLinks.linkedin} className="transition hover:text-white">
            LinkedIn
          </a>
          <a href="/admin/login" className="transition hover:text-white">
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}

function RootPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Timeline />
        <Achievement />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

function AdminLoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(form);
      navigate('/admin', { replace: true });
    } catch (loginError) {
      setError(loginError?.response?.data?.message || 'Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center">
        <motion.form onSubmit={submit} variants={fadeIn} initial="hidden" animate="visible" className="glass-panel-strong w-full rounded-[2rem] p-8">
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-aws-300">Protected Access</p>
          <h1 className="mt-3 text-3xl font-bold text-white">Admin Login</h1>
          <p className="mt-3 text-sm leading-7 text-slate-400">Authenticate to review contact messages and manage inquiries.</p>

          <label className="mt-6 block space-y-2 text-sm text-slate-300">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-aws-400/40"
            />
          </label>

          <label className="mt-4 block space-y-2 text-sm text-slate-300">
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-aws-400/40"
            />
          </label>

          {error && <p className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p>}

          <Button type="submit" variant="primary" className="mt-6 w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Use the credentials defined in the backend environment variables for local or Docker deployment.
          </p>
        </motion.form>
      </div>
    </div>
  );
}

function AdminDashboardPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchContacts = async () => {
    setLoading(true);
    setError('');

    try {
      const { data } = await api.get('/contact');
      setContacts(data.contacts || []);
    } catch (fetchError) {
      setError(fetchError?.response?.data?.message || 'Failed to load contact messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const deleteContact = async (id) => {
    const confirmed = window.confirm('Delete this contact message?');

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/contact/${id}`);
      setContacts((current) => current.filter((item) => item._id !== id));
    } catch (deleteError) {
      setError(deleteError?.response?.data?.message || 'Unable to delete the selected message.');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const summary = useMemo(() => {
    const latest = contacts[0];
    return {
      total: contacts.length,
      latest: latest ? new Date(latest.createdAt).toLocaleString() : 'No messages yet'
    };
  }, [contacts]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100">
      <div className="section-shell">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-aws-300">Admin Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold text-white">Contact Messages</h1>
            <p className="mt-2 text-sm text-slate-400">View and manage submissions stored in MongoDB.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={fetchContacts} variant="secondary">
              Refresh
            </Button>
            <Button onClick={handleLogout} variant="primary">
              Logout
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm text-slate-400">Total Messages</p>
            <p className="mt-2 text-4xl font-bold text-white">{summary.total}</p>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm text-slate-400">Latest Submission</p>
            <p className="mt-2 text-xl font-semibold text-white">{summary.latest}</p>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm text-slate-400">Security</p>
            <p className="mt-2 text-xl font-semibold text-white">JWT Protected</p>
          </div>
        </div>

        {error && <p className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p>}

        <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 shadow-panel">
          {loading ? (
            <div className="p-8 text-sm text-slate-400">Loading messages...</div>
          ) : contacts.length === 0 ? (
            <div className="p-8 text-sm text-slate-400">No contact messages yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-[0.24em] text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Message</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {contacts.map((message) => (
                    <tr key={message._id} className="align-top transition hover:bg-white/5">
                      <td className="px-6 py-5 font-semibold text-white">{message.name}</td>
                      <td className="px-6 py-5 text-slate-300">{message.email}</td>
                      <td className="px-6 py-5 text-slate-300">
                        <p className="max-w-xl whitespace-pre-wrap leading-7">{message.message}</p>
                      </td>
                      <td className="px-6 py-5 text-slate-400">{new Date(message.createdAt).toLocaleString()}</td>
                      <td className="px-6 py-5">
                        <Button onClick={() => deleteContact(message._id)} variant="secondary">
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

