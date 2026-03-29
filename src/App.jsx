import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  MapPin, Mail, Linkedin, Code2, Brain, Layers, Terminal,
  GraduationCap, Award, TrendingUp, Zap, Globe, Users, Calendar,
  ChevronDown, Building2, Rocket, Network, Wrench, Star, BarChart3,
} from 'lucide-react'
import './App.css'

// ── DATA ──────────────────────────────────────────────────────────────────────

const IMPACT = [
  { value: 30, suffix: 'K+', prefix: '$', label: 'Annualised savings per client',   icon: TrendingUp },
  { value: 8,  suffix: '',   prefix: '',  label: 'Production AI systems shipped',    icon: Rocket     },
  { value: 95, suffix: '%',  prefix: '',  label: 'Per-call cost reduction',          icon: Zap        },
  { value: 33, suffix: '%',  prefix: '',  label: 'Lead conversion growth',           icon: BarChart3  },
  { value: 94, suffix: '%',  prefix: '',  label: 'ML model accuracy achieved',       icon: Brain      },
  { value: 10, suffix: '+',  prefix: '',  label: 'Web applications delivered',       icon: Globe      },
]

const EXPERIENCE = [
  {
    role: 'AI Engineer / Software Engineer',
    company: 'All in IT Solutions',
    period: 'Jul 2024 - Present',
    badge: 'Part-time',
    color: 'cyan',
    bullets: [
      'Engineered 8 internal automation systems using n8n, Make, Vapi, OpenAI, and Claude APIs, delivering $15K-$30K in annualised savings per client across 5+ live business environments',
      'Built React and PostgreSQL operator interfaces integrating Google Ads, Meta, and web contact data into a unified platform, growing lead conversions by 33%',
      'Reduced operational costs by 30% and increased workflow efficiency by 45% through AI solutions with API integrations',
      'Deployed AI content generation pipelines, social media automation agents, and email summarisation workflows for clients',
    ],
  },
  {
    role: 'Software Engineering Intern / Team Lead',
    company: 'Hanlon Industries',
    period: 'Dec 2025 - Mar 2026',
    badge: 'Internship',
    color: 'gold',
    bullets: [
      'Led a 5-person cross-functional Agile team to deliver 6 custom Stimulsoft and SQL reporting modules within Tekla PowerFab',
      'Provided real-time operational and executive dashboards across a 100+ employee industrial steel facility',
      'Saved 10+ management hours per week and presented actionable data visualisations directly to the general manager',
    ],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Self-employed, Sydney NSW',
    period: 'Jan 2023 - Present',
    badge: 'Freelance',
    color: 'violet',
    bullets: [
      'Delivered 10+ web applications, e-commerce stores, and custom software systems for civil construction, retail, and professional services clients',
      'Built a PostgreSQL-backed scheduling, invoicing, and tracking dashboard for KAASA GROUP saving 12 staff hours per week and reducing admin overhead by 68%',
      'Stack: React, PostgreSQL, Framer, Shopify, WordPress — full accountability from requirements through to post-launch',
    ],
  },
  {
    role: 'Startup Facilitator and Marketing Coordinator',
    company: 'University of Sydney Knowledge Hub',
    period: 'Feb 2026 - Present',
    badge: 'Contract',
    color: 'green',
    bullets: [
      'Accelerated growth for 10+ research-led startups through industry partnerships, resource coordination, and networking facilitation',
      'Organised workshops and events to foster collaboration within the innovation ecosystem',
      'Drove LinkedIn marketing strategy to build visibility and engagement for the Hub and its startups',
    ],
  },
]

