import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import {
  Code2, GraduationCap, Award, ExternalLink, Github, Linkedin,
  Mail, Phone, MapPin, Download, ChevronRight, Terminal,
  Layers, Wrench, Star, Zap, Eye, Send, User, BookOpen,
  FolderOpen, FileText, MessageCircle, ArrowRight, Check,
  Globe, Database, Cpu, Sun, Moon,
} from 'lucide-react';

// ─────────────────────── Types & Context ───────────────────────
type Page = 'home' | 'about' | 'projects' | 'resume' | 'contact';

const ThemeCtx = createContext<{ dark: boolean }>({ dark: true });
const useDark = () => useContext(ThemeCtx).dark;

// ─────────────────────── Data ────────────────────────
const PAGES: { id: Page; label: string; icon: React.ElementType }[] = [
  { id: 'home',     label: 'Home',      icon: User          },
  { id: 'about',    label: 'About',     icon: BookOpen      },
  { id: 'projects', label: 'Projects',  icon: FolderOpen    },
  { id: 'resume',   label: 'Resume',    icon: FileText      },
  { id: 'contact',  label: 'Contact',   icon: MessageCircle },
];

const SKILLS = [
  { name: 'Python',        level: 80, icon: Terminal, color: '#38bdf8' },
  { name: 'Java',          level: 70, icon: Code2,    color: '#818cf8' },
  { name: 'C Programming', level: 65, icon: Cpu,      color: '#c084fc' },
  { name: 'JavaScript',    level: 75, icon: Globe,    color: '#fbbf24' },
  { name: 'React',         level: 68, icon: Layers,   color: '#34d399' },
  { name: 'Node.js',       level: 62, icon: Database, color: '#fb923c' },
  { name: 'SQL',           level: 60, icon: Database, color: '#a78bfa' },
  { name: 'HTML/CSS',      level: 82, icon: Wrench,   color: '#f472b6' },
];

const SKILL_CATEGORIES = [
  { icon: Terminal, label: 'Languages', items: ['Python', 'Java', 'C Programming', 'SQL']            },
  { icon: Layers,   label: 'Web',       items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js']     },
  { icon: Wrench,   label: 'Tools',     items: ['VS Code', 'GitHub', 'Git']                          },
  { icon: Star,     label: 'Others',    items: ['Photo Editing', 'Video Editing', 'Problem Solving'] },
];

const PROJECTS = [
  {
    title:      'Digital Consent & Data Usage Tracker',
    subtitle:   'Privacy Tech · Fullstack',
    description:'A fullstack platform empowering users to control, revoke, and audit third-party access to their personal data. Built with real-time audit logs, consent dashboards, and fine-grained access control.',
    tags:       ['React', 'Node.js', 'Fullstack', 'Privacy'],
    emoji:      '🔐',
    accent:     '#38bdf8',
    highlights: ['Real-time audit trails', 'Granular consent controls', 'Third-party access management'],
  },
  {
    title:      'Smart Subscription & Dark Pattern Detector',
    subtitle:   'FinTech · Machine Learning',
    description:'Detects recurring subscriptions and hidden charges from bank statements using ML. Identifies dark patterns like renewals and free-trial traps, giving users actionable insights to cut unnecessary spending.',
    tags:       ['React', 'ML', 'FinTech', 'Fullstack'],
    emoji:      '🔍',
    accent:     '#a78bfa',
    highlights: ['Bank statement parsing', 'Dark pattern detection', 'Subscription analytics'],
  },
];

const CERTS = [
  { name: 'Python Essentials',     issuer: 'GeeksforGeeks', color: '#22c55e', bg: 'from-green-500/20 to-emerald-500/10'  },
  { name: 'AI Foundations',        issuer: 'Oracle',        color: '#ef4444', bg: 'from-red-500/20 to-orange-500/10'     },
  { name: 'Java',                  issuer: 'GeeksforGeeks', color: '#3b82f6', bg: 'from-blue-500/20 to-cyan-500/10'      },
  { name: "Introduction to LLM's", issuer: 'NPTEL',         color: '#8b5cf6', bg: 'from-purple-500/20 to-violet-500/10'  },
];

const EDUCATION = [
  {
    period:   '2024 – 2027',
    degree:   'B.Tech — AI & Machine Learning',
    school:   'Vasireddy Venkatadri Institute of Technology',
    location: 'Nambur, Guntur',
    active:   true,
    icon:     '🎓',
  },
  {
    period:   '2021 – 2024',
    degree:   'Diploma in Computer Engineering',
    school:   'Smt B. Seetha Polytechnic, Vishnu',
    location: 'Bhimavaram, Andhra Pradesh',
    active:   false,
    icon:     '📚',
  },
  {
    period:   '2021',
    degree:   'SSC',
    school:   'Bhashyam E.M High School',
    location: 'Kaikalur, AP',
    active:   false,
    icon:     '🏫',
  },
];

// ─────────────────────── Theme-aware helpers ─────────────────────

function tx(dark: boolean, darkCls: string, lightCls: string) {
  return dark ? darkCls : lightCls;
}

// ─────────────────────── Shared components ─────────────────────

function OrbBg({ orbs }: { orbs: { cls: string; style: React.CSSProperties }[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => <div key={i} className={`orb ${o.cls}`} style={o.style} />)}
    </div>
  );
}

