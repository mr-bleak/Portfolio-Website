import {
  ContactInfo,
  ServiceOffering,
  AuditPromotion,
} from '../types/portfolio';

export const contactInfo: ContactInfo = {
  fullName: 'Om Dohe',
  role: 'Web Developer',
  canonicalUrl: 'https://om.dohetechnologies.com/',
  email: 'omdohe3174@gmail.com',
  phone: '+91 92261 16816',
  phoneDisplay: '+91 92261 16816',
  linkedIn: 'https://www.linkedin.com/in/om-dohe-947435369',
  whatsAppNumber: '919226116816',
  whatsAppPreFill: 'Hi Om, I visited your portfolio and would like to discuss a website project or audit.',
};

export const heroBioParagraphs = [
  'I design and engineer fast, responsive websites, custom web applications, and personal portfolios tailored for businesses, startups, and professionals.',
  'Beyond building from scratch, I help website owners safeguard their live platforms and grow search traffic through Passive Website Security Audits and Technical SEO Optimization.',
];

export const servicesData: ServiceOffering[] = [
  {
    id: 'service-business-websites',
    title: 'Business & Startup Websites',
    category: 'Websites',
    description:
      'Conversion-focused websites and landing pages engineered for speed, mobile responsiveness, and clear brand credibility that turns visitors into inquiries.',
    highlights: [
      'Custom layout tailored to your brand & goals',
      'Mobile-first speed across Android & desktop',
      'Clear structure built to convert client traffic',
    ],
  },
  {
    id: 'service-portfolios',
    title: 'Personal Portfolio Websites',
    category: 'Portfolios',
    description:
      'Clean, distinctive personal websites crafted for founders, specialists, and professionals who want to present their expertise and contact options effortlessly.',
    highlights: [
      'Minimal, uncluttered editorial presentation',
      'Instant WhatsApp, Email & LinkedIn contact flows',
      'Lightweight pages with fast initial load',
    ],
  },
  {
    id: 'service-webapps',
    title: 'Full-Stack Web Applications',
    category: 'Web Apps',
    description:
      'Complete frontend interfaces and backend systems built with React, TypeScript, Node.js, and PostgreSQL for dashboards, client portals, and custom workflows.',
    highlights: [
      'Responsive UI paired with structured REST APIs',
      'Reliable database modeling & authentication',
      'Purpose-built features for business operations',
    ],
  },
  {
    id: 'service-hardening',
    title: 'UI Modernization & Hardening',
    category: 'Engineering',
    description:
      'Upgrading slow or outdated sites into smooth, modern interfaces while protecting forms, APIs, and headers against common web vulnerabilities.',
    highlights: [
      'Smooth 60fps UI polish & mobile ergonomics',
      'Strict input validation, CORS & rate limiting',
      'Clean, maintainable TypeScript codebases',
    ],
  },
  {
    id: 'service-security-audit',
    title: 'Passive Website Security Audits',
    category: 'Security Audit',
    featured: true,
    description:
      'A safe, non-intrusive inspection of your live website to uncover weak HTTP headers, CSP/CORS misconfigurations, SSL/TLS gaps, and exposed risks with zero downtime.',
    highlights: [
      '100% passive assessment safe for live sites',
      'Security header, CSP, CORS & HTTPS check',
      'Clear, prioritized remediation checklist',
    ],
  },
  {
    id: 'service-seo-optimization',
    title: 'SEO & Speed Optimization',
    category: 'SEO & Growth',
    featured: true,
    description:
      'Technical SEO and Core Web Vitals improvements that make your website easier for Google to index, faster to load on mobile, and stronger at attracting clients.',
    highlights: [
      'Semantic HTML, canonical & Open Graph setup',
      'Core Web Vitals & mobile speed tuning',
      'Search-friendly structure for organic growth',
    ],
  },
];

export const auditPromotionData: AuditPromotion = {
  eyebrow: 'Website Audit & SEO Review',
  title: 'Request a Passive Website Security Audit & SEO Review',
  description:
    'Share your website URL for a non-intrusive inspection covering security headers, TLS/HTTPS configuration, public exposure risks, and technical SEO improvements—with zero impact on your live traffic.',
  deliverables: [
    'Security Headers, CSP, CORS & TLS Posture',
    'Non-Intrusive Public Exposure & Risk Check',
    'Technical SEO, Metadata & Speed Review',
  ],
  ctaWhatsAppText:
    'Hi Om, I would like to request a Passive Website Security Audit and SEO review for my website.',
};

export const footerData = {
  greetingTitle: 'Thanks for stopping by — let’s build something fast, clean & secure.',
  greetingSubtitle:
    'Whether you need a new business website, custom web app, or a passive security & SEO review for your existing site, reach out anytime.',
  brandTitle: 'Om Dohe',
  brandSubtitle: 'Web Developer',
  copyrightYear: '2026',
  serviceSummaries: [
    {
      title: 'Business & Startup Websites',
      summary: 'Custom, mobile-first websites engineered to convert visitors into clients.',
    },
    {
      title: 'Personal Portfolio Websites',
      summary: 'Clean digital profiles crafted to present your work and contact channels clearly.',
    },
    {
      title: 'Full-Stack Web Applications',
      summary: 'Complete React, Node.js, and PostgreSQL apps built around your daily workflows.',
    },
    {
      title: 'UI Modernization & Hardening',
      summary: 'Upgrading slow interfaces while securing forms, headers, and backend APIs.',
    },
    {
      title: 'Passive Website Security Audits',
      summary: 'Non-intrusive live site checks uncovering header, TLS, and exposure gaps safely.',
    },
    {
      title: 'SEO & Speed Optimization',
      summary: 'Technical SEO and Core Web Vitals tuning for stronger rankings and faster loads.',
    },
  ],
};