const PROJECTS = [
  {
    title: 'AI Automated Call Centre',
    period: 'Jan 2025 - May 2025',
    stack: ['Java', 'Deepgram', 'OpenAI', 'ElevenLabs'],
    metric: '95% cost reduction',
    metricColor: 'cyan',
    description: 'Autonomous voice pipeline handling 500+ calls per month with zero human intervention. Integrates real-time speech-to-text, LLM-driven dialogue, and text-to-speech to fully automate inbound and outbound calling workflows.',
    category: 'AI',
    featured: true,
  },
  {
    title: 'SeatIn Event Booking Platform',
    period: 'Jul 2025 - Nov 2025',
    stack: ['React', 'Java', 'PostgreSQL', 'Stripe'],
    metric: '84% distinction grade',
    metricColor: 'gold',
    description: 'Full-stack ticketing platform supporting 500+ seat venues with interactive seat selection, Stripe payments, and automated QR code ticket delivery via email.',
    category: 'Full Stack',
  },
  {
    title: 'ML Traffic Prediction Model',
    period: 'Jun 2024 - Aug 2024',
    stack: ['Python', 'scikit-learn', 'PostgreSQL'],
    metric: '71% to 94% accuracy',
    metricColor: 'violet',
    description: 'End-to-end ML pipeline across 50,000 records. Engineered 12 predictive features and benchmarked 4 regression models (Linear, Polynomial, Random Forest, Neural Network) for urban planning applications.',
    category: 'ML',
    featured: true,
  },
  {
    title: 'Smart Email Responder and IT Ticketing',
    period: '2024 - Present',
    stack: ['Python', 'n8n'],
    metric: '60% faster handling',
    metricColor: 'cyan',
    description: 'Python classifiers triaging 100+ emails per day by urgency, auto-drafting replies, and routing IT requests into a tracked n8n pipeline with priority scoring and live dashboard.',
    category: 'AI',
  },
  {
    title: 'Marketing Analytics Dashboard',
    period: '2024 - Present',
    stack: ['PostgreSQL', 'JavaScript', 'Make'],
    metric: '3 days to 15 minutes',
    metricColor: 'gold',
    description: 'PostgreSQL and JavaScript analytics platform consolidating Google Ads, Meta, website, and social data. Paired with a 6-step Make onboarding workflow.',
    category: 'Full Stack',
  },
  {
    title: 'Virtual Mouse (Head and Eye Tracker)',
    period: 'Jan 2024 - Feb 2024',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    metric: 'Sub-50ms latency',
    metricColor: 'violet',
    description: 'Real-time eye and head tracking system for precise, hands-free cursor control. Reduced calibration time by 40% and improved tracking stability.',
    category: 'CV',
  },
  {
    title: 'Debt Collection Pipeline',
    period: '2024 - Present',
    stack: ['Make', 'n8n', 'SMS', 'LinkedIn'],
    metric: '45 to 15 day recovery',
    metricColor: 'green',
    description: 'Multi-channel follow-up system with real-time escalation logic across email, SMS, and LinkedIn, with automated reminders and CRM integration.',
    category: 'AI',
  },
  {
    title: 'Chess Game Quality Engineering',
    period: 'Feb 2025 - May 2025',
    stack: ['Java', 'JUnit', 'CI/CD', 'Git'],
    metric: '60% bug reduction',
    metricColor: 'cyan',
    description: 'Introduced Agile Scrum processes, CI/CD pipelines, and automated JUnit testing to an open-source chess application, improving code maintainability by 40%.',
    category: 'Engineering',
  },
  {
    title: 'Data Science Analysis Project',
    period: 'Feb 2025 - May 2025',
    stack: ['Python', 'PostgreSQL', 'Jupyter'],
    metric: '25% variance identified',
    metricColor: 'gold',
    description: 'End-to-end data pipeline on NSW government datasets, delivering a 40-page report revealing a 25% literacy rate variance between city and coastal regions.',
    category: 'ML',
  },
  {
    title: 'OpenAI Content Automation',
    period: 'Apr 2023 - May 2023',
    stack: ['Java', 'OpenAI API', 'HTML/CSS'],
    metric: '66% faster replies',
    metricColor: 'violet',
    description: 'LLM-powered client email automation system reducing reply time by 66% and improving client satisfaction scores by 28% through standardised, automated communication.',
    category: 'AI',
  },
]

