import {
  ContactInfo,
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
