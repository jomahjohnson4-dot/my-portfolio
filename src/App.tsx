import React, { useState } from 'react';
import logoImg from './assets/logo.png';


// --- TYPES ---
interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  githubUrl: string;
  image: string;
}

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;

}

interface SkillItem {
  prefix: string;
  name: string;
  percentage: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
}

interface ArchStep {
  title: string;
  badge: string;
  description: string;
  techStack: string[];
}

// --- DATA ---
const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'FRONTEND ARCHITECTURE',
    icon: '🥞',
    skills: [
      { prefix: '[CORE]', name: 'HTML5 / CSS3 / JAVASCRIPT', percentage: 95 },
      { prefix: '[STYLE]', name: 'TAILWIND CSS / UI DESIGN', percentage: 90 },
      { prefix: '[FRAMEWORK]', name: 'REACT.JS / VITE', percentage: 88 },
      { prefix: '[TYPES]', name: 'TYPESCRIPT', percentage: 80 },
    ],
  },
  {
    title: 'BACKEND & ENGINEERING',
    icon: '⚡',
    skills: [
      { prefix: '[SERVER]', name: 'NODE.JS / EXPRESS', percentage: 85 },
      { prefix: '[LOGIC]', name: 'REST APIS & ROUTING', percentage: 88 },
      { prefix: '[DATA]', name: 'RELATIONAL DATABASES & SQL', percentage: 80 },
      { prefix: '[LANG]', name: 'C++ FOUNDATIONS', percentage: 75 },
    ],
  },
  {
    title: 'SYSTEMS & INFRASTRUCTURE',
    icon: '⚙️',
    skills: [
      { prefix: '[OS]', name: 'LINUX / UBUNTU CLI', percentage: 88 },
      { prefix: '[VCS]', name: 'GIT ARCHITECTURE & GITHUB', percentage: 90 },
      { prefix: '[NET]', name: 'NETWORKING & PACKET TRACER', percentage: 82 },
      { prefix: '[PROTO]', name: 'SYSTEM DIAGNOSTICS & DRIVERS', percentage: 85 },
    ],
  },
];

const ARCHITECTURE_STEPS: ArchStep[] = [
  {
    title: 'REST API & Routing Layer',
    badge: 'API Gateway',
    description: 'Structured Express/Node.js controllers handling request validation, routing, and clean HTTP status responses.',
    techStack: ['Node.js', 'Express', 'TypeScript'],
  },
  {
    title: 'Authentication & Security',
    badge: 'Middleware',
    description: 'Stateless session validation using JSON Web Tokens (JWT), password hashing with bcrypt, and rate limiting.',
    techStack: ['JWT', 'bcrypt', 'Rate-Limiter'],
  },
  {
    title: 'Database & Data Persistence',
    badge: 'Persistence',
    description: 'Relational data modeling, parameterized query execution to block SQL injections, and indexed lookups.',
    techStack: ['PostgreSQL', 'SQL', 'Prisma ORM'],
  },
  {
    title: 'Performance & Caching',
    badge: 'Optimization',
    description: 'In-memory caching strategies reducing database overhead and accelerating server response times.',
    techStack: ['Redis', 'In-Memory Cache'],
  },
];