const SKILLS = [
  {
    label: 'Languages',
    icon: Code2,
    color: 'cyan',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML', 'CSS', 'JSON'],
  },
  {
    label: 'Frameworks and Libraries',
    icon: Layers,
    color: 'gold',
    items: ['React', 'Node.js', 'scikit-learn', 'TensorFlow', 'OpenCV', 'MediaPipe', 'Pandas', 'Matplotlib', 'Stimulsoft'],
  },
  {
    label: 'AI and Automation',
    icon: Brain,
    color: 'violet',
    items: ['OpenAI API', 'Claude API', 'n8n', 'Make', 'Vapi', 'Deepgram', 'ElevenLabs', 'Selenium'],
  },
  {
    label: 'Tools and Platforms',
    icon: Terminal,
    color: 'green',
    items: ['PostgreSQL', 'Supabase', 'Git', 'GitHub', 'Jira', 'Confluence', 'Azure', 'Jupyter', 'Tekla PowerFab', 'Google Ads'],
  },
  {
    label: 'Practices',
    icon: Wrench,
    color: 'cyan',
    items: ['Agile Scrum', 'TDD', 'CI/CD', 'REST API Design', 'System Architecture', 'Full SDLC', 'Workflow Automation', 'Stakeholder Management'],
  },
  {
    label: 'Domains',
    icon: Network,
    color: 'gold',
    items: ['Machine Learning', 'Computer Vision', 'LLMs', 'Full Stack Development', 'Database Design', 'Marketing Automation', 'CRM Integration', 'IoT Systems'],
  },
]

const NAV_LINKS = ['Impact', 'Experience', 'Projects', 'Skills', 'Education']
const ROLES = ['Software Engineer', 'AI Automation Engineer', 'Full Stack Developer', 'ML Engineer', 'Team Lead']

// ── STAR FIELD ────────────────────────────────────────────────────────────────

function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = Array.from({ length: 300 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.1,
      alpha: Math.random() * 0.7 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 1.4 + 0.4,
    }))
    const bigStars = Array.from({ length: 18 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.8 + 1.2,
      alpha: Math.random() * 0.5 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.7 + 0.3,
    }))

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      t += 0.007
      for (const s of [...stars, ...bigStars]) {
        const a = s.alpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase))
        ctx.beginPath()
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(185,210,255,${a})`
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="starfield" />
}

// ── TYPEWRITER ────────────────────────────────────────────────────────────────

function TypeWriter({ words }) {
  const [display, setDisplay] = useState('')
  const state = useRef({ wi: 0, ci: 0, del: false })

  useEffect(() => {
    let t
    const tick = () => {
      const s = state.current
      const word = words[s.wi]
      if (!s.del) {
        s.ci++
        setDisplay(word.slice(0, s.ci))
        if (s.ci === word.length) { t = setTimeout(() => { s.del = true; tick() }, 1800); return }
        t = setTimeout(tick, 75)
      } else {
        s.ci--
        setDisplay(word.slice(0, s.ci))
        if (s.ci === 0) { s.del = false; s.wi = (s.wi + 1) % words.length; t = setTimeout(tick, 300); return }
        t = setTimeout(tick, 40)
      }
    }
    t = setTimeout(tick, 600)
    return () => clearTimeout(t)
  }, [words])

  return <span className="typewriter">{display}<span className="cursor">|</span></span>
}

// ── COUNTER ───────────────────────────────────────────────────────────────────

function Counter({ target, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    const dur = 1800
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(ease * target))
      if (p < 1) requestAnimationFrame(tick)
      else setCount(target)
    }
    requestAnimationFrame(tick)
  }, [inView, target])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

// ── NAV ───────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.nav
      className={`nav${scrolled ? ' nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>AM</div>
      <div className="nav__links">
        {NAV_LINKS.map(link => (
          <button key={link} className="nav__link" onClick={() => scrollTo(link)}>{link}</button>
        ))}
      </div>
      <a href="mailto:ahmed.mirza@sydney.edu.au" className="nav__cta">
        <Mail size={13} /> Contact
      </a>
    </motion.nav>
  )
}

