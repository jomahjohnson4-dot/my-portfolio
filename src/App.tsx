import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Send,
  Server,
  Shield,
  Terminal,
  Cpu,
  Palette,
  Network,
  Workflow,
  Copy,
  Check,
  Menu,
  X,
  ExternalLink,
  BadgeCheck,
  Sun,
  Moon,
} from 'lucide-react';
import logoImg from './assets/logo.png';
import brandLogoImg from './assets/brand-logo-pixel.jpeg';

// --- TYPES ---
type ProjectStatus = 'LIVE' | 'SHIPPED' | 'IN PROGRESS';

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  hook: string;
  summary: string;
  tags: string[];
  links: ProjectLink[];
  note?: string;
  featured?: boolean;
}

interface SkillItem {
  prefix: string;
  name: string;
  percentage: number;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: SkillItem[];
}

interface ArchStep {
  title: string;
  badge: string;
  description: string;
  techStack: string[];
  icon: React.ComponentType<{ className?: string }>;
}

// --- DATA ---
const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    icon: Monitor,
    skills: [
      { prefix: 'CORE', name: 'HTML5 / CSS3 / JavaScript', percentage: 95 },
      { prefix: 'STYLE', name: 'Tailwind CSS / UI Design', percentage: 90 },
      { prefix: 'FRAMEWORK', name: 'React / Vite', percentage: 88 },
      { prefix: 'TYPES', name: 'TypeScript', percentage: 80 },
    ],
  },
  {
    title: 'Backend & Engineering',
    icon: Server,
    skills: [
      { prefix: 'SERVER', name: 'Node.js / Express', percentage: 85 },
      { prefix: 'LOGIC', name: 'REST APIs & Routing', percentage: 88 },
      { prefix: 'DATA', name: 'Relational Databases & SQL', percentage: 80 },
      { prefix: 'LANG', name: 'C++ Foundations', percentage: 75 },
    ],
  },
  {
    title: 'Systems & Infrastructure',
    icon: Terminal,
    skills: [
      { prefix: 'OS', name: 'Linux / Ubuntu CLI', percentage: 88 },
      { prefix: 'VCS', name: 'Git Architecture & GitHub', percentage: 90 },
      { prefix: 'NET', name: 'Networking & Packet Tracer', percentage: 82 },
      { prefix: 'OPS', name: 'System Diagnostics & Drivers', percentage: 85 },
    ],
  },
];

const ARCHITECTURE_STEPS: ArchStep[] = [
  {
    title: 'REST API & Routing Layer',
    badge: 'API Gateway',
    description:
      'Structured Express/Node.js controllers handling request validation, routing, and clean HTTP status responses.',
    techStack: ['Node.js', 'Express', 'TypeScript'],
    icon: Network,
  },
  {
    title: 'Authentication & Security',
    badge: 'Middleware',
    description:
      'Stateless session validation using JSON Web Tokens (JWT), password hashing with bcrypt, and rate limiting.',
    techStack: ['JWT', 'bcrypt', 'Rate Limiter'],
    icon: Shield,
  },
  {
    title: 'Database & Data Persistence',
    badge: 'Persistence',
    description:
      'Relational data modeling, parameterized query execution to prevent SQL injection, and indexed lookups.',
    techStack: ['PostgreSQL', 'SQL', 'Prisma ORM'],
    icon: Database,
  },
  {
    title: 'Performance & Caching',
    badge: 'Optimization',
    description:
      'In-memory caching strategies that reduce database overhead and accelerate server response times.',
    techStack: ['Redis', 'In-Memory Cache'],
    icon: Cpu,
  },
];

const CODE_SNIPPET = `// Express.js REST Controller - Cache-first data fetching
import { Request, Response } from 'express';
import { Redis } from 'ioredis';
import { db } from '../config/database';

const redis = new Redis(process.env.REDIS_URL);

export const getUserAnalytics = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const cacheKey = \`analytics:\${userId}\`;

    // 1. Try fetching from Redis cache first
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      return res.status(200).json({ source: 'cache', data: JSON.parse(cachedData) });
    }

    // 2. Fallback to SQL database on cache miss
    const analytics = await db.query(
      'SELECT event_type, COUNT(*) FROM user_events WHERE user_id = $1 GROUP BY event_type',
      [userId]
    );

    // 3. Store result in Redis cache (TTL: 10 minutes)
    await redis.setex(cacheKey, 600, JSON.stringify(analytics.rows));

    return res.status(200).json({ source: 'database', data: analytics.rows });
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};`;

