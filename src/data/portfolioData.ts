import { 
  ContactInfo, 
  TechnologyItem, 
  ServiceOffering, 
  ArsenalHighlight 
} from '../types/portfolio';

export const contactInfo: ContactInfo = {
  fullName: 'Om Dohe',
  heroDisplay: 'OM',
  role: 'Web Technologies Specialist & Full-Stack Builder',
  canonicalUrl: 'https://omdohe.dev/',
  email: 'omdohe3174@gmail.com',
  phone: '+91 92261 16816',
  phoneDisplay: '+91 92261 16816',
  linkedIn: 'https://www.linkedin.com/in/om-dohe-947435369',
  whatsAppNumber: '919226116816',
  whatsAppPreFill: 'Hi Om, I checked out your portfolio and would like to discuss a project.',
};

export const heroBadges = [
  'Active / Available for hire',
  'Web Technologies Specialist ✦ Full-Stack Builder',
];

export const heroBioParagraphs = [
  'I have extensive hands-on tech experience across modern web technologies, and I specialize in engineering high-performance websites & web apps tailored specifically for your businesses / startups and custom personal portfolios.',
  'Whether you need a sleek conversion-focused landing page, an interactive web application, or a scalable full-stack digital platform, I focus on clean architecture, fluid responsiveness, fast loading speeds, and modern design standards that leave a lasting impression.',
];