function Tag({ label, color = '#38bdf8' }: { label: string; color?: string }) {
  return (
    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium border"
      style={{ color, borderColor: `${color}40`, background: `${color}12` }}>
      {label}
    </span>
  );
}

function SectionBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-cyan-500 text-xs font-mono tracking-widest mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
      {label}
    </div>
  );
}

// ─────────────────────── Theme Toggle ─────────────────────

function ThemeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="relative flex items-center gap-2 group"
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Icon */}
      <span className={`transition-all duration-300 ${dark ? 'text-neutral-500 group-hover:text-yellow-400' : 'text-sky-500 group-hover:text-sky-400'}`}>
        {dark ? <Sun size={16} /> : <Moon size={16} />}
      </span>
      {/* Toggle pill */}
      <div className="theme-toggle">
        <div className="theme-toggle-knob">
          {dark
            ? <Moon size={9}  className="text-neutral-300" />
            : <Sun  size={9}  className="text-white" />
          }
        </div>
      </div>
    </button>
  );
}

// ─────────────────────── PAGE: Home ─────────────────────

function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  const dark = useDark();
  const roles = ['Software Developer', 'AI Enthusiast', 'Full-Stack Builder', 'Problem Solver'];
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[roleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 70);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        return () => clearTimeout(t);
      } else {
        setRoleIdx(i => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  });

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <OrbBg orbs={[
        { cls: 'orb-cyan',   style: { width: 700, height: 700, top: '-10%', left: '-5%' } },
        { cls: 'orb-violet', style: { width: 500, height: 500, bottom: '5%', right: '-5%' } },
        { cls: 'orb-pink',   style: { width: 400, height: 400, bottom: '20%', left: '30%' } },
      ]} />

      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle, var(--dot-grid) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Profile photo */}
        <div className="relative inline-block mb-10 animate-scale-in">
          <div className="absolute inset-0 m-auto w-52 h-52 rounded-full border border-dashed border-cyan-500/30 animate-spin-slow" />
          <div className="absolute inset-0 m-auto w-44 h-44 rounded-full animate-pulse-glow" />
          <div className="relative w-40 h-40 rounded-full mx-auto overflow-hidden shadow-2xl shadow-cyan-500/25"
            style={{ border: '2px solid rgba(56,189,248,0.5)' }}>
            <img
              src="/WhatsApp_Image_2026-06-05_at_10.40.47_AM.jpeg"
              alt="Lokesh Vanjarapu"
              className="w-full h-full object-cover object-top scale-110"
            />
            <div className="absolute inset-0"
              style={{ background: dark
                ? 'linear-gradient(to bottom, rgba(5,8,16,0.08) 0%, rgba(5,8,16,0.0) 40%, rgba(5,8,16,0.55) 100%)'
                : 'linear-gradient(to bottom, rgba(240,244,248,0.05) 0%, transparent 40%, rgba(240,244,248,0.35) 100%)',
              }}
            />
            <div className="absolute inset-0 mix-blend-color"
              style={{ background: 'radial-gradient(circle at 50% 30%, rgba(56,189,248,0.12), transparent 80%)' }}
            />
          </div>
          <div className="absolute inset-0 m-auto w-44 h-44 flex items-center justify-center pointer-events-none">
            <div style={{ animation: 'orbit 6s linear infinite' }}
              className="w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 flex-shrink-0" />
          </div>
        </div>

        <h1 className={`font-display font-extrabold text-5xl md:text-7xl leading-none mb-4 opacity-0 animate-fade-up ${tx(dark,'text-white','text-slate-900')}`}
          style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
          Lokesh <span className="gradient-text">Vanjarapu</span>
        </h1>

        <div className="h-10 flex items-center justify-center mb-6 opacity-0 animate-fade-up delay-200"
          style={{ animationFillMode: 'forwards' }}>
          <span className="font-mono text-xl md:text-2xl text-cyan-500 tracking-wide">
            {displayed}<span className="animate-blink text-cyan-400">|</span>
          </span>
        </div>

        <p className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10 opacity-0 animate-fade-up delay-300 ${tx(dark,'text-neutral-400','text-slate-600')}`}
          style={{ animationFillMode: 'forwards' }}>
          Building elegant digital solutions at the intersection of AI and software engineering.
          Based in <span className={tx(dark,'text-white','text-slate-900')}>Kaikalur, India</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 opacity-0 animate-fade-up delay-400"
          style={{ animationFillMode: 'forwards' }}>
          <button onClick={() => navigate('projects')}
            className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-200">
            View My Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => navigate('contact')}
            className={`flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold text-sm hover:border-cyan-500/30 transition-all duration-200 ${tx(dark,'text-white hover:bg-white/5','text-slate-800 hover:bg-slate-100')}`}>
            <Send size={15} /> Let's Talk
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto opacity-0 animate-fade-up delay-500"
          style={{ animationFillMode: 'forwards' }}>
          {[{ val: '2+', label: 'Projects' }, { val: '4+', label: 'Certificates' }, { val: '5+', label: 'Tech Skills' }].map(s => (
            <div key={s.label} className="glass rounded-2xl py-4 px-3 text-center">
              <div className="font-display font-bold text-2xl gradient-text">{s.val}</div>
              <div className={`text-xs mt-0.5 ${tx(dark,'text-neutral-500','text-slate-500')}`}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center opacity-0 animate-fade-up delay-600" style={{ animationFillMode: 'forwards' }}>
          <button onClick={() => navigate('about')}
            className={`flex flex-col items-center gap-1.5 transition-colors ${tx(dark,'text-neutral-600 hover:text-neutral-400','text-slate-400 hover:text-slate-600')}`}>
            <span className="text-xs font-mono tracking-widest">EXPLORE</span>
            <ChevronRight size={16} className="rotate-90 animate-float" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────── PAGE: About ─────────────────────

function SkillBar({ skill, level, color }: { skill: string; level: number; color: string }) {
  const dark = useDark();
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-sm mb-1.5">
        <span className={`font-medium ${tx(dark,'text-neutral-300','text-slate-700')}`}>{skill}</span>
        <span className={`font-mono text-xs ${tx(dark,'text-neutral-500','text-slate-400')}`}>{level}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden skill-track ${tx(dark,'bg-white/5','bg-black/8')}`}>
        <div className="h-full rounded-full transition-all duration-[1200ms] ease-out"
          style={{ width: vis ? `${level}%` : '0%', background: `linear-gradient(90deg, ${color}, ${color}aa)` }} />
      </div>
    </div>
  );
}