const PROJECTS: Project[] = [
  {
    id: 'piki-food',
    title: 'PIKI FOOD',
    status: 'LIVE',
    hook: 'Fast local food ordering, built for everyday convenience.',
    summary:
      'A fast food ordering and delivery web platform built for local convenience, with a live public experience at pikifood.co.tz.',
    tags: ['FOOD DELIVERY', 'E-COMMERCE', 'WEB PLATFORM', 'TANZANIA'],
    links: [{ label: 'Live Site', url: 'https://pikifood.co.tz' }],
    note: 'Private repo • live site available',
    featured: true,
  },
  {
    id: 'online-voting-system',
    title: 'Online Voting System',
    status: 'LIVE',
    hook: 'A structured digital flow for trusted voting experiences.',
    summary:
      'A digital voting system built with TypeScript for structured online elections and role-based participation, delivered as a live web application.',
    tags: ['TYPESCRIPT', 'WEB APP', 'CIVIC TECH', 'ROLE-BASED ACCESS'],
    links: [
      { label: 'Live Site', url: 'https://online-voting-system-vlzg.vercel.app/' },
      { label: 'Source', url: 'https://github.com/jomahjohnson4-dot/online-voting-system' },
    ],
    featured: true,
  },
  {
    id: 'hualink',
    title: 'Hualink',
    status: 'LIVE',
    hook: 'A full-stack product split cleanly between interface and service.',
    summary:
      'A full-stack web platform with separate frontend and backend services, live at hualink-frontend.vercel.app and structured for clear product growth.',
    tags: ['FULL-STACK', 'FRONTEND', 'BACKEND', 'WEB PLATFORM'],
    links: [
      { label: 'Live Site', url: 'https://hualink-frontend.vercel.app/' },
      { label: 'Frontend', url: 'https://github.com/jomahjohnson4-dot/HUALINK-FRONTEND' },
      { label: 'Backend', url: 'https://github.com/jomahjohnson4-dot/Hualink-Backend' },
    ],
    featured: true,
  },
  {
    id: 'globerate',
    title: 'GlobeRate & GlobeRate-UI',
    status: 'SHIPPED',
    hook: 'Currency exchange clarity across languages and interfaces.',
    summary:
      'A multi-language currency exchange and transaction calculation platform with a dedicated UI layer, built to make conversion workflows clearer and more accessible.',
    tags: ['JAVASCRIPT', 'FULL-STACK', 'FINTECH', 'MULTI-LANGUAGE'],
    links: [
      { label: 'Source (Core)', url: 'https://github.com/jomahjohnson4-dot/GLOBERATE' },
      { label: 'Source (UI)', url: 'https://github.com/jomahjohnson4-dot/Globerate-UI' },
    ],
  },
  {
    id: 'trading-journal',
    title: 'Trading Journal',
    status: 'IN PROGRESS',
    hook: 'Turn trades into reviewable data, not just memories.',
    summary:
      'A structured trade tracking and review application for logging decisions and outcomes, designed to help traders analyze performance with a clearer workflow.',
    tags: ['TYPESCRIPT', 'PRODUCTIVITY', 'TRACKING', 'WEB APP'],
    links: [
      { label: 'Source', url: 'https://github.com/jomahjohnson4-dot/trading-journal' },
    ],
  },
];

const UNI_CHART_METRICS = [
  { label: 'PIKI FOOD', value: 100, note: 'Live platform', color: 'bg-blue-600 dark:bg-blue-500' },
  { label: 'Online Voting', value: 100, note: 'Live deployment', color: 'bg-emerald-600 dark:bg-emerald-500' },
  { label: 'Hualink', value: 100, note: 'Live frontend', color: 'bg-slate-900 dark:bg-slate-200' },
  { label: 'GlobeRate', value: 90, note: 'Shipped system', color: 'bg-blue-500 dark:bg-blue-400' },
  { label: 'Trading Journal', value: 65, note: 'In progress', color: 'bg-amber-500 dark:bg-amber-400' },
];

