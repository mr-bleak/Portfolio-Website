# Om Dohe — Personal Portfolio & Engineering Architecture

Official portfolio website of **Om Dohe** — *Web Technologies Specialist & Full-Stack Builder*.

Engineered with a high-performance, mobile-first, zero-lag architecture strictly adhering to modern Android 60/120 FPS optimization directives, OWASP defense-in-depth security hardening, and exact portfolio specifications.

---

## 🚀 Architectural & Engineering Highlights

### 1. Zero-Lag 60 FPS Mobile & Android Optimization
- **Hardware-Accelerated Compositor Animations:** Micro-interactions animate exclusively via `transform` and `opacity` with GPU layer promotion (`transform: translateZ(0)`).
- **Mobile Backdrop-Filter Ban:** Heavy CSS `backdrop-filter: blur(...)` drops frames on mobile Mali and Adreno GPUs. On viewports `< 768px`, navigation and modals use opaque high-contrast dark surfaces (`rgba(17, 21, 34, 0.98)`). Subtle blur is enabled strictly on desktop viewports (`>= 768px`).
- **Ergonomic Bottom Navigation:** Thumb-reach navigation bar anchored in the bottom 40% of the screen for modern Android viewports with safe-area insets (`env(safe-area-inset-bottom)`).
- **Zero Layout Shifts (CLS = 0):** Hero portrait image has explicit dimensions (`width={380}`, `height={506}`), fixed aspect ratio, and `fetchpriority="high"` with `<link rel="preload">`.
- **Motion Accessibility:** Strict `@media (prefers-reduced-motion: reduce)` overrides to protect user accessibility and battery life.
- **Touch Responsiveness:** `touch-action: manipulation;` eliminating 300ms mobile tap delays with a minimum 44px × 44px hit-target size.

### 2. Defensive Security & OWASP Top 10 Hardening
- **Fastify Backend Engine:** Sub-millisecond cold starts, strict payload limits (1MB), and low memory overhead.
- **Input Sanitization & Schema Validation:** Strict Zod schema (`ContactMessageSchema`) verifying length, format, and whitelisted fields.
- **Sliding-Window Rate Limiting:** Public inquiry endpoint `/api/contact` is restricted to 5 requests per 15 minutes per IP to prevent DoS attacks.
- **Comprehensive HTTP Security Headers:** Powered by `@fastify/helmet`:
  - `Content-Security-Policy (CSP)`
  - `Strict-Transport-Security (HSTS)`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- **Standard API Envelope:** Uniform JSON response envelopes (`{ success: true, data: ... }` / `{ success: false, error: ... }`).

---

## 📁 Project Directory Structure

```
Portfolio_Website2/
├── package.json               # Full-stack dependencies and NPM scripts
├── tsconfig.json              # Strict client TypeScript configuration
├── tsconfig.node.json         # Vite tooling TypeScript configuration
├── tsconfig.server.json       # NodeNext backend TypeScript configuration
├── vite.config.ts             # Vite bundler configuration with /api proxy & code splitting
├── tailwind.config.js         # Mobile-first utility theme & safe-area configurations
├── postcss.config.js          # Tailwind & Autoprefixer plugin configuration
├── index.html                 # Semantic HTML entry with SEO, metadata, and preloads
├── public/
│   ├── om-dohe.jpg            # Professional portrait of Om Dohe
│   ├── favicon.svg            # Minimalist vector brand icon
│   └── robots.txt             # Search crawler directives and sitemap reference
├── server/                    # Backend API & Production Server (Fastify + TypeScript)
│   ├── index.ts               # Fastify server entry, security headers, static serving
│   ├── config.ts              # Port, host, environment, and CORS whitelisting
│   ├── schemas/
│   │   └── contact.schema.ts  # Zod schema for inquiry payload validation
│   └── routes/
│       └── contact.ts         # Rate-limited /api/contact and /api/health endpoints
└── src/                       # Frontend Application (React 19 + TypeScript + Tailwind)
    ├── main.tsx               # Client entry point
    ├── App.tsx                # Layout composition & mobile navigation wrapper
    ├── index.css              # Custom utility styles, glassmorphism rules & safe areas
    ├── types/
    │   └── portfolio.ts       # Type contracts for technologies, services, and profile
    ├── data/
    │   └── portfolioData.ts   # Exact portfolio content (Om Dohe specifications)
    └── components/
        ├── Navbar.tsx         # Desktop sticky header with active section tracking
        ├── MobileBottomNav.tsx# Android thumb-zone bottom navigation bar
        ├── HeroSection.tsx    # "Me" section with badges, bio, and portrait card
        ├── TechnologiesSection.tsx # Category filter, 8 active tech cards & arsenal
        ├── ServicesSection.tsx# 6 Core business deliverable offerings
        ├── ContactSection.tsx # Direct channels (WhatsApp, Phone, Email, LinkedIn)
        ├── ContactForm.tsx    # Interactive Zod-validated contact inquiry form
        └── Footer.tsx         # Closing quote, navigation links, and copyright
```

---

## 🛠️ Step-by-Step Terminal Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
To run both the Vite client dev server (`http://localhost:3000`) and the Fastify backend server (`http://localhost:5000`) concurrently:
```bash
npm run dev
```
- Client runs on: `http://localhost:3000` (automatically proxies `/api/*` to `:5000`)
- Backend runs on: `http://localhost:5000`

### 3. Build for Production
Compiles the React frontend into `dist/` and the Fastify server into `dist-server/`:
```bash
npm run build
```

### 4. Run Production Server
Starts the high-performance Fastify server which serves the static production build and handles the API endpoints:
```bash
npm start
```
The application will be live at: `http://127.0.0.1:5000`

---

## 🔒 Verification & Testing Commands

### Test Backend Health Endpoint:
```bash
curl http://127.0.0.1:5000/api/health
```

### Test Contact Inquiry (Valid Payload):
```bash
curl -X POST http://127.0.0.1:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Alex Morgan","email":"alex@example.com","message":"Hello Om, I would like to discuss a project.","platform":"web"}'
```

### Test Input Validation & Defense-in-Depth (Invalid Payload):
```bash
curl -X POST http://127.0.0.1:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"A","email":"invalid","message":"short"}'
```

---

## 👤 Profile & Contact Summary
- **Name:** Om Dohe
- **Role:** Web Technologies Specialist & Full-Stack Builder
- **Canonical URL:** [https://omdohe.dev/](https://omdohe.dev/)
- **Phone:** +91 92261 16816
- **Email:** omdohe3174@gmail.com
- **LinkedIn:** [linkedin.com/in/om-dohe-947435369](https://www.linkedin.com/in/om-dohe-947435369)
- **WhatsApp:** Direct pre-filled message via `wa.me/919226116816`

