'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Mail, Menu, Moon, Sparkles, Star, Sun, X } from 'lucide-react'
import type { Repo } from '@/lib/github'
import { portfolio, type Project } from '@/lib/portfolio'

const nav = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Journey', 'journey'],
] as const

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduced) {
      ref.current.textContent = String(value).padStart(2, '0')
      return
    }
    const controls = animate(0, value, {
      duration: 1.1,
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n)).padStart(2, '0')
      },
    })
    return () => controls.stop()
  }, [inView, reduced, value])
  return <span ref={ref}>00</span>
}

function SectionHead({ label, title, description }: { label: string; title: React.ReactNode; description?: string }) {
  return (
    <Reveal className="section-head">
      <div className="section-label mono-label">
        <span className="dot" /> {label}
      </div>
      <div className="head-row">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </Reveal>
  )
}

function Header() {
  const [light, setLight] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
  }, [light])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    nav.forEach(([, id]) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <header className="header">
        <a href="#top" className="brand" aria-label={`${portfolio.name}, back to top`}>
          <span className="brand-mark">
            {portfolio.initials.slice(0, 1)}
            <span>{portfolio.initials.slice(1, 2)}</span>
          </span>
          <span className="brand-name">{portfolio.name}</span>
        </a>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button className="icon-btn" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
            {light ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a href="#contact" className="cta">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button className="icon-btn menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
    </>
  )
}