function AboutPage() {
  const dark = useDark();
  return (
    <div className="relative min-h-screen py-20 px-6 overflow-hidden">
      <OrbBg orbs={[
        { cls: 'orb-cyan',   style: { width: 500, height: 500, top: '0%',   right: '-10%' } },
        { cls: 'orb-violet', style: { width: 400, height: 400, bottom: '5%', left: '-5%'  } },
      ]} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <SectionBadge label="ABOUT ME" />
          <h2 className={`font-display font-extrabold text-4xl md:text-6xl ${tx(dark,'text-white','text-slate-900')}`}>
            The Person <span className="gradient-text">Behind the Code</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 mb-20">
          <div className="lg:col-span-2 animate-slide-left" style={{ animationFillMode: 'forwards' }}>
            <div className="glass rounded-3xl p-1 mb-8 overflow-hidden">
              <div className={`rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden ${tx(dark,'bg-gradient-to-br from-cyan-500/20 via-violet-500/15 to-pink-500/10','bg-gradient-to-br from-sky-100 via-violet-50 to-pink-50')}`}>
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(56,189,248,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.3) 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                />
                <div className="relative z-10 text-center">
                  <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-cyan-500/40 mx-auto mb-4 shadow-2xl shadow-cyan-500/20 relative">
                    <img src="/WhatsApp_Image_2026-06-05_at_10.40.47_AM.jpeg"
                      alt="Lokesh Vanjarapu"
                      className="w-full h-full object-cover object-top scale-110" />
                    <div className="absolute inset-0 rounded-full"
                      style={{ background: dark
                        ? 'linear-gradient(to bottom, transparent 50%, rgba(5,8,16,0.5) 100%)'
                        : 'linear-gradient(to bottom, transparent 50%, rgba(240,244,248,0.3) 100%)',
                      }} />
                  </div>
                  <div className={`font-display font-bold text-xl ${tx(dark,'text-white','text-slate-900')}`}>Lokesh Vanjarapu</div>
                  <div className="text-cyan-500 font-mono text-sm mt-1">Software Developer</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { icon: Mail,   val: 'lokeshvanjarapu6@gmail.com', href: 'mailto:lokeshvanjarapu6@gmail.com' },
                { icon: Phone,  val: '+91 9440946294',             href: 'tel:9440946294' },
                { icon: MapPin, val: 'Kaikalur, India - 521345',   href: null },
              ].map(({ icon: Icon, val, href }) => (
                <div key={val} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                  <Icon size={15} className="text-cyan-400 flex-shrink-0" />
                  {href
                    ? <a href={href} className={`text-sm hover:text-cyan-400 transition-colors truncate ${tx(dark,'text-neutral-300','text-slate-700')}`}>{val}</a>
                    : <span className={`text-sm ${tx(dark,'text-neutral-400','text-slate-600')}`}>{val}</span>
                  }
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 animate-slide-right" style={{ animationFillMode: 'forwards' }}>
            <h3 className={`font-display font-bold text-2xl mb-5 ${tx(dark,'text-white','text-slate-900')}`}>Hello, I'm Lokesh 👋</h3>
            <p className={`leading-relaxed mb-4 ${tx(dark,'text-neutral-400','text-slate-600')}`}>
              I'm an aspiring software engineer currently pursuing a B.Tech in{' '}
              <span className="text-cyan-500 font-medium">Artificial Intelligence & Machine Learning</span>{' '}
              at VVIT, Guntur. With a Diploma in Computer Engineering already under my belt, I bring a strong
              foundation in both theory and hands-on development.
            </p>
            <p className={`leading-relaxed mb-6 ${tx(dark,'text-neutral-400','text-slate-600')}`}>
              I'm passionate about building software that actually solves real problems — from privacy-first
              data platforms to smart financial tools. I enjoy working across the full stack and exploring
              how AI can supercharge everyday applications.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {['AI/ML', 'Full-Stack Dev', 'Problem Solving', 'Open Source', 'Photo Editing', 'Video Editing'].map(t => (
                <span key={t} className={`px-3 py-1.5 glass rounded-xl text-xs font-medium ${tx(dark,'text-neutral-300','text-slate-700')}`}>{t}</span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="glass rounded-2xl p-4">
                <div className={`text-xs font-mono mb-2 ${tx(dark,'text-neutral-500','text-slate-500')}`}>LANGUAGES SPOKEN</div>
                <div className="flex gap-3">
                  {['Telugu', 'English'].map(l => (
                    <span key={l} className={`flex items-center gap-1.5 text-sm ${tx(dark,'text-neutral-300','text-slate-700')}`}>
                      <Globe size={13} className="text-cyan-400" /> {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="glass rounded-2xl p-4">
                <div className={`text-xs font-mono mb-2 ${tx(dark,'text-neutral-500','text-slate-500')}`}>FIND ME ON</div>
                <div className="flex gap-3">
                  {[
                    { icon: Github,   href: 'https://github.com/lokesh-v-22' },
                    { icon: Linkedin, href: 'https://linkedin.com/in/lokesh-vanjarapu' },
                    { icon: Code2,    href: 'https://codechef.com/users/24bq5a4219' },
                  ].map(({ icon: Icon, href }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                      className={`w-8 h-8 rounded-lg glass flex items-center justify-center hover:text-cyan-400 transition-colors ${tx(dark,'text-neutral-400','text-slate-500')}`}>
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mb-16 animate-fade-up delay-200" style={{ animationFillMode: 'forwards' }}>
          <h3 className={`font-display font-bold text-2xl mb-8 flex items-center gap-3 ${tx(dark,'text-white','text-slate-900')}`}>
            <GraduationCap className="text-cyan-400" size={24} /> Education
          </h3>
          <div className="space-y-4">
            {EDUCATION.map((e, i) => (
              <div key={i} className={`glass-dark rounded-2xl p-6 card-hover border ${e.active ? 'border-cyan-500/30' : tx(dark,'border-white/5','border-slate-200')}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{e.icon}</span>
                    <div>
                      <div className={`font-semibold ${tx(dark,'text-white','text-slate-900')}`}>{e.degree}</div>
                      <div className="text-cyan-500 text-sm font-medium mt-0.5">{e.school}</div>
                      <div className={`text-xs mt-1 flex items-center gap-1 ${tx(dark,'text-neutral-500','text-slate-500')}`}><MapPin size={11} />{e.location}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`font-mono text-xs glass px-3 py-1.5 rounded-lg ${tx(dark,'text-neutral-400','text-slate-600')}`}>{e.period}</span>
                    {e.active && <span className="text-xs bg-cyan-500/10 text-cyan-500 px-3 py-1 rounded-full border border-cyan-500/20">Current</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="animate-fade-up delay-300" style={{ animationFillMode: 'forwards' }}>
          <h3 className={`font-display font-bold text-2xl mb-8 flex items-center gap-3 ${tx(dark,'text-white','text-slate-900')}`}>
            <Zap className="text-cyan-400" size={24} /> Skills & Proficiency
          </h3>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div>{SKILLS.slice(0,4).map(s => <SkillBar key={s.name} skill={s.name} level={s.level} color={s.color} />)}</div>
            <div>{SKILLS.slice(4).map(s =>   <SkillBar key={s.name} skill={s.name} level={s.level} color={s.color} />)}</div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILL_CATEGORIES.map(cat => {
              const Icon = cat.icon;
              return (
                <div key={cat.label} className={`glass-dark rounded-2xl p-5 border card-hover ${tx(dark,'border-white/5','border-slate-200')}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                      <Icon size={15} className="text-cyan-500" />
                    </div>
                    <span className={`font-semibold text-sm ${tx(dark,'text-white','text-slate-900')}`}>{cat.label}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {cat.items.map(item => (
                      <li key={item} className={`flex items-center gap-2 text-xs ${tx(dark,'text-neutral-400','text-slate-600')}`}>
                        <div className="w-1 h-1 rounded-full bg-cyan-400/60" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16 animate-fade-up delay-400" style={{ animationFillMode: 'forwards' }}>
          <h3 className={`font-display font-bold text-2xl mb-8 flex items-center gap-3 ${tx(dark,'text-white','text-slate-900')}`}>
            <Award className="text-cyan-400" size={24} /> Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTS.map(cert => (
              <div key={cert.name} className={`glass-dark rounded-2xl p-5 border card-hover bg-gradient-to-br ${cert.bg} ${tx(dark,'border-white/5','border-slate-200')}`}>
                <Award size={22} style={{ color: cert.color }} className="mb-3" />
                <div className={`font-semibold text-sm mb-1 leading-snug ${tx(dark,'text-white','text-slate-900')}`}>{cert.name}</div>
                <div className={`text-xs ${tx(dark,'text-neutral-500','text-slate-500')}`}>{cert.issuer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────── PAGE: Projects ─────────────────────

function ProjectsPage() {
  const dark = useDark();
  return (
    <div className="relative min-h-screen py-20 px-6 overflow-hidden">
      <OrbBg orbs={[
        { cls: 'orb-violet', style: { width: 600, height: 600, top: '-5%',   left: '-10%'  } },
        { cls: 'orb-pink',   style: { width: 400, height: 400, bottom: '10%', right: '-5%' } },
      ]} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <SectionBadge label="PROJECTS" />
          <h2 className={`font-display font-extrabold text-4xl md:text-6xl ${tx(dark,'text-white','text-slate-900')}`}>
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto ${tx(dark,'text-neutral-500','text-slate-500')}`}>
            Fullstack applications solving real-world problems — from data privacy to financial transparency.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((proj, i) => (
            <div key={proj.title}
              className={`glass-dark rounded-3xl overflow-hidden border card-hover ${tx(dark,'border-white/5','border-slate-200')} ${i % 2 === 0 ? 'animate-slide-left' : 'animate-slide-right'}`}
              style={{ animationFillMode: 'forwards', animationDelay: `${i * 0.15}s` }}>
              <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${proj.accent}, transparent)` }} />
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-4xl shadow-lg"
                    style={{ background: `${proj.accent}18`, border: `1px solid ${proj.accent}30` }}>
                    {proj.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="font-mono text-xs mb-1" style={{ color: proj.accent }}>{proj.subtitle}</div>
                    <h3 className={`font-display font-bold text-xl md:text-2xl leading-snug mb-3 ${tx(dark,'text-white','text-slate-900')}`}>{proj.title}</h3>
                    <p className={`leading-relaxed mb-5 ${tx(dark,'text-neutral-400','text-slate-600')}`}>{proj.description}</p>
                    <div className="mb-5 space-y-2">
                      {proj.highlights.map(h => (
                        <div key={h} className={`flex items-center gap-2 text-sm ${tx(dark,'text-neutral-300','text-slate-700')}`}>
                          <Check size={14} style={{ color: proj.accent }} className="flex-shrink-0" /> {h}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {proj.tags.map(tag => <Tag key={tag} label={tag} color={proj.accent} />)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-10 glass rounded-3xl border border-dashed p-10 text-center animate-fade-up delay-400 ${tx(dark,'border-white/10','border-slate-300')}`}
          style={{ animationFillMode: 'forwards' }}>
          <div className="text-4xl mb-4">🚀</div>
          <div className={`font-display font-bold text-xl mb-2 ${tx(dark,'text-white','text-slate-900')}`}>More Projects Coming Soon</div>
          <p className={`text-sm max-w-sm mx-auto ${tx(dark,'text-neutral-500','text-slate-500')}`}>
            Actively working on new ideas at the intersection of AI and web development. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────── PAGE: Resume ─────────────────────

function ResumePage() {
  const dark = useDark();
  const [viewing, setViewing] = useState(false);

  return (
    <div className="relative min-h-screen py-20 px-6 overflow-hidden flex items-center">
      <OrbBg orbs={[
        { cls: 'orb-cyan',   style: { width: 500, height: 500, top: '10%',   right: '-5%' } },
        { cls: 'orb-violet', style: { width: 400, height: 400, bottom: '5%', left: '-5%'  } },
      ]} />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="text-center mb-14 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <SectionBadge label="RESUME" />
          <h2 className={`font-display font-extrabold text-4xl md:text-6xl mb-4 ${tx(dark,'text-white','text-slate-900')}`}>
            My <span className="gradient-text">Credentials</span>
          </h2>
          <p className={`max-w-xl mx-auto ${tx(dark,'text-neutral-500','text-slate-500')}`}>
            A snapshot of my education, skills, and experience. Download or view it directly below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <button onClick={() => setViewing(true)}
            className={`group glass-dark rounded-3xl p-8 border card-hover text-left transition-all duration-300 hover:border-cyan-500/30 animate-slide-left ${tx(dark,'border-white/5','border-slate-200')}`}
            style={{ animationFillMode: 'forwards' }}>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Eye size={24} className="text-cyan-500" />
            </div>
            <div className={`font-display font-bold text-xl mb-2 ${tx(dark,'text-white','text-slate-900')}`}>View Resume</div>
            <p className={`text-sm leading-relaxed mb-5 ${tx(dark,'text-neutral-500','text-slate-500')}`}>
              Preview my resume inline without downloading. See my full work history, education, and skills at a glance.
            </p>
            <div className="flex items-center gap-2 text-cyan-500 text-sm font-medium group-hover:gap-3 transition-all">
              Open Preview <ArrowRight size={15} />
            </div>
          </button>

          <a href="/Lokesh_Resume.pdf" download
            className={`group glass-dark rounded-3xl p-8 border card-hover text-left transition-all duration-300 hover:border-violet-500/30 animate-slide-right ${tx(dark,'border-white/5','border-slate-200')}`}
            style={{ animationFillMode: 'forwards' }}>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/10 border border-violet-500/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Download size={24} className="text-violet-400" />
            </div>
            <div className={`font-display font-bold text-xl mb-2 ${tx(dark,'text-white','text-slate-900')}`}>Download PDF</div>
            <p className={`text-sm leading-relaxed mb-5 ${tx(dark,'text-neutral-500','text-slate-500')}`}>
              Save a copy of my resume to your device. Perfect for sharing or offline reference.
            </p>
            <div className="flex items-center gap-2 text-violet-400 text-sm font-medium group-hover:gap-3 transition-all">
              Download Now <Download size={15} />
            </div>
          </a>
        </div>

        <div className={`glass-dark rounded-3xl p-8 border animate-fade-up delay-300 ${tx(dark,'border-white/5','border-slate-200')}`}
          style={{ animationFillMode: 'forwards' }}>
          <h3 className={`font-display font-bold text-lg mb-6 ${tx(dark,'text-white','text-slate-900')}`}>Resume Highlights</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: GraduationCap, label: 'Education',      val: 'B.Tech AI/ML — VVIT',        color: '#38bdf8' },
              { icon: Code2,         label: 'Core Skills',    val: 'Python, Java, C, JS, React', color: '#818cf8' },
              { icon: FolderOpen,    label: 'Projects',       val: '2 Fullstack Applications',   color: '#34d399' },
              { icon: Award,         label: 'Certifications', val: '4 Verified Certificates',    color: '#fbbf24' },
              { icon: Globe,         label: 'Languages',      val: 'Telugu & English',           color: '#f472b6' },
              { icon: MapPin,        label: 'Location',       val: 'Kaikalur, India',            color: '#fb923c' },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18` }}>
                    <Icon size={16} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className={`text-xs font-mono mb-0.5 ${tx(dark,'text-neutral-500','text-slate-500')}`}>{item.label}</div>
                    <div className={`text-sm font-medium ${tx(dark,'text-neutral-200','text-slate-800')}`}>{item.val}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {viewing && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setViewing(false)}>
            <div className={`relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border ${tx(dark,'bg-neutral-900 border-white/10','bg-white border-slate-200')}`}
              onClick={e => e.stopPropagation()}>
              <div className={`flex items-center justify-between px-6 py-4 border-b ${tx(dark,'border-white/10','border-slate-200')}`}>
                <span className={`font-display font-bold ${tx(dark,'text-white','text-slate-900')}`}>Lokesh_Resume.pdf</span>
                <div className="flex items-center gap-3">
                  <a href="/Lokesh_Resume.pdf" download className="flex items-center gap-1.5 text-sm text-cyan-500 hover:text-cyan-400 transition-colors">
                    <Download size={14} /> Download
                  </a>
                  <button onClick={() => setViewing(false)} className={`transition-colors text-xl font-light leading-none ${tx(dark,'text-neutral-400 hover:text-white','text-slate-400 hover:text-slate-900')}`}>&times;</button>
                </div>
              </div>
              <iframe src="/Lokesh_Resume.pdf" className="w-full" style={{ height: '80vh' }} title="Lokesh Resume" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────── PAGE: Contact ─────────────────────

function ContactPage() {
  const dark = useDark();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:lokeshvanjarapu6@gmail.com?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputCls = `w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 transition-all ${
    tx(dark,
      'bg-white/5 border-white/10 text-white placeholder-neutral-600 focus:bg-cyan-500/5',
      'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-sky-50'
    )
  }`;

  return (
    <div className="relative min-h-screen py-20 px-6 overflow-hidden">
      <OrbBg orbs={[
        { cls: 'orb-pink', style: { width: 500, height: 500, top: '-5%',    right: '-10%' } },
        { cls: 'orb-cyan', style: { width: 400, height: 400, bottom: '10%', left: '-5%'   } },
      ]} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <SectionBadge label="CONTACT" />
          <h2 className={`font-display font-extrabold text-4xl md:text-6xl mb-4 ${tx(dark,'text-white','text-slate-900')}`}>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className={`max-w-lg mx-auto ${tx(dark,'text-neutral-500','text-slate-500')}`}>
            Have an opportunity, project idea, or just want to say hi? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4 animate-slide-left" style={{ animationFillMode: 'forwards' }}>
            {[
              { icon: Mail,   label: 'Email',    val: 'lokeshvanjarapu6@gmail.com', href: 'mailto:lokeshvanjarapu6@gmail.com', color: '#38bdf8' },
              { icon: Phone,  label: 'Phone',    val: '+91 9440946294',             href: 'tel:9440946294',                    color: '#34d399' },
              { icon: MapPin, label: 'Location', val: 'Kaikalur, India - 521345',   href: null,                                color: '#f472b6' },
            ].map(({ icon: Icon, label, val, href, color }) => (
              <div key={label} className={`glass-dark rounded-2xl p-5 border card-hover flex items-start gap-4 ${tx(dark,'border-white/5','border-slate-200')}`}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <div className={`text-xs font-mono mb-1 ${tx(dark,'text-neutral-500','text-slate-500')}`}>{label.toUpperCase()}</div>
                  {href
                    ? <a href={href} className={`text-sm font-medium hover:text-cyan-500 transition-colors ${tx(dark,'text-neutral-200','text-slate-800')}`}>{val}</a>
                    : <span className={`text-sm font-medium ${tx(dark,'text-neutral-200','text-slate-800')}`}>{val}</span>
                  }
                </div>
              </div>
            ))}

            <div className={`glass-dark rounded-2xl p-5 border ${tx(dark,'border-white/5','border-slate-200')}`}>
              <div className={`text-xs font-mono mb-4 ${tx(dark,'text-neutral-500','text-slate-500')}`}>SOCIAL PROFILES</div>
              <div className="space-y-3">
                {[
                  { icon: Github,   label: 'lokesh-v-22',     href: 'https://github.com/lokesh-v-22',           color: tx(dark,'#e2e8f0','#1e293b') },
                  { icon: Linkedin, label: 'lokesh-vanjarapu', href: 'https://linkedin.com/in/lokesh-vanjarapu', color: '#0ea5e9' },
                  { icon: Code2,    label: '24bq5a4219',       href: 'https://codechef.com/users/24bq5a4219',   color: '#f59e0b' },
                ].map(({ icon: Icon, label, href, color }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={`flex items-center gap-3 text-sm hover:text-white transition-colors group ${tx(dark,'text-neutral-400','text-slate-500')}`}>
                    <Icon size={15} style={{ color }} />
                    <span>{label}</span>
                    <ExternalLink size={11} className="opacity-0 group-hover:opacity-50 transition-opacity ml-auto" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 animate-slide-right" style={{ animationFillMode: 'forwards' }}>
            <form onSubmit={handleSubmit} className={`glass-dark rounded-3xl p-8 border space-y-5 ${tx(dark,'border-white/5','border-slate-200')}`}>
              <h3 className={`font-display font-bold text-xl mb-2 ${tx(dark,'text-white','text-slate-900')}`}>Send a Message</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`text-xs font-mono mb-2 block ${tx(dark,'text-neutral-500','text-slate-500')}`}>YOUR NAME</label>
                  <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="John Doe" className={inputCls} />
                </div>
                <div>
                  <label className={`text-xs font-mono mb-2 block ${tx(dark,'text-neutral-500','text-slate-500')}`}>YOUR EMAIL</label>
                  <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="john@example.com" className={inputCls} />
                </div>
              </div>
              <div>
                <label className={`text-xs font-mono mb-2 block ${tx(dark,'text-neutral-500','text-slate-500')}`}>MESSAGE</label>
                <textarea required rows={6} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Hi Lokesh, I'd like to talk about..." className={`${inputCls} resize-none`} />
              </div>
              <button type="submit"
                className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  sent
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-[1.02]'
                }`}>
                {sent ? <><Check size={15} /> Message Sent!</> : <><Send size={15} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────── Navigation ─────────────────────

function Navbar({ current, navigate, dark, toggleTheme }: {
  current: Page;
  navigate: (p: Page) => void;
  dark: boolean;
  toggleTheme: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? `glass-dark border-b ${tx(dark,'border-white/5','border-slate-200/80')}` : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => navigate('home')}
            className="font-mono font-semibold text-sm text-cyan-500 tracking-tight hover:text-cyan-400 transition-colors">
            lokesh<span className={tx(dark,'text-white/60','text-slate-400')}>.dev</span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {PAGES.map(p => {
              const Icon = p.icon;
              const active = current === p.id;
              return (
                <li key={p.id}>
                  <button onClick={() => navigate(p.id)}
                    className={`nav-dot flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      active
                        ? tx(dark, 'text-white bg-white/8', 'text-slate-900 bg-slate-100')
                        : tx(dark, 'text-neutral-500 hover:text-neutral-300 hover:bg-white/4', 'text-slate-500 hover:text-slate-700 hover:bg-slate-100')
                    } ${active ? 'active' : ''}`}>
                    <Icon size={13} className={active ? 'text-cyan-500' : ''} />
                    {p.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right side: theme toggle + resume */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <a href="/Lokesh_Resume.pdf" download
              className={`flex items-center gap-2 px-4 py-1.5 rounded-xl border text-sm hover:text-cyan-500 hover:border-cyan-500/30 transition-all duration-200 ${tx(dark,'border-white/10 text-neutral-400','border-slate-300 text-slate-500')}`}>
              <Download size={13} /> Resume
            </a>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <button onClick={() => setMobileOpen(v => !v)} className={`transition-colors ${tx(dark,'text-neutral-400 hover:text-white','text-slate-500 hover:text-slate-900')}`}>
              {mobileOpen
                ? <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
                : <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className={`fixed inset-0 z-30 backdrop-blur-sm md:hidden ${tx(dark,'bg-black/60','bg-slate-900/30')}`}
          onClick={() => setMobileOpen(false)}>
          <div className={`absolute top-16 left-0 right-0 border-b px-6 pb-6 pt-4 glass-dark ${tx(dark,'border-white/10','border-slate-200')}`}
            onClick={e => e.stopPropagation()}>
            {PAGES.map(p => {
              const Icon = p.icon;
              const active = current === p.id;
              return (
                <button key={p.id}
                  onClick={() => { navigate(p.id); setMobileOpen(false); }}
                  className={`flex items-center gap-3 w-full py-3 text-sm font-medium transition-colors ${
                    active ? 'text-cyan-500' : tx(dark,'text-neutral-400 hover:text-white','text-slate-500 hover:text-slate-900')
                  }`}>
                  <Icon size={16} /> {p.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

// ─────────────────────── App shell ─────────────────────

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [transitioning, setTransitioning] = useState(false);
  const [dark, setDark] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Apply / remove .light class on body
  useEffect(() => {
    document.body.classList.toggle('light', !dark);
  }, [dark]);

  const navigate = useCallback((next: Page) => {
    if (next === page) return;
    setTransitioning(true);
    setTimeout(() => {
      setPage(next);
      setTransitioning(false);
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, 250);
  }, [page]);

  useEffect(() => {
    const move = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <ThemeCtx.Provider value={{ dark }}>
      <div ref={scrollRef} className="relative overflow-x-hidden">
        <div className="cursor-glow hidden md:block" style={{ left: cursorPos.x, top: cursorPos.y }} />

        <Navbar current={page} navigate={navigate} dark={dark} toggleTheme={() => setDark(d => !d)} />

        <main className={`pt-16 transition-opacity duration-250 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
          {page === 'home'     && <HomePage     navigate={navigate} />}
          {page === 'about'    && <AboutPage    />}
          {page === 'projects' && <ProjectsPage />}
          {page === 'resume'   && <ResumePage   />}
          {page === 'contact'  && <ContactPage  />}
        </main>

        {/* Bottom page indicator */}
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-2 glass rounded-full px-4 py-2.5 border ${tx(dark,'border-white/5','border-slate-200')}`}>
          {PAGES.map(p => (
            <button key={p.id} onClick={() => navigate(p.id)} title={p.label}
              className={`rounded-full transition-all duration-300 ${
                page === p.id ? 'w-6 h-2 bg-cyan-400' : `w-2 h-2 ${tx(dark,'bg-white/20 hover:bg-white/40','bg-slate-300 hover:bg-slate-500')}`
              }`}
            />
          ))}
        </div>
      </div>
    </ThemeCtx.Provider>
  );
}