const UNI_CHART_FOCUS = [
  { name: 'Product Delivery', score: 92 },
  { name: 'UI Clarity', score: 90 },
  { name: 'Backend Structure', score: 86 },
  { name: 'Live Deployment', score: 95 },
];

const SERVICES = [
  {
    number: '01',
    label: 'UI/UX & Prototyping',
    title: 'UI & Portfolio Design',
    price: 'From $20',
    description:
      'Refine an approved design direction, draft responsive client-ready dashboards, or prototype modern web layouts using clean design systems and Tailwind CSS.',
    stack: 'Tailwind CSS / Figma / Prototyping',
    icon: Palette,
  },
  {
    number: '02',
    label: 'Full-Stack Launch',
    title: 'Full Web Application',
    price: 'From $150',
    description:
      'Move from static presentation to a fully responsive, deployed application powered by React, Node.js backend logic, and robust database management.',
    stack: 'React / Express / PostgreSQL',
    icon: Layers,
  },
  {
    number: '03',
    label: 'Custom Systems',
    title: 'Backend Systems & APIs',
    price: 'Scoped to project',
    description:
      'Custom API integrations, client authentication workflows, Linux server configuration, and optimized network routing solutions built for reliability.',
    stack: 'Node.js / Linux / REST APIs',
    icon: Workflow,
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectTab, setProjectTab] = useState<'all' | 'live' | 'uni-chart'>('all');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Projects' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0b1220] dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-[#0b1220]/90 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group">
            <img
              src={brandLogoImg}
              alt="Johnson Jomah logo"
              className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform duration-300 [image-rendering:pixelated]"
            />
            <div className="leading-tight">
              <span className="block font-display text-base text-slate-900 dark:text-white tracking-wide italic">
                Johnson Jomah
              </span>
              <span className="block text-[10px] uppercase tracking-[0.24em] text-blue-700 dark:text-blue-400 font-extrabold">
                Portfolio
              </span>
            </div>
          </a>

          <div className="hidden md:flex gap-6 text-[11px] font-extrabold tracking-[0.16em] text-slate-700 dark:text-slate-300 uppercase italic">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-700 dark:after:bg-blue-400 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-300 shadow-sm"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden sm:inline text-[11px] font-extrabold uppercase tracking-[0.14em] italic">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-slate-900 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 transition-all duration-300 shadow-sm italic"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-500 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1220]/95 backdrop-blur-md animate-fade-in">
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-bold italic text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 py-2 border-b border-slate-100 dark:border-slate-800 last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold italic text-white bg-slate-900 dark:bg-blue-600"
              >
                Let&apos;s Talk <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#0b1220] dark:via-[#0d1628] dark:to-[#0b1220] transition-colors duration-300"
      >
        <div className="absolute inset-0 bg-grid-soft opacity-[0.16] dark:opacity-[0.10] pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl pointer-events-none animate-glow-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-slate-100 dark:bg-slate-800/30 blur-3xl pointer-events-none"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Left */}
          <div className="md:col-span-7 animate-fade-in-up">
            <p className="font-script text-2xl sm:text-3xl text-blue-700 dark:text-blue-400 mb-3">
              Hello, I&apos;m
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display italic text-slate-950 dark:text-white tracking-tight leading-[1.05] mb-5">
              Johnson <span className="text-blue-700 dark:text-blue-400">Jomah</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-800 dark:text-slate-200 font-extrabold italic mb-5 max-w-2xl">
              Full-Stack Developer <span className="text-blue-700 dark:text-blue-400">&amp;</span> Software Engineer
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-8 max-w-2xl font-semibold">
              I build complete end-to-end web applications, combining responsive user
              interfaces with scalable backend logic and reliable database management
              in Linux environments. My focus is clean architecture, performance, and
              a professional user experience.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-9">
              {[
                { icon: Server, label: 'Node.js / Express' },
                { icon: Code2, label: 'React & TypeScript' },
                { icon: Terminal, label: 'Linux Ubuntu' },
                { icon: Database, label: 'SQL & REST APIs' },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold italic shadow-sm hover:border-blue-200 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <item.icon className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                  {item.label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-sm font-extrabold italic hover:bg-blue-700 dark:hover:bg-blue-500 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://github.com/jomahjohnson4-dot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-extrabold italic hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                <span>GitHub Profile</span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-display font-extrabold text-slate-950 dark:text-white italic">10+</p>
                <p className="text-sm font-bold italic text-slate-500 dark:text-slate-400">Projects built</p>
              </div>
              <div>
                <p className="text-2xl font-display font-extrabold text-slate-950 dark:text-white italic">End-to-End</p>
                <p className="text-sm font-bold italic text-slate-500 dark:text-slate-400">Frontend to backend</p>
              </div>
              <div>
                <p className="text-2xl font-display font-extrabold text-slate-950 dark:text-white italic">Professional</p>
                <p className="text-sm font-bold italic text-slate-500 dark:text-slate-400">Clean, durable delivery</p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="md:col-span-5 flex justify-center md:justify-end animate-fade-in-up delay-200">
            <div className="relative w-full max-w-[34rem] flex items-center justify-center min-h-[420px] sm:min-h-[520px] md:min-h-[620px]">
              <div className="absolute inset-0 m-auto w-[78%] h-[78%] rounded-full bg-blue-200/50 dark:bg-blue-900/25 blur-3xl animate-glow-pulse"></div>
              <div className="absolute inset-0 m-auto w-[92%] h-[92%] rounded-full border border-blue-200/70 dark:border-blue-800/50 animate-spin-slow"></div>
              <div className="absolute inset-0 m-auto w-[72%] h-[72%] rounded-full border border-slate-200 dark:border-slate-700 animate-spin-slow-reverse"></div>
              <div className="absolute top-[10%] right-[10%] w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400 shadow-[0_0_0_8px_rgba(37,99,235,0.10)] animate-pulse"></div>
              <div className="absolute bottom-[12%] left-[12%] w-2.5 h-2.5 rounded-full bg-slate-900 dark:bg-slate-200 animate-bounce"></div>
              <div className="absolute top-[18%] left-[8%] w-16 h-16 rounded-full border border-blue-300/40 dark:border-blue-700/40 animate-float"></div>

              <div className="relative w-[min(100%,30rem)] aspect-square rounded-full p-2 sm:p-3 bg-gradient-to-br from-white via-blue-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-blue-950/40 border border-slate-200 dark:border-slate-700 shadow-[0_25px_80px_rgba(15,23,42,0.18)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.45)] animate-float">
                <div className="absolute inset-3 rounded-full border border-white/70 dark:border-slate-700/70 pointer-events-none"></div>
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700">
                  <img
                    src={brandLogoImg}
                    alt="Johnson Jomah portrait"
                    className="w-full h-full object-cover object-center [image-rendering:pixelated] scale-[1.02] hover:scale-[1.06] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 animate-slide-left">
            <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={logoImg}
                  alt="Johnson Jomah"
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <h3 className="text-lg font-display italic text-slate-950 dark:text-white">Johnson Jomah</h3>
                  <p className="text-sm font-bold italic text-slate-600 dark:text-slate-400">Full-Stack &amp; Web Developer Engineer</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: BadgeCheck, text: 'Detail-oriented and quality-focused delivery' },
                  { icon: Code2, text: 'Modern frontend with maintainable architecture' },
                  { icon: Server, text: 'Reliable backend APIs and data workflows' },
                  { icon: Terminal, text: 'Comfortable working in Linux environments' },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold italic">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 animate-slide-right">
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white leading-tight mb-5">
              Crafting end-to-end web solutions that are clear, scalable, and built to last.
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed mb-8 font-semibold">
              <p>
                I build complete web applications from concept to deployment, combining
                responsive user interfaces with scalable backend server logic and structured
                database management under Linux environments.
              </p>
              <p>
                My approach is rooted in strategic technical execution—translating ideas into
                functional, user-centered products. I leverage modern frontend architecture
                alongside robust Node.js and Express services, using TypeScript to keep code
                maintainable, safe, and performant.
              </p>
              <p>
                Whether designing REST APIs, configuring server environments, or crafting smooth
                client-side experiences, I bring practical problem-solving and a commitment to
                professional, durable results.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <p className="text-3xl font-display italic font-extrabold text-blue-700 dark:text-blue-400 mb-1">10+</p>
                <p className="text-sm font-bold italic text-slate-600 dark:text-slate-400">Projects built</p>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <p className="text-3xl font-display italic font-extrabold text-blue-700 dark:text-blue-400 mb-1">100%</p>
                <p className="text-sm font-bold italic text-slate-600 dark:text-slate-400">Commitment</p>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <p className="text-3xl font-display italic font-extrabold text-blue-700 dark:text-blue-400 mb-1">Linux</p>
                <p className="text-sm font-bold italic text-slate-600 dark:text-slate-400">Ubuntu workflow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0f172a]/70 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-14">
            <div className="md:col-span-7 animate-fade-in-up">
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
                Core Skills
              </p>
              <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white leading-tight">
                A practical technical stack built for real-world delivery.
              </h2>
            </div>
            <div className="md:col-span-5 md:text-right animate-fade-in-up delay-200">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic">
                A balanced mix of frontend craft, backend engineering, and systems knowledge
                to build dependable products end to end.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((category, catIndex) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.title}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  style={{ animationDelay: `${catIndex * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-display italic text-slate-950 dark:text-white">{category.title}</h3>
                  </div>

                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center gap-4 mb-2">
                          <div className="min-w-0">
                            <p className="text-[10px] font-extrabold tracking-[0.16em] text-blue-700 dark:text-blue-400 uppercase mb-0.5 italic">
                              {skill.prefix}
                            </p>
                            <p className="text-sm text-slate-800 dark:text-slate-200 font-bold italic truncate">{skill.name}</p>
                          </div>
                          <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 tabular-nums">{skill.percentage}%</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-200/70 dark:border-slate-700">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500 dark:from-blue-400 dark:via-blue-500 dark:to-cyan-400 animate-grow-width"
                            style={{ width: `${skill.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 animate-slide-left">
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
              Services
            </p>
            <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white leading-tight mb-5">
              Professional services built to make your product easier to trust.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 font-semibold italic">
              From polished UI design to complete full-stack applications, I deliver solutions
              that are clear, functional, and ready for real-world use.
            </p>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 mb-8">
              <div className="text-center p-2">
                <p className="text-lg font-display italic font-extrabold text-blue-700 dark:text-blue-400">$20+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1 font-bold">UI Design</p>
              </div>
              <div className="text-center p-2 border-x border-slate-200 dark:border-slate-700">
                <p className="text-lg font-display italic font-extrabold text-blue-700 dark:text-blue-400">$150+</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1 font-bold">Full Website</p>
              </div>
              <div className="text-center p-2">
                <p className="text-lg font-display italic font-extrabold text-blue-700 dark:text-blue-400">Custom</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1 font-bold">Web Apps</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-sm font-extrabold italic hover:bg-blue-700 dark:hover:bg-blue-500 transition-all duration-300 hover:-translate-y-0.5"
              >
                Discuss a Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/jomahjohnson4-dot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-extrabold italic hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-300"
              >
                View Repositories
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 animate-slide-right">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  className="group p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-[0_16px_40px_rgba(15,23,42,0.06)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-700 group-hover:text-white dark:group-hover:bg-blue-600 transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 mb-1 italic">
                          {service.number} / {service.label}
                        </p>
                        <h3 className="text-xl font-display italic text-slate-950 dark:text-white">{service.title}</h3>
                      </div>
                    </div>
                    <span className="text-xs font-bold italic text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 pl-0 sm:pl-16 font-semibold">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 sm:ml-16">
                    <span className="text-xs font-bold italic text-slate-500 dark:text-slate-400">{service.stack}</span>
                    <span className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700 dark:group-hover:bg-blue-600 dark:group-hover:border-blue-600 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-950 text-white border border-slate-800">
          {[
            { step: '01', text: 'Choose the right service level' },
            { step: '02', text: 'Define requirements and tech stack' },
            { step: '03', text: 'Build, deploy, and launch with confidence' },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-3 p-2">
              <span className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-300 flex items-center justify-center text-xs font-extrabold font-mono">
                {item.step}
              </span>
              <span className="text-sm text-slate-200 font-bold italic">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0f172a]/70 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div className="max-w-2xl animate-fade-in-up">
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
                Featured Projects
              </p>
              <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white mb-4">
                Selected work with a focus on clarity and quality.
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic">
                Real products and systems I’ve built, shipped, and continue to refine across web, platform, and product workflows.
              </p>
            </div>
            <a
              href="https://github.com/jomahjohnson4-dot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-extrabold italic hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 hover:-translate-y-0.5 transition-all duration-300 self-start bg-white dark:bg-slate-900"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'live', label: 'Live Deployments' },
              { id: 'uni-chart', label: 'UNI CHART' },
            ].map((tab) => {
              const active = projectTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setProjectTab(tab.id as 'all' | 'live' | 'uni-chart')}
                  className={`px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] italic border transition-all duration-300 ${
                    active
                      ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {projectTab !== 'uni-chart' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 dark:border-slate-800 bg-slate-200/70 dark:bg-slate-800/70 gap-px rounded-2xl overflow-hidden shadow-sm">
              {(projectTab === 'live' ? PROJECTS.filter((p) => p.status === 'LIVE') : PROJECTS).map((project) => {
                const isLive = project.status === 'LIVE';
                const isProgress = project.status === 'IN PROGRESS';
                const statusColor = isProgress ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400';
                const dotColor = isProgress ? 'bg-amber-500' : 'bg-emerald-500';
                const barColor = isProgress ? 'border-amber-500/70' : 'border-emerald-500/70';
                return (
                  <article
                    key={project.id}
                    className="group bg-white dark:bg-slate-900 p-6 sm:p-7 flex flex-col min-h-[280px] transition-colors duration-300 hover:bg-slate-50 dark:hover:bg-slate-900/80"
                  >
                    {/* Row 1 */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <h3 className="text-xl sm:text-2xl font-display italic text-slate-950 dark:text-white leading-tight pr-2">
                        {project.title}
                      </h3>
                      <div className={`inline-flex items-center gap-2 shrink-0 text-[10px] sm:text-[11px] font-extrabold tracking-[0.18em] uppercase ${statusColor}`}>
                        <span className={`w-2 h-2 rounded-full ${dotColor} ${isLive ? 'animate-pulse' : ''}`}></span>
                        <span>{project.status}</span>
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div className={`pl-4 border-l-[3px] ${barColor} mb-4`}>
                      <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 italic font-semibold leading-relaxed">
                        “{project.hook}”
                      </p>
                    </div>

                    {/* Row 3 */}
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold mb-6">
                      {project.summary}
                    </p>

                    {/* Row 4 */}
                    <div className="mt-auto">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-5">
                        {project.tags.map((tag, i) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            <span>{tag}</span>
                            {i < project.tags.length - 1 && <span className="text-slate-300 dark:text-slate-600">•</span>}
                          </span>
                        ))}
                      </div>

                      {/* Row 5 */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-extrabold italic text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                        {project.note && (
                          <span className="text-[11px] font-bold italic text-slate-500 dark:text-slate-400">
                            {project.note}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* UNI CHART main card */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-7 shadow-sm">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 mb-2 italic">UNI CHART</p>
                    <h3 className="text-2xl sm:text-3xl font-display italic text-slate-950 dark:text-white">Project Delivery Overview</h3>
                  </div>
                  <div className="inline-flex items-center gap-2 shrink-0 text-[10px] sm:text-[11px] font-extrabold tracking-[0.18em] uppercase text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>LIVE</span>
                  </div>
                </div>

                <div className="pl-4 border-l-[3px] border-blue-600/70 mb-6">
                  <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 italic font-semibold leading-relaxed">
                    “A clear snapshot of what’s live, shipped, and still evolving.”
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold mb-8">
                  UNI CHART is a simple project overview that tracks delivery status across my key builds. It highlights live deployments, shipped systems, and active work in one clean view.
                </p>

                <div className="space-y-5">
                  {UNI_CHART_METRICS.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold italic text-slate-900 dark:text-slate-100">{item.label}</p>
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{item.note}</p>
                        </div>
                        <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 tabular-nums">{item.value}%</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 overflow-hidden">
                        <div className={`h-full rounded-full ${item.color} animate-grow-width`} style={{ width: `${item.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* UNI CHART side cards */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 mb-4 italic">Focus Areas</p>
                  <div className="space-y-4">
                    {UNI_CHART_FOCUS.map((item) => (
                      <div key={item.name} className="flex items-center gap-4">
                        <div className="w-28 sm:w-32 text-xs font-bold italic text-slate-700 dark:text-slate-300">{item.name}</div>
                        <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500 dark:from-blue-400 dark:via-blue-500 dark:to-cyan-400" style={{ width: `${item.score}%` }}></div>
                        </div>
                        <div className="w-10 text-right text-xs font-extrabold text-slate-600 dark:text-slate-400 tabular-nums">{item.score}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950 text-white border border-slate-800 rounded-2xl p-6 shadow-sm">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-300 mb-4 italic">Live Signals</p>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
                      <div>
                        <p className="text-sm font-extrabold italic">Live products</p>
                        <p className="text-xs text-slate-400 font-semibold mt-1">PIKI FOOD, Online Voting, Hualink</p>
                      </div>
                      <span className="text-lg font-display italic text-blue-300">3</span>
                    </div>
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
                      <div>
                        <p className="text-sm font-extrabold italic">Shipped systems</p>
                        <p className="text-xs text-slate-400 font-semibold mt-1">GlobeRate platform + UI</p>
                      </div>
                      <span className="text-lg font-display italic text-blue-300">1</span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-extrabold italic">In active build</p>
                        <p className="text-xs text-slate-400 font-semibold mt-1">Trading Journal</p>
                      </div>
                      <span className="text-lg font-display italic text-amber-300">1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section id="architecture" className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <div className="max-w-3xl mb-12 animate-fade-in-up">
          <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
            System Architecture
          </p>
          <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white mb-4">
            How I structure production-ready backends
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic">
            A practical look at the patterns, caching strategies, and security layers I use
            to build fast, maintainable, and reliable server-side systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {ARCHITECTURE_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 rounded-2xl hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-extrabold text-blue-700 dark:text-blue-400 mb-1">0{index + 1}</p>
                      <h3 className="text-lg font-display italic text-slate-950 dark:text-white">{step.title}</h3>
                    </div>
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-full whitespace-nowrap">
                    {step.badge}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 font-semibold">{step.description}</p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {step.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Snippet */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl animate-fade-in-up">
          <div className="px-4 sm:px-5 py-3 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-900/80">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400/80"></span>
              </div>
              <span className="text-xs font-mono text-slate-400 truncate">controllers/analyticsController.ts</span>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 text-xs font-bold italic px-3 py-1.5 rounded-lg bg-white/5 text-slate-200 border border-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <pre className="p-5 text-[12px] sm:text-[13px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
            <code>{CODE_SNIPPET}</code>
          </pre>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 animate-slide-left">
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-400 mb-3 italic">
              Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-display italic text-slate-950 dark:text-white leading-tight mb-5">
              Let&apos;s build something professional, clear, and dependable.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 font-semibold italic">
              Have a project in mind or need a reliable developer to bring your idea to life?
              I&apos;m open to freelance work, collaborations, and full-time opportunities.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:jomahjohnson4@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-1 italic">Email</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">jomahjohnson4@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+255781359770"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-1 italic">Phone</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">+255 781 359 770</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700">
                <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-1 italic">Location</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Mbeya, Tanzania (EAT)</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold italic">Available for global remote collaboration.</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-4 italic">
                Social &amp; Code Profiles
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="https://github.com/jomahjohnson4-dot" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all duration-300" aria-label="GitHub" title="GitHub">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                </a>
                <a href="https://www.instagram.com/iits_johnson7?igsh=MXNjem4wcjFzcjd6dg" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all duration-300" aria-label="Instagram" title="Instagram">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.2-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all duration-300" aria-label="LinkedIn" title="LinkedIn">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 8.5A1.56 1.56 0 1 1 6.95 5.4a1.56 1.56 0 0 1-.01 3.1zM5.6 9.75h2.7V19H5.6V9.75zM10 9.75h2.59v1.26h.04c.36-.68 1.24-1.4 2.56-1.4 2.74 0 3.25 1.8 3.25 4.14V19h-2.7v-4.66c0-1.11-.02-2.54-1.55-2.54-1.56 0-1.8 1.21-1.8 2.46V19H10V9.75z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@techj05?_r=1&_t=ZS-98viyp48yUj" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all duration-300" aria-label="TikTok" title="TikTok">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .56.04.83.12V9.38a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.64 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.28a8.16 8.16 0 0 0 4.91 1.62V7.46a4.85 4.85 0 0 1-1-.77z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 animate-slide-right">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-slate-950 dark:bg-blue-600 text-white flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display italic text-slate-950 dark:text-white">Send a message</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold italic">Tell me about your project or opportunity.</p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = new FormData(form);
                  const name = String(data.get('name') || '');
                  const email = String(data.get('email') || '');
                  const message = String(data.get('message') || '');
                  const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'Website visitor'}`);
                  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                  window.location.href = `mailto:jomahjohnson4@gmail.com?subject=${subject}&body=${body}`;
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-extrabold italic text-slate-700 dark:text-slate-200 mb-2">
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all font-semibold"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-extrabold italic text-slate-700 dark:text-slate-200 mb-2">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-extrabold italic text-slate-700 dark:text-slate-200 mb-2">
                    Project details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Tell me what you want to build, your timeline, and any key requirements..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all resize-none font-semibold"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold italic">
                    This form opens your email app with the message ready to send.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white text-sm font-extrabold italic transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={brandLogoImg}
                  alt="Johnson Jomah logo"
                  className="w-10 h-10 rounded-full object-cover border border-slate-300 dark:border-slate-700 [image-rendering:pixelated]"
                />
                <div>
                  <p className="font-display italic text-slate-950 dark:text-white">Johnson Jomah</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400 font-extrabold">Full-Stack Developer</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs font-semibold italic">
                Building clean, reliable, and professional digital experiences with modern web technologies.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-display italic text-slate-950 dark:text-white mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 font-semibold">
                <li><a href="#about" className="hover:text-blue-700 dark:hover:text-white transition-colors">About</a></li>
                <li><a href="#skills" className="hover:text-blue-700 dark:hover:text-white transition-colors">Skills</a></li>
                <li><a href="#services" className="hover:text-blue-700 dark:hover:text-white transition-colors">Services</a></li>
                <li><a href="#projects" className="hover:text-blue-700 dark:hover:text-white transition-colors">Projects</a></li>
                <li><a href="#architecture" className="hover:text-blue-700 dark:hover:text-white transition-colors">Architecture</a></li>
                <li><a href="#contact" className="hover:text-blue-700 dark:hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-display italic text-slate-950 dark:text-white mb-4">Services</h4>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 font-semibold">
                <li>Frontend Engineering</li>
                <li>Backend &amp; REST APIs</li>
                <li>UI/UX Design</li>
                <li>Linux Operations</li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-display italic text-slate-950 dark:text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-semibold">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  <a href="mailto:jomahjohnson4@gmail.com" className="hover:text-blue-700 dark:hover:text-white transition-colors">jomahjohnson4@gmail.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  <a href="tel:+255781359770" className="hover:text-blue-700 dark:hover:text-white transition-colors">+255 781 359 770</a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  <span>Tanzania</span>
                </li>
              </ul>

              <div className="flex items-center gap-3 mt-5">
                <a href="https://github.com/jomahjohnson4-dot" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-white hover:border-blue-300 dark:hover:border-blue-500 transition-all" aria-label="GitHub" title="GitHub">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
                </a>
                <a href="https://www.instagram.com/iits_johnson7?igsh=MXNjem4wcjFzcjd6dg" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-white hover:border-blue-300 dark:hover:border-blue-500 transition-all" aria-label="Instagram" title="Instagram">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.2-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-white hover:border-blue-300 dark:hover:border-blue-500 transition-all" aria-label="LinkedIn" title="LinkedIn">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 8.5A1.56 1.56 0 1 1 6.95 5.4a1.56 1.56 0 0 1-.01 3.1zM5.6 9.75h2.7V19H5.6V9.75zM10 9.75h2.59v1.26h.04c.36-.68 1.24-1.4 2.56-1.4 2.74 0 3.25 1.8 3.25 4.14V19h-2.7v-4.66c0-1.11-.02-2.54-1.55-2.54-1.56 0-1.8 1.21-1.8 2.46V19H10V9.75z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500 dark:text-slate-500 font-semibold">
            <p>© {new Date().getFullYear()} Johnson Jomah. All rights reserved.</p>
            <p className="italic">Designed &amp; developed by <span className="text-blue-700 dark:text-blue-400">Johnson Jomah</span>.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