function Hero() {
  const [a, b, c] = portfolio.tagline
  const lines = [
    { text: a, className: '' },
    { text: b, className: '' },
    { text: c, className: 'outline' },
  ]
  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <motion.div className="eyebrow mono-label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <span className="dot" /> {portfolio.role.toUpperCase()} <Sparkles size={14} />
        </motion.div>
        <h1>
          {lines.map((line, i) => (
            <motion.span
              key={line.text}
              className={line.className}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              {line.text}
              {i === lines.length - 1 && <span className="accent">.</span>}
            </motion.span>
          ))}
        </h1>
        <motion.div className="hero-bottom" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}>
          <p>
            Hi, I&apos;m <strong>{portfolio.name}.</strong> {portfolio.intro}
          </p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowDownRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact me <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>
            {portfolio.marquee.map((item) => (
              <span key={item}>
                {item} <i>✳</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section container">
      <SectionHead label="A LITTLE ABOUT ME" title={<>Curiosity, meet <span className="muted">craft.</span></>} />
      <div className="about">
        <Reveal>
          <div className="avatar">
            <div className="avatar-text mono-label">
              <span>THE HUMAN BEHIND THE CODE</span>
              <Sparkles size={15} color="var(--accent)" />
            </div>
            <img className="avatar-photo" src="/images/madivalesh.webp" alt={`Portrait of ${portfolio.name}`} />
            <div className="avatar-text mono-label">
              <span>{portfolio.location.toUpperCase()}</span>
            </div>
          </div>
        </Reveal>
        <Reveal className="about-copy">
          <h3>
            Building at the intersection of <em>learning</em> and shipping.
          </h3>
          {portfolio.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="facts">
            {portfolio.facts.map((f) => (
              <div key={f.label}>
                <strong>
                  <CountUp value={f.value} />
                </strong>
                <span>{f.label}</span>
              </div>
            ))}
            <div>
              <strong>∞</strong>
              <span>THINGS LEFT TO LEARN</span>
            </div>
          </div>
          {portfolio.resumeUrl ? (
            <a className="link" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
              VIEW RESUME <ArrowUpRight size={16} />
            </a>
          ) : (
            <a className="link" href="#contact">
              GET IN TOUCH <ArrowUpRight size={16} />
            </a>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHead label="THE TOOLKIT" title={<>What I bring <span className="muted">to the table.</span></>} description="The languages, frameworks and tools I reach for." />
        <div className="grid3">
          {portfolio.skills.map((skill, i) => (
            <Reveal key={skill.title} className="card">
              <div className="card-top">
                <span>{String(i + 1).padStart(2, '0')} / EXPERTISE</span>
                <span>✳</span>
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const monthYear = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function Projects({ repos }: { repos: Repo[] }) {
  // Link each curated project to its GitHub repo (by `repo` name, or a repo named like the project id).
  const matched = new Set<string>()
  const projects: Project[] = portfolio.projects.map((project) => {
    const repo = repos.find(
      (r) => (project.repo && r.name.toLowerCase() === project.repo.toLowerCase()) || normalize(r.name) === normalize(project.id),
    )
    if (repo) matched.add(repo.name)
    return { ...project, github: project.github || repo?.url || '', demo: project.demo || repo?.homepage || '' }
  })
  const otherRepos = repos.filter((r) => !matched.has(r.name))

  const filterOptions = ['All work', ...Array.from(new Set(projects.map((p) => p.filter)))]
  const [filter, setFilter] = useState('All work')
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = filter === 'All work' ? projects : projects.filter((p) => p.filter === filter)

  useEffect(() => {
    if (selected) dialog.current?.showModal()
    else if (dialog.current?.open) dialog.current.close()
  }, [selected])

  return (
    <section id="projects" className="section container">
      <SectionHead label="SELECTED WORK" title={<>Ideas made <span className="muted">real.</span></>} description="A selection of projects where curiosity met code." />
      <div className="filters" role="group" aria-label="Filter projects">
        {filterOptions.map((item) => (
          <button key={item} className={filter === item ? 'on' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="project-list">
        {visible.map((project, i) => (
          <Reveal key={project.id}>
            <article className="project">
              <button className="project-visual" onClick={() => setSelected(project)} aria-label={`View ${project.title} case study`}>
                <span className="big" aria-hidden="true">
                  {project.metric}
                </span>
                <span className="row">
                  <span style={{ color: '#7ee0c3' }}>● &nbsp;● &nbsp;●</span>
                  <span>{project.category}</span>
                </span>
                <span className="row">
                  <span>SELECTED WORK / {String(i + 1).padStart(2, '0')}</span>
                  <span>{project.metricLabel}</span>
                </span>
              </button>
              <div className="project-info">
                <div className="project-meta">
                  <span>
                    {String(i + 1).padStart(2, '0')} / {project.category}
                  </span>
                  <span>{project.tech[0]}</span>
                </div>
                <div className="project-main">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.short}</p>
                  </div>
                  <button className="round" onClick={() => setSelected(project)} aria-label={`Read about ${project.title}`}>
                    <ArrowUpRight size={21} />
                  </button>
                </div>
                <div className="tags">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {otherRepos.length > 0 && (
        <Reveal className="repos">
          <div className="repos-head">
            <span className="section-label mono-label">
              <span className="dot" /> LIVE FROM GITHUB
            </span>
            <a className="link" href={portfolio.github} target="_blank" rel="noreferrer">
              ALL REPOSITORIES <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="repo-grid">
            {otherRepos.map((repo) => (
              <a key={repo.name} className="repo" href={repo.url} target="_blank" rel="noreferrer">
                <div className="repo-top">
                  <h3>{repo.name}</h3>
                  <ArrowUpRight size={18} />
                </div>
                <p>{repo.description || 'No description yet.'}</p>
                <div className="repo-meta">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.stars > 0 && (
                    <span>
                      <Star size={12} /> {repo.stars}
                    </span>
                  )}
                  <span>Updated {monthYear(repo.pushedAt)}</span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      )}
      <dialog ref={dialog} className="modal" onClose={() => setSelected(null)} onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
        {selected && (
          <div className="modal-body">
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details">
              <X size={20} />
            </button>
            <span className="section-label mono-label">
              <span className="dot" /> {selected.category}
            </span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <div className="metric">
              <strong>{selected.metric}</strong>
              <span>{selected.metricLabel}</span>
            </div>
            <h3>PROJECT HIGHLIGHTS</h3>
            <ul>
              {selected.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="tags">
              {selected.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {(selected.github || selected.demo) && (
              <div className="modal-links">
                {selected.github && (
                  <a className="link" href={selected.github} target="_blank" rel="noreferrer">
                    GITHUB <ArrowUpRight size={16} />
                  </a>
                )}
                {selected.demo && (
                  <a className="link" href={selected.demo} target="_blank" rel="noreferrer">
                    LIVE DEMO <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="section alt">
      <div className="container">
        <SectionHead label="THE JOURNEY SO FAR" title={<>Always <span className="muted">in progress.</span></>} description="Research, publication and education so far." />
        <Reveal className="timeline">
          {portfolio.journey.map((item) => (
            <div className="t-item" key={item.title}>
              <div className="t-date">{item.date}</div>
              <div className="t-dot" />
              <div className="t-body">
                <span className="t-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
                <p>{item.note}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`)
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section container">
      <Reveal>
        <div className="contact-box">
          <div className="contact-copy">
            <div className="section-label mono-label">
              <span className="dot" /> HAVE A PROJECT IN MIND?
            </div>
            <h2>
              Let&apos;s make
              <br />
              <span className="muted">something</span>
              <br />
              matter<span className="accent">.</span>
            </h2>
            <p>Have an idea, a question, or an opportunity? My inbox is open.</p>
            <div className="contact-links">
              <a className="email" href={`mailto:${portfolio.email}`}>
                {portfolio.email} <ArrowUpRight size={18} />
              </a>
              {portfolio.phone && (
                <a className="email" href={`tel:${portfolio.phone.replace(/[^+\d]/g, '')}`}>
                  {portfolio.phone} <ArrowUpRight size={18} />
                </a>
              )}
            </div>
            <div className="socials">
              {portfolio.github && (
                <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  GH
                </a>
              )}
              {portfolio.linkedin && (
                <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  IN
                </a>
              )}
              <a href={`mailto:${portfolio.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
          <form className="form" onSubmit={submit}>
            <label>
              Your name
              <input name="name" required placeholder="What should I call you?" />
            </label>
            <label>
              Your email
              <input name="email" type="email" required placeholder="you@example.com" />
            </label>
            <label>
              Your message
              <textarea name="message" required rows={3} placeholder="Tell me a little about your idea..." />
            </label>
            <button className="btn btn-primary" type="submit">
              Start a conversation <ArrowUpRight size={18} />
            </button>
            <p className="note" role="status">
              {sent ? 'Your email app is ready with your message.' : 'This opens your email app with a ready-to-send message.'}
            </p>
          </form>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="container footer">
      <a className="brand" href="#top">
        <span className="brand-mark">
          {portfolio.initials.slice(0, 1)}
          <span>{portfolio.initials.slice(1, 2)}</span>
        </span>
        <span className="brand-name">{portfolio.name}</span>
      </a>
      <p>MADE WITH CURIOSITY &amp; A LITTLE BIT OF CODE.</p>
      <a className="top" href="#top">
        BACK TO TOP <ArrowUp size={15} />
      </a>
    </footer>
  )
}

export function Portfolio({ repos }: { repos: Repo[] }) {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects repos={repos} />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