// ── HERO ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />
      <div className="hero__glow hero__glow--3" />
      <div className="orbit orbit--1"><div className="orbit__dot orbit__dot--1" /></div>
      <div className="orbit orbit--2"><div className="orbit__dot orbit__dot--2" /></div>
      <div className="orbit orbit--3"><div className="orbit__dot orbit__dot--3" /></div>

      <div className="hero__content">
        <motion.div
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <MapPin size={12} />
          Sydney, NSW &nbsp;·&nbsp; University of Sydney &nbsp;·&nbsp; Australian Citizen
        </motion.div>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          AHMED<br />
          <span className="hero__name--gradient">MIRZA</span>
        </motion.h1>

        <motion.div className="hero__role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.0 }}>
          <TypeWriter words={ROLES} />
        </motion.div>

        <motion.p
          className="hero__summary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          3+ years of commercial experience building AI systems, full-stack platforms,
          and automation pipelines that deliver measurable results for real clients.
        </motion.p>

        <motion.div
          className="hero__contacts"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
        >
          <a href="mailto:ahmed.mirza@sydney.edu.au" className="hero__contact-link">
            <Mail size={14} /> ahmed.mirza@sydney.edu.au
          </a>
          <span className="hero__sep" />
          <a href="https://linkedin.com/in/ahmed-nabil-mirza" className="hero__contact-link" target="_blank" rel="noreferrer">
            <Linkedin size={14} /> linkedin.com/in/ahmed-nabil-mirza
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2 }}
        onClick={() => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={18} />
      </motion.div>
    </section>
  )
}

// ── IMPACT — horizontal stat rail ─────────────────────────────────────────────

function Impact() {
  return (
    <section id="impact" className="section">
      <SectionHeader label="By the Numbers" title="Impact at Scale" />
      <motion.div
        className="impact__rail"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
      >
        {IMPACT.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="impact__stat">
              <div className="impact__stat-num">
                <Counter target={item.value} prefix={item.prefix} suffix={item.suffix} />
              </div>
              <div className="impact__stat-footer">
                <Icon size={12} />
                <span>{item.label}</span>
              </div>
            </div>
          )
        })}
      </motion.div>
    </section>
  )
}