const CODE_SNIPPET = `// Express.js REST Controller - High Performance Cache-First Data Fetching
import { Request, Response } from 'express';
import { Redis } from 'ioredis';
import { db } from '../config/database';

const redis = new Redis(process.env.REDIS_URL);

export const getUserAnalytics = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const cacheKey = \`analytics:\${userId}\`;

    // 1. Try fetching from Redis Cache first
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      return res.status(200).json({ source: 'cache', data: JSON.parse(cachedData) });
    }

    // 2. Fallback to SQL Database on Cache Miss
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
    id: '1',
    title: 'TEKeL Graphics Platform',
    category: 'Agency Web App',
    tags: ['JavaScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/jomahjohnson4-dot',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    title: 'Creative Studio Dashboard',
    category: 'Admin Interface',
    tags: ['React', 'TypeScript'],
    githubUrl: 'https://github.com/jomahjohnson4-dot',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    title: 'Iyunga Web Portal Tools',
    category: 'Web Assets',
    tags: ['HTML5', 'CSS3', 'Git'],
    githubUrl: 'https://github.com/jomahjohnson4-dot',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    title: 'Food Delivery Portal',
    category: 'E-commerce UI',
    tags: ['React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/jomahjohnson4-dot',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Johnson is an exceptional developer. He understood our project vision perfectly and delivered a fast, responsive website that exceeded our expectations.',
    name: 'Sarah Johnson',
    role: 'CEO, Bright Solutions',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '2',
    quote: 'Professional, creative, and reliable. Johnson delivered our code on time, and his attention to detail was top-tier. Highly recommended!',
    name: 'Michael Chen',
    role: 'Founder, TechNova',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '3',
    quote: 'Working with Johnson was a fantastic experience. His technical mastery in modern web tools and problem-solving skills are first-rate.',
    name: 'Emily Davis',
    role: 'Marketing Director',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
  },
];

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-amber-500 selection:text-black">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0a0c]/85 border-b border-amber-500/10">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 group">
            <img 
              src={logoImg} 
              alt="Logo" 
              className="w-10 h-10 rounded-full object-cover border border-amber-400/30 group-hover:scale-105 transition-transform" 
            />
            <span className="font-bold text-xl text-white tracking-wide font-serif">
              <span className="text-amber-400"></span> THERAPIST
            </span>
          </a>

          <div className="hidden md:flex gap-8 text-xs font-medium tracking-wider text-slate-300 uppercase">
            <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
            <a href="#architecture" className="hover:text-amber-400 transition-colors">Architecture</a>
            <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-amber-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
          </div>

          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-amber-400 border border-amber-400/40 hover:bg-amber-400 hover:text-black transition-all"
          >
            Let's Talk &rarr;
          </a>
        </div>
      </nav>
        
        {/* HERO SECTION - ULTIMATE PRO FULL-STACK INTERACTIVE DESIGN */}
      <section id="hero" className="relative max-w-6xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-12 items-center overflow-hidden">
        
        {/* Subtle Tech Grid & Ambient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none"></div>

        {/* Left Content Column (7 cols) */}
        <div className="relative z-10 md:col-span-7">
          
          {/* Live Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-[11px] font-mono mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(251,191,36,0.1)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>AVAILABLE FOR FREELANCE & FULL-STACK ROLES</span>
          </div>

          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2 block font-mono">
            Hello, I'm
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 font-serif">
            Johnson <span className="text-amber-400 drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">Nyarusanda</span>
          </h1>
          
          <p className="text-lg text-amber-200/90 font-medium mb-4 font-sans">
            Full-Stack Developer & System Navigator
          </p>
          
          <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-lg">
            I build complete end-to-end web applications, combining responsive user interfaces with scalable backend server logic and database management under Linux environments.
          </p>

          {/* Tech Stack Interactive Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-8 text-[11px] font-mono text-slate-300">
            <span className="px-3 py-1 rounded-lg bg-[#111115] border border-amber-500/20 hover:border-amber-400/80 hover:text-amber-300 transition-all cursor-default shadow-sm hover:shadow-[0_0_10px_rgba(251,191,36,0.2)]">⚡ Node.js / Express</span>
            <span className="px-3 py-1 rounded-lg bg-[#111115] border border-amber-500/20 hover:border-amber-400/80 hover:text-amber-300 transition-all cursor-default shadow-sm hover:shadow-[0_0_10px_rgba(251,191,36,0.2)]">⚛️ React & TypeScript</span>
            <span className="px-3 py-1 rounded-lg bg-[#111115] border border-amber-500/20 hover:border-amber-400/80 hover:text-amber-300 transition-all cursor-default shadow-sm hover:shadow-[0_0_10px_rgba(251,191,36,0.2)]">🐧 Linux Ubuntu</span>
            <span className="px-3 py-1 rounded-lg bg-[#111115] border border-amber-500/20 hover:border-amber-400/80 hover:text-amber-300 transition-all cursor-default shadow-sm hover:shadow-[0_0_10px_rgba(251,191,36,0.2)]">🛢️ SQL & REST APIs</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.25)] hover:shadow-[0_0_30px_rgba(251,191,36,0.45)] hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
            >
              <span>View My Work</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
            <a
              href="https://github.com/jomahjohnson4-dot"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#111115] border border-amber-500/30 hover:border-amber-400 text-slate-200 hover:text-white hover:-translate-y-0.5 transition-all flex items-center gap-2 shadow-md"
            >
              <svg className="w-4 h-4 fill-current text-amber-400" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
              </svg>
              <span>GitHub Profile</span>
            </a>
          </div>

        </div>

        {/* Right Column: 3D Animated Hero Badge + Floating Terminal Widget (5 cols) */}
        <div className="relative md:col-span-5 flex flex-col justify-center items-center py-6">
          
          {/* Ambient Glowing Background */}
          <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-amber-500/20 via-amber-400/10 to-transparent blur-3xl animate-pulse"></div>

          {/* Main Card Container */}
          <div className="relative group cursor-pointer">
            
            {/* Outer Rotating Radar Rings */}
            <div className="absolute -inset-4 rounded-full border border-dashed border-amber-400/30 group-hover:border-amber-400/70 animate-[spin_20s_linear_infinite] group-hover:scale-105 transition-all"></div>
            <div className="absolute -inset-8 rounded-full border border-amber-500/10 animate-[spin_35s_linear_infinite_reverse]"></div>

            {/* Core Circular Hero Card */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border-2 border-amber-400/30 group-hover:border-amber-400 p-4 bg-[#0d0d12]/90 backdrop-blur-xl shadow-[0_0_50px_rgba(251,191,36,0.15)] group-hover:shadow-[0_0_80px_rgba(251,191,36,0.35)] group-hover:-translate-y-2 transition-all duration-500">
              
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#15151c] via-[#0d0d12] to-amber-950/20 border border-amber-400/20 group-hover:border-amber-400/50 flex flex-col justify-center items-center text-center p-6 transition-all">
                
                {/* Profile Image with Pulsing Glow */}
                <div className="relative mb-3">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 blur opacity-40 group-hover:opacity-100 transition duration-500"></div>
                  <img 
                    src={logoImg} 
                    alt="Brand Logo" 
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)] group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>

                {/* Animated Gradient Title */}
                <h3 className="text-lg sm:text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-100 tracking-wider mb-1 uppercase font-serif">
                  I AM TECH BILLIONER
                </h3>

                <p className="text-[10px] sm:text-xs text-amber-400 font-mono tracking-widest uppercase mb-3">
                  Full-Stack Software Engineering
                </p>

                {/* Cyberpunk Terminal Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 border border-amber-500/30 text-[10px] font-mono text-slate-300 shadow-inner">
                  <span className="text-amber-400 font-bold">&gt;_</span>
                  <span className="text-amber-300">SYSTEM_ONLINE</span>
                </div>

              </div>

            </div>

          </div>


        </div>

      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 bg-[#111115] border border-amber-500/15 rounded-2xl p-6 text-center flex flex-col items-center">
            <img 
              src={logoImg} 
              alt="Johnson Logo" 
              className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-amber-400/30" 
            />
            <h3 className="text-lg font-bold text-white">Johnson J. Nyarusanda</h3>
            <p className="text-xs text-slate-400 mt-1">Full-Stack and Web Developer Engeneer</p>
          </div>

          <div className="md:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2 block">
              About Me
            </span>
            <h2 className="text-3xl font-bold text-white font-serif mb-4">
              Crafting End-to-End Web Solutions That Scale.
            </h2>
            
            <div className="space-y-4 text-slate-400 text-sm leading-relaxed mb-8">
              <p>
                I build complete end-to-end web applications, combining responsive user interfaces with scalable backend server logic and database management under Linux environments.
              </p>
              <p>
                My approach is rooted in strategic technical execution—translating ambitious concepts into highly functional, user-centric web applications. I leverage modern frontend architecture paired with robust backend services in Node.js and Express, driving quality with TypeScript to ensure maintainability and high performance.
              </p>
              <p>
                Whether designing REST APIs, configuring Linux server environments, or crafting smooth client UI logic, I deliver a unique blend of practical problem-solving and hands-on technical skill focused on stability and speed.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-[#111115] border border-amber-500/10 p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-amber-400">10+</h4>
                <p className="text-xs text-slate-400 mt-1">Projects Built</p>
              </div>
              <div className="bg-[#111115] border border-amber-500/10 p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-amber-400">100%</h4>
                <p className="text-xs text-slate-400 mt-1">Commitment</p>
              </div>
              <div className="bg-[#111115] border border-amber-500/10 p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-amber-400">Linux</h4>
                <p className="text-xs text-slate-400 mt-1">Ubuntu OS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM ARCHITECTURE */}
      <section id="architecture" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10">
        <div className="mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-400 block mb-1">
            System Architecture
          </span>
          <h2 className="text-3xl font-bold text-white font-serif">
            How I Structure Production-Ready Backends
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-xl">
            A look at the patterns, caching strategies, and security middlewares I deploy to build fast and reliable server-side systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {ARCHITECTURE_STEPS.map((step, index) => (
            <div
              key={step.title}
              className="bg-[#111115] border border-amber-500/15 p-6 rounded-2xl hover:border-amber-400/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-amber-400">
                    0{index + 1}.
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded">
                    {step.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
                {step.techStack.map((tech) => (
                  <span key={tech} className="text-[10px] font-mono text-slate-300 bg-slate-900 border border-slate-700/50 px-2 py-0.5 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Code Snippet Box */}
        <div className="bg-[#0f0f13] border border-amber-500/20 rounded-xl overflow-hidden shadow-2xl">
          <div className="bg-[#18181f] px-4 py-3 border-b border-amber-500/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="ml-2 text-xs font-mono text-slate-400">controllers/analyticsController.ts</span>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs font-mono px-3 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-400 hover:text-black transition-all"
            >
              {copied ? '✓ Copied' : 'Copy Code'}
            </button>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
            <code>{CODE_SNIPPET}</code>
          </pre>
        </div>
      </section>
         
         {/* SERVICES SECTION - TAKNEA STUDIO INSPIRED LAYOUT */}
      <section id="services" className="relative max-w-6xl mx-auto px-6 py-24 border-t border-amber-500/10">
        
        {/* Top Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading, Brief & Quick Pricing Snapshot */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-amber-400"></span>
              <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-semibold">
                PORTFOLIO & SYSTEM SERVICES
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
              Make your work and products <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">easier to trust.</span>
            </h2>

            <p className="text-slate-400 text-sm leading-relaxed">
              Start with a responsive UI design, launch a complete full-stack web application, or build an enterprise custom dashboard tailored to your business logic.
            </p>

            {/* Quick Pricing Summary Bar (Taknea Style) */}
            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-[#0f0f14] border border-amber-500/20 text-center text-xs font-mono">
              <div className="p-2 border-r border-amber-500/10">
                <div className="text-amber-400 font-bold">$20+</div>
                <div className="text-[10px] text-slate-500 uppercase mt-0.5">UI Design</div>
              </div>
              <div className="p-2 border-r border-amber-500/10">
                <div className="text-amber-400 font-bold">$150+</div>
                <div className="text-[10px] text-slate-500 uppercase mt-0.5">Full Website</div>
              </div>
              <div className="p-2">
                <div className="text-amber-400 font-bold">Custom</div>
                <div className="text-[10px] text-slate-500 uppercase mt-0.5">Web Apps</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="px-5 py-3 rounded-xl bg-amber-400 text-black text-xs font-bold uppercase tracking-wider hover:bg-amber-300 transition-all shadow-[0_0_20px_rgba(251,191,36,0.2)] flex items-center gap-2"
              >
                <span>Discuss A Project</span>
                <span>&rarr;</span>
              </a>
              <a
                href="https://github.com/jomahjohnson4-dot"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#111116] border border-amber-500/20 text-slate-300 hover:text-white hover:border-amber-400/50 text-xs font-bold uppercase tracking-wider transition-all"
              >
                View Repositories
              </a>
            </div>

          </div>

          {/* Right Column: Service Cards Stack */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Service 1 */}
            <div className="group p-6 sm:p-8 rounded-2xl bg-[#0d0d12] border border-amber-500/20 hover:border-amber-400/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)] relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 text-lg">
                    🎨
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-semibold block">
                      01 &bull; UI/UX & PROTOTYPING
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors font-serif">
                      UI & Portfolio Design
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-black/50 px-3 py-1 rounded-full border border-amber-500/20">
                  From $20
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Refine an approved design direction, draft responsive client-ready dashboards, or prototype modern web layouts using modern CSS and Tailwind frameworks.
              </p>
              <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 pt-4 border-t border-amber-500/10">
                <span>Tailwind CSS / Figma / Stitch</span>
                <span className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-black transition-all">
                  &#x2197;
                </span>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group p-6 sm:p-8 rounded-2xl bg-[#0d0d12] border border-amber-500/20 hover:border-amber-400/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)] relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 text-lg">
                    💻
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-semibold block">
                      02 &bull; FULL-STACK LAUNCH
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors font-serif">
                      Full Web Application
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-black/50 px-3 py-1 rounded-full border border-amber-500/20">
                  From $150
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Move from static presentation to a fully responsive, deployed application—powered by React, Node.js backend logic, and robust database management.
              </p>
              <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 pt-4 border-t border-amber-500/10">
                <span>React / Express / PostgreSQL</span>
                <span className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-black transition-all">
                  &#x2197;
                </span>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group p-6 sm:p-8 rounded-2xl bg-[#0d0d12] border border-amber-500/20 hover:border-amber-400/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)] relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 text-lg">
                    ⚙️
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-semibold block">
                      03 &bull; CUSTOM SYSTEMS
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors font-serif">
                      Backend Systems & APIs
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-black/50 px-3 py-1 rounded-full border border-amber-500/20">
                  Scoped to project
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Custom API integrations, client authentication workflows, Linux server configuration, and optimized network routing solutions.
              </p>
              <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 pt-4 border-t border-amber-500/10">
                <span>Node.js / Linux / REST APIs</span>
                <span className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-black transition-all">
                  &#x2197;
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Process Bar (Taknea Style B1, B2, B3) */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#0c0c10] border border-amber-500/10 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-3 p-2">
            <span className="text-amber-400 font-bold">01</span>
            <span>Choose the service level</span>
          </div>
          <div className="flex items-center gap-3 p-2 md:border-l md:border-amber-500/10">
            <span className="text-amber-400 font-bold">02</span>
            <span>Define requirements & tech stack</span>
          </div>
          <div className="flex items-center gap-3 p-2 md:border-l md:border-amber-500/10">
            <span className="text-amber-400 font-bold">03</span>
            <span>Build, deploy & launch</span>
          </div>
        </div>

      </section>

         {/* SKILLS SECTION (MATCHED TO PORTFOLIO AMBER THEME) */}
<section id="skills" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10 bg-[#08080a]">
  
  {/* Header Section */}
  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-16">
    <div className="md:col-span-7">
      <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic uppercase leading-none font-sans">
        CORE <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-600">
          ENGINE.
        </span>
      </h2>
    </div>
    <div className="md:col-span-5 md:border-l md:border-amber-500/20 md:pl-8 space-y-2">
      <p className="text-xs text-slate-400 italic leading-relaxed">
        A quantified breakdown of technical proficiency across the <span className="text-amber-400 font-semibold font-mono">Tech.Ecosystem</span>.
      </p>
      <p className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">
        CALCULATED AUGUST 2026
      </p>
    </div>
  </div>

  {/* 3 Column Skills Breakdown */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {SKILL_CATEGORIES.map((category) => (
      <div key={category.title} className="space-y-6">
        
        {/* Category Header */}
        <div className="flex items-center gap-3 border-b border-amber-500/20 pb-3">
          <span className="text-lg">{category.icon}</span>
          <h3 className="text-xs font-black tracking-widest text-amber-400 uppercase italic font-sans">
            {category.title}
          </h3>
        </div>

        {/* Skill Bars */}
        <div className="space-y-5">
          {category.skills.map((skill) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono tracking-wider">
                <span className="text-slate-300 font-bold">
                  <span className="text-amber-500/60 mr-1.5">{skill.prefix}</span>
                  {skill.name}
                </span>
                <span className="text-slate-400 font-semibold">{skill.percentage}%</span>
              </div>

              {/* Matching Amber Gradient Progress Bar */}
              <div className="w-full bg-slate-900/90 h-1.5 rounded-full overflow-hidden p-[1px] border border-amber-500/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 transition-all duration-700 shadow-[0_0_8px_rgba(251,191,36,0.4)]"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>




      </div>
    ))}
  </div>

</section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2 block">
            Featured Projects
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-serif mb-4">
            A Selection of My Work
          </h2>
          <div className="flex justify-center mt-4">
            <a
              href="https://github.com/jomahjohnson4-dot"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-md text-xs font-semibold border border-amber-400/40 text-amber-400 hover:bg-amber-400 hover:text-black transition-all flex items-center gap-2"
            >
              View All Projects <span>&rarr;</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-[#111115] border border-amber-500/10 rounded-2xl p-4 flex flex-col justify-between hover:border-amber-400/40 transition-all group"
            >
              <div>
                <div className="w-full h-44 rounded-xl overflow-hidden mb-4 border border-slate-800 bg-slate-900">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors mb-3">
                  {project.title}
                </h3>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2.5 py-0.5 rounded-full font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-400 hover:underline block"
                >
                  View Repository &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10 overflow-hidden">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
            What Clients Say
          </h2>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0a0a0c] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0c] to-transparent z-10 pointer-events-none"></div>

          <div className="animate-marquee-right flex gap-6">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, index) => (
              <div 
                key={`${item.id}-${index}`}
                className="w-80 sm:w-96 shrink-0 bg-[#111115] border border-amber-500/10 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-400/30 transition-all"
              >
                <div>
                  <span className="text-amber-400 text-3xl font-serif leading-none block mb-3">“</span>
                  <p className="text-slate-300 text-xs leading-relaxed mb-6">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-10 h-10 rounded-full object-cover border border-amber-400/30"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.name}</h4>
                      <p className="text-[10px] text-slate-400">{item.role}</p>
                    </div>
                  </div>

                  <div className="flex text-amber-400 text-xs">
                    ★★★★★
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
         
       {/* CONTACT / TRANSMISSION SECTION */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 border-t border-amber-500/10">
        
        {/* Main Grid: Form on Left | Direct Contacts on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side Form */}
          <div className="lg:col-span-7 bg-[#111115] border border-amber-500/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-amber-400 font-mono font-bold text-lg">&gt;_</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif tracking-wider uppercase">
                Initialize Transmission
              </h3>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                  Sender_Identity
                </label>
                <input
                  type="text"
                  placeholder="Enter full name..."
                  className="w-full bg-[#0a0a0c] border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 font-mono transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                  Return_Address
                </label>
                <input
                  type="email"
                  placeholder="xxxxxx@example.com"
                  className="w-full bg-[#0a0a0c] border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 font-mono transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
                  Data_Payload
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the objective..."
                  className="w-full bg-[#0a0a0c] border border-amber-500/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 font-mono transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-amber-400/10 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
                <span>Execute Send</span>
              </button>
            </form>
          </div>

          {/* Right Side Direct Contacts & Location */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400 block mb-2">
              Encrypted Direct Line
            </span>

            {/* Email */}
            <a
              href="mailto:jomahjohnson4@gmail.com"
              className="bg-[#111115] border border-amber-500/15 hover:border-amber-400/40 p-4 rounded-xl flex items-center gap-4 transition-all group block"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Secure_Mail
                </span>
                <span className="text-xs font-mono font-semibold text-white group-hover:text-amber-400 transition-colors">
                  jomahjohnson4@gmail.com
                </span>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+255781359770"
              className="bg-[#111115] border border-amber-500/15 hover:border-amber-400/40 p-4 rounded-xl flex items-center gap-4 transition-all group block"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Direct_Line
                </span>
                <span className="text-xs font-mono font-semibold text-white group-hover:text-amber-400 transition-colors">
                  +255 781 359 770
                </span>
              </div>
            </a>

            {/* Geolocation */}
            <div className="bg-[#111115] border border-amber-500/20 p-5 rounded-xl pt-6">
              <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block mb-1">
                📍 Geolocation
              </span>
              <h4 className="text-sm font-mono font-bold text-white mb-1">
                MBEYA, TANZANIA (EAT)
              </h4>
              <p className="text-[11px] text-slate-400">
                Available for global remote collaboration.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Section: Social Network Nodes */}
        <div className="mt-12 pt-8 border-t border-amber-500/10">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400 block mb-4">
            Social & Code Nodes
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Instagram */}
            <a
              href="https://www.instagram.com/iits_johnson7?igsh=MXNjem4wcjFzcjd6dg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111115] border border-amber-500/15 hover:border-amber-400/40 p-4 rounded-xl flex items-center gap-4 transition-all group block"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Social_Profile
                </span>
                <span className="text-xs font-mono font-semibold text-white group-hover:text-amber-400 transition-colors">
                  Instagram
                </span>
              </div>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@techj05?_r=1&_t=ZS-98viyp48yUj"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111115] border border-amber-500/15 hover:border-amber-400/40 p-4 rounded-xl flex items-center gap-4 transition-all group block"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .56.04.83.12V9.38a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.64 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.28a8.16 8.16 0 0 0 4.91 1.62V7.46a4.85 4.85 0 0 1-1-.77z"/>
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Visual_Feed
                </span>
                <span className="text-xs font-mono font-semibold text-white group-hover:text-amber-400 transition-colors">
                  @techj05
                </span>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/jomahjohnson4-dot"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111115] border border-amber-500/15 hover:border-amber-400/40 p-4 rounded-xl flex items-center gap-4 transition-all group block"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                </svg>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                  Source_Control
                </span>
                <span className="text-xs font-mono font-semibold text-white group-hover:text-amber-400 transition-colors">
                  @jomahjohnson4-dot
                </span>
              </div>
            </a>

          </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-amber-500/10 py-12 bg-[#08080a]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <img 
                src={logoImg} 
                alt="Logo" 
                className="w-8 h-8 rounded-full object-cover border border-amber-400/30" 
              />
              <span className="font-bold text-base text-white font-serif tracking-wider">
                <span className="text-amber-400"></span> THERAPIST
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              I create digital experiences that are fast, beautiful and built to make an impact.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About</a></li>
              <li><a href="#architecture" className="hover:text-amber-400 transition-colors">Architecture</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-amber-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Frontend Engineering</li>
              <li>Backend & REST APIs</li>
              <li>UI/UX Design</li>
              <li>Linux Operations</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Contact Info</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-amber-400">✉</span> jomahjohnson4@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400">📞</span> +255 781 359 770
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400">📍</span> Tanzania
              </li>
            </ul>
          </div>

          {/* FOLLOW ME SECTION */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Follow Me</h4>
            <div className="flex items-center gap-2.5 flex-wrap">
              
              {/* GitHub */}
              <a
                href="https://github.com/jomahjohnson4-dot"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-amber-500/20 bg-[#111115] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
                title="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-amber-500/20 bg-[#111115] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-amber-500/20 bg-[#111115] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
                title="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* X.com / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-amber-500/20 bg-[#111115] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
                title="X.com"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@techj05?_r=1&_t=ZS-98viyp48yUj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-amber-500/20 bg-[#111115] flex items-center justify-center text-slate-300 hover:text-amber-400 hover:border-amber-400 transition-all"
                title="TikTok"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .56.04.83.12V9.38a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.64 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.28a8.16 8.16 0 0 0 4.91 1.62V7.46a4.85 4.85 0 0 1-1-.77z"/>
                </svg>
              </a>

            </div>
          </div>

        </div>

        <div className="max-w-6xl mx-auto px-6 pt-6 border-t border-amber-500/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Johnson John Nyarusanda. All Rights Reserved.</p>
          <p>Designed & Developed <span className="text-amber-400"></span> by Johnson</p>
        </div>
      </footer>
    </div>
  );
}