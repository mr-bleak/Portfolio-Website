import {
  ContactInfo,
  TechnologyItem,
  ServiceOffering,
  AuditPromotion,
} from '../types/portfolio';

export const contactInfo: ContactInfo = {
  fullName: 'Om Dohe',
  role: 'Web Technologies Specialist & Full-Stack Builder',
  canonicalUrl: 'https://omdohe.dev/',
  email: 'omdohe3174@gmail.com',
  phone: '+91 92261 16816',
  phoneDisplay: '+91 92261 16816',
  linkedIn: 'https://www.linkedin.com/in/om-dohe-947435369',
  whatsAppNumber: '919226116816',
  whatsAppPreFill: 'Hi Om, I checked out your portfolio and would like to discuss a project or website audit.',
};

export const heroBioParagraphs = [
  'I build fast, responsive, and secure websites and full-stack web applications for businesses, startups, and personal brands.',
  'Alongside end-to-end development, I help clients safeguard their web presence and grow organic traffic through Passive Website Security Audits and Technical SEO Optimization.',
];

export const technologiesData: TechnologyItem[] = [
  {
    id: 'react-19',
    name: 'React 19',
    category: 'Frontend & UI',
    role: 'Frontend Framework',
    description: 'Responsive single-page applications built with clean component architecture and smooth UI transitions.',
    tags: ['Hooks', 'Component Architecture', 'SPAs'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend & UI',
    role: 'Type Safety',
    description: 'Strict compile-time type contracts and modular interfaces for reliable, maintainable production code.',
    tags: ['Strict Typing', 'Interfaces', 'Generics'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & APIs',
    role: 'Backend Runtime',
    description: 'High-throughput REST APIs, asynchronous services, and clean server-side business logic.',
    tags: ['REST APIs', 'Async I/O', 'Microservices'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database & Cloud',
    role: 'Database & Auth',
    description: 'Relational PostgreSQL modeling, authentication workflows, and Row-Level Security (RLS) access rules.',
    tags: ['PostgreSQL', 'RLS Policies', 'Auth'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages & Core',
    role: 'Automation & Tooling',
    description: 'Automated security/SEO inspection scripts, data processing workflows, and backend utilities.',
    tags: ['Automation', 'APIs', 'Scripting'],
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'Languages & Core',
    role: 'Core Language',
    description: 'Modern ECMAScript execution, asynchronous flows, Web APIs, and client runtime optimization.',
    tags: ['ES6+', 'Web APIs', 'Performance'],
  },
  {
    id: 'css3-motion',
    name: 'CSS3 & Tailwind',
    category: 'Frontend & UI',
    role: 'Styling & Layout',
    description: 'Mobile-first responsive layouts, Grid and Flexbox systems, and GPU-composited animations.',
    tags: ['Grid & Flexbox', 'Responsive UI', '60fps Motion'],
  },
  {
    id: 'html5-standards',
    name: 'HTML5 & SEO Markup',
    category: 'Frontend & UI',
    role: 'Semantics & Indexing',
    description: 'Accessible semantic markup structured for search engine crawlability and strong Core Web Vitals.',
    tags: ['Semantic HTML', 'WCAG A11y', 'Technical SEO'],
  },
];

export const servicesData: ServiceOffering[] = [
  {
    id: 'service-security-audit',
    title: 'Passive Website Security Audits',
    category: 'Security Audit',
    featured: true,
    description:
      'Non-intrusive assessment of your live website to uncover exposed HTTP headers, weak CSP/CORS rules, SSL/TLS gaps, and public security risks with zero downtime.',
    highlights: [
      'Non-intrusive passive inspection (zero disruption)',
      'Security header, CSP, CORS & TLS/HTTPS review',
      'Public exposure & OWASP baseline findings',
      'Clear remediation checklist for your dev team',
    ],
  },
  {
    id: 'service-seo-optimization',
    title: 'SEO & Performance Optimization',
    category: 'SEO & Growth',
    featured: true,
    description:
      'Technical SEO tuning, semantic HTML structure, metadata optimization, and Core Web Vitals improvements to strengthen Google rankings and attract qualified clients.',
    highlights: [
      'Technical SEO audit & crawlability fixes',
      'Core Web Vitals & mobile speed optimization',
      'Structured meta, Open Graph & canonical setup',
      'Search-intent landing page structure',
    ],
  },
  {
    id: 'service-ui',
    title: 'Modern UI & Frontend Engineering',
    category: 'Frontend',
    description:
      'Clean, conversion-focused interfaces built with React 19 and TypeScript, tailored for clarity, accessibility, and fast performance across desktop and Android.',
    highlights: [
      'Mobile-first responsive layouts',
      'Accessible, component-driven React architecture',
      'Fast asset loading and zero layout shift',
      'Refined typography and intuitive navigation',
    ],
  },
  {
    id: 'service-backend',
    title: 'Backend & API Architecture',
    category: 'Architecture',
    description:
      'Reliable server-side systems and modular APIs designed for clean maintainability, low latency, and predictable scaling.',
    highlights: [
      'Modular REST APIs with strict schema validation',
      'PostgreSQL schema design & query indexing',
      'Asynchronous processing & caching patterns',
      'Clean error handling & observability',
    ],
  },
  {
    id: 'service-auth-security',
    title: 'Backend Hardening & Auth',
    category: 'Security',
    description:
      'Defensive backend engineering implementing rate limiting, input sanitization, OWASP Top 10 protections, and role-based access control.',
    highlights: [
      'OWASP Top 10 defensive controls',
      'Rate limiting, CORS & Helmet security headers',
      'Row-Level Security (RLS) & JWT rotation',
      'Input sanitization against injection flaws',
    ],
  },
  {
    id: 'service-custom-apps',
    title: 'Custom Business Software',
    category: 'Custom Apps',
    description:
      'Purpose-built web applications, internal admin dashboards, and workflow automation systems engineered around your exact business processes.',
    highlights: [
      'Custom operations & client portals',
      'End-to-end workflow automation',
      'Third-party API & service integrations',
      'Maintainable TypeScript codebases',
    ],
  },
];

export const auditPromotionData: AuditPromotion = {
  eyebrow: 'Client Growth & Protection',
  title: 'Passive Website Security Audit & SEO Review',
  description:
    'Already running a business website? Identify silent security gaps and search-ranking bottlenecks before they cost you traffic or client trust—assessed passively with zero impact on your live site.',
  deliverables: [
    'HTTP Security Headers, CSP, CORS & SSL/TLS Posture',
    'Publicly Exposed Misconfigurations & Leak Checks',
    'Technical SEO, Metadata, Crawlability & Core Web Vitals',
  ],
  ctaWhatsAppText:
    'Hi Om, I would like to request a Passive Website Security Audit and SEO review for my website.',
};

export const footerData = {
  brandTitle: 'Om Dohe',
  brandSubtitle: 'Web Technologies Specialist & Full-Stack Builder',
  copyrightYear: '2026',
};