// ── EXPERIENCE ────────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader label="Career" title="Experience" />
      <div className="timeline">
        <div className="timeline__spine" />
        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={exp.company}
            className={`timeline__item timeline__item--${i % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`timeline__card timeline__card--${exp.color}`}>
              <div className="timeline__header">
                <div className="timeline__header-left">
                  <div className="timeline__role">{exp.role}</div>
                  <div className="timeline__company"><Building2 size={12} />{exp.company}</div>
                </div>
                <div className="timeline__header-right">
                  <span className={`timeline__badge timeline__badge--${exp.color}`}>{exp.badge}</span>
                  <span className="timeline__period"><Calendar size={10} />{exp.period}</span>
                </div>
              </div>
              <ul className="timeline__bullets">
                {exp.bullets.map((b, j) => (
                  <li key={j} className={`timeline__bullet timeline__bullet--${exp.color}`}>{b}</li>
                ))}
              </ul>
            </div>
            <div className={`timeline__node timeline__node--${exp.color}`} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ── PROJECTS — bento grid ─────────────────────────────────────────────────────

const CATS = ['All', 'AI', 'Full Stack', 'ML', 'CV', 'Engineering']

function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <section id="projects" className="section">
      <SectionHeader label="Portfolio" title="Projects" />
      <div className="filter-bar">
        {CATS.map(cat => (
          <button
            key={cat}
            className={`filter-btn${active === cat ? ' filter-btn--active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="popLayout">
        <motion.div className="projects__bento" layout>
          {filtered.map((proj, i) => (
            <motion.div
              key={proj.title}
              className={`project-card${proj.featured ? ' project-card--featured' : ''}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              <div className="project-card__top">
                <span className="project-card__index">0{i + 1}</span>
                <span className={`project-card__metric project-card__metric--${proj.metricColor}`}>
                  <Award size={10} /> {proj.metric}
                </span>
              </div>
              <div className="project-card__title">{proj.title}</div>
              <div className="project-card__period"><Calendar size={10} />{proj.period}</div>
              <p className="project-card__desc">{proj.description}</p>
              <div className="project-card__stack">
                {proj.stack.map(s => <span key={s} className="stack-chip">{s}</span>)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

// ── SKILLS — full-width row layout ────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader label="Technical" title="Skills" />
      <div className="skills__table">
        {SKILLS.map((group, i) => {
          const Icon = group.icon
          return (
            <motion.div
              key={group.label}
              className={`skills__row skills__row--${group.color}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <div className="skills__row-label">
                <Icon size={15} />
                <span>{group.label}</span>
              </div>
              <div className="skills__row-pills">
                {group.items.map(skill => (
                  <span key={skill} className={`skill-pill skill-pill--${group.color}`}>{skill}</span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

// ── EDUCATION — asymmetric 2:1 layout ─────────────────────────────────────────

function Education() {
  return (
    <section id="education" className="section section--last">
      <SectionHeader label="Academic Profile" title="Education and Credentials" />
      <div className="edu__layout">

        <motion.div
          className="edu__main"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="edu__main-header">
            <GraduationCap size={20} />
            <span className="edu__grad-pill">Graduating November 2026</span>
          </div>
          <div className="edu__main-degree">
            Bachelor of Software Engineering<br />
            <span className="edu__honours">(Honours)</span>
          </div>
          <div className="edu__main-school">University of Sydney</div>
          <div className="edu__main-meta">
            <span><Calendar size={11} />Jan 2023 - Nov 2026 &nbsp;·&nbsp; Final Year</span>
          </div>
          <div className="edu__citizen">
            <Globe size={13} />
            Australian Citizen
          </div>
        </motion.div>

        <motion.div
          className="edu__cred"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className={`edu__cred-icon edu__cred-icon--gold`}><Award size={18} /></div>
          <div className="edu__cred-overline">Certification</div>
          <div className="edu__cred-title">PMI CAPM</div>
          <div className="edu__cred-org">Project Management Institute</div>
          <span className="edu__status-badge">Examination Pending</span>
        </motion.div>

        <motion.div
          className="edu__cred"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="edu__cred-icon edu__cred-icon--violet">
            <Star size={18} fill="currentColor" />
          </div>
          <div className="edu__cred-overline">Recognition</div>
          <div className="edu__cred-title">Super Star Award 2024</div>
          <div className="edu__cred-org">Student Ambassador &nbsp;·&nbsp; University of Sydney</div>
          <div className="edu__cred-detail">Engaged 1,000+ prospective students</div>
        </motion.div>

      </div>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="footer__rule" />
        <div className="footer__inner">
          <span className="footer__text">Ahmed Mirza &nbsp;·&nbsp; Sydney, NSW &nbsp;·&nbsp; 2026</span>
          <div className="footer__links">
            <a href="mailto:ahmed.mirza@sydney.edu.au" className="footer__link"><Mail size={15} /></a>
            <a href="https://linkedin.com/in/ahmed-nabil-mirza" className="footer__link" target="_blank" rel="noreferrer"><Linkedin size={15} /></a>
          </div>
        </div>
      </motion.footer>
    </section>
  )
}

// ── SECTION HEADER ────────────────────────────────────────────────────────────

function SectionHeader({ label, title }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
    >
      <div className="section-header__label">{label}</div>
      <h2 className="section-header__title">{title}</h2>
      <div className="section-header__rule" />
    </motion.div>
  )
}

// ── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="app">
      <StarField />
      <div className="nebula nebula--1" />
      <div className="nebula nebula--2" />
      <div className="nebula nebula--3" />
      <Nav />
      <Hero />
      <Impact />
      <Experience />
      <Projects />
      <Skills />
      <Education />
    </div>
  )
}