export const technologiesData: TechnologyItem[] = [
  {
    id: 'react-19',
    name: 'React 19',
    category: 'Frontend & UI',
    badge: 'Primary Frontend',
    isFeatured: true,
    status: 'Active in Production',
    description: 'Architecting responsive, high-performance web applications and SPAs with modern hooks, component composition, and smooth 60fps micro-interactions.',
    tags: ['React 19', 'Custom Hooks', 'SPAs & SSR', 'State Management'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend & UI',
    badge: 'Type Safety',
    status: 'Active in Production',
    description: 'Enforcing strict compile-time type integrity, scalable interfaces, and robust contract verification for error-free production codebases.',
    tags: ['Strict Typing', 'Interfaces', 'Generics', 'Zero Runtime Bugs'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & APIs',
    badge: 'Backend Architecture',
    isFeatured: true,
    status: 'Active in Production',
    description: 'Engineering high-throughput REST APIs, asynchronous microservices, serverless backends, and robust event-driven architectures.',
    tags: ['REST APIs', 'Express', 'Async I/O', 'Serverless'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database & Cloud',
    badge: 'Database & Auth',
    status: 'Active in Production',
    description: 'Relational PostgreSQL schema architecture, real-time subscriptions, secure Row-Level Security (RLS) policies, and edge auth flows.',
    tags: ['PostgreSQL', 'Auth & RLS', 'Real-time', 'Edge Functions'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages & Core',
    badge: 'Automation & APIs',
    status: 'Active in Production',
    description: 'Developing automated workflows, data transformation pipelines, backend endpoints, and rapid algorithmic scripting.',
    tags: ['Automation', 'APIs & Webhooks', 'Data Scripts', 'Algorithms'],
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'Languages & Core',
    badge: 'Core Scripting',
    status: 'Active in Production',
    description: 'Deep mastery of modern ECMAScript standards, asynchronous promise lifecycles, closures, Web APIs, and browser runtime performance.',
    tags: ['ES6+', 'Async / Await', 'DOM APIs', 'Event Loop'],
  },
  {
    id: 'css3-motion',
    name: 'CSS3 & Motion',
    category: 'Frontend & UI',
    badge: 'Styling & Polish',
    status: 'Active in Production',
    description: 'Designing fluid responsive layouts with CSS Grid, Flexbox, glassmorphic aesthetics, and hardware-accelerated fluid transitions.',
    tags: ['CSS Grid & Flexbox', 'Glassmorphism', 'Keyframes', 'Responsive'],
  },
  {
    id: 'html5-standards',
    name: 'HTML5 & Standards',
    category: 'Frontend & UI',
    badge: 'Core Structure',
    status: 'Active in Production',
    description: 'Crafting accessible (WCAG compliant), semantic structural markup primed for top Google SEO search indexing and fast Core Web Vitals.',
    tags: ['Semantic HTML', 'WCAG A11y', 'SEO Ready', 'Fast Vitals'],
  },
];

export const arsenalHighlights: ArsenalHighlight[] = [
  {
    title: '8+ Modern Technologies',
    description: 'Curated active stack delivering modern full-stack performance.',
  },
  {
    title: 'Strict Type Safety & OWASP',
    description: 'Compile-time type contracts and defensive security standards.',
  },
  {
    title: '60 FPS Fluid UI & Scalable Backends',
    description: 'Mobile-first compositor animations and high-throughput APIs.',
  },
];

export const servicesData: ServiceOffering[] = [
  {
    id: 'service-01',
    index: '01',
    title: 'Modern UI',
    domain: 'Frontend & Experience',
    badge: 'Frontend',
    description: 'Crafting visually captivating, responsive, and intuitive interfaces with smooth 60fps micro-interactions, clean typography, dark-mode elegance, and accessibility standards.',
    highlights: [
      'Fluid Responsive & Mobile-First Design',
      'Smooth 60 FPS Micro-Interactions',
      'Glassmorphic & Minimalist Polish',
      'Component-Driven Architecture',
    ],
  },
  {
    id: 'service-02',
    index: '02',
    title: 'Latest Tech Stack',
    domain: 'Cutting-Edge Toolchains',
    badge: 'Modern Stack',
    description: 'Leveraging modern frameworks, compilers, and developer ecosystems (React 19, TypeScript, Vite, Next.js) to guarantee peak performance, swift builds, and future-proof codebases.',
    highlights: [
      'React 19, TypeScript & Vite Tooling',
      'Next.js & High-Speed Bundling',
      'Modern State Management & Clean Code',
      'SEO-Optimized & Production Ready',
    ],
  },
  {
    id: 'service-03',
    index: '03',
    title: 'Professional Backend Architecture',
    domain: 'Scalable Systems',
    badge: 'Architecture',
    description: 'Architecting robust, maintainable server backends and clean domain-driven APIs designed for high throughput, seamless maintainability, and horizontal scalability.',
    highlights: [
      'Clean Modular REST & GraphQL APIs',
      'Event-Driven & Async I/O Processing',
      'Relational Database Modeling & Indexing',
      'In-Memory Caching & Performance Tuning',
    ],
  },
  {
    id: 'service-04',
    index: '04',
    title: 'Backend Security',
    domain: 'Defensive Engineering',
    badge: 'Security',
    description: 'Hardening APIs and servers against vulnerabilities with strict rate limiting, input sanitization, SQL/NoSQL injection prevention, and OWASP industry standards.',
    highlights: [
      'OWASP Top 10 Defensive Hardening',
      'Rate Limiting & DDoS Protection',
      'Strict CORS, CSRF & Security Headers',
      'Safe SQL/NoSQL Sanitized Queries',
    ],
  },
  {
    id: 'service-05',
    index: '05',
    title: 'Business Required Custom Software Apps',
    domain: 'Bespoke Solutions',
    badge: 'Custom Apps',
    description: 'Engineering purpose-built software applications, operations portals, and workflow automation systems built specifically around your unique business operations and bottlenecks.',
    highlights: [
      'Custom Admin & Operations Dashboards',
      'End-to-End Workflow Automations',
      'Tailored SaaS & Enterprise Portals',
      'Third-Party API & Tool Integrations',
    ],
  },
  {
    id: 'service-06',
    index: '06',
    title: 'Secured Authentication',
    domain: 'Identity & Access',
    badge: 'Auth & Access',
    description: 'Deploying zero-trust authentication mechanisms with encrypted token rotation, Row-Level Security (RLS), OAuth providers, and fine-grained role-based access controls.',
    highlights: [
      'JWT with Auto Refresh Token Rotation',
      'Row-Level Security (RLS) Database Rules',
      'OAuth 2.0 & Social Sign-In Integration',
      'Granular Role-Based Access (RBAC)',
    ],
  },
];

export const footerData = {
  quoteHeader: 'Thank You for Visiting',
  quote: "Thank you for taking the time to explore my digital portfolio. Let's collaborate and turn innovative ideas into extraordinary software.",
  copyrightOwner: 'OM DOHE — Web Technologies Specialist & Full-Stack Builder',
  copyrightYear: '2026',
};

