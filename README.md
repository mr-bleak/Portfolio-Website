# Om Dohe — Portfolio Website

Personal portfolio of **Om Dohe** — *Web Developer*, offering fast responsive websites, personal portfolios, full-stack web applications, **Passive Website Security Audits**, and **Technical SEO Optimization**.

---

## Project Structure

```
Portfolio_Website2/
├── index.html                           # SEO metadata, WebP preload & portrait favicon
├── package.json                         # Dependencies and build/dev scripts
├── postcss.config.js                    # PostCSS & Tailwind configuration
├── tailwind.config.js                   # Tailwind content and responsive breakpoints
├── tsconfig.json                        # Strict client TypeScript configuration
├── tsconfig.node.json                   # Vite tooling TypeScript configuration
├── tsconfig.server.json                 # NodeNext server TypeScript configuration
├── vite.config.ts                       # Vite bundler, /api proxy & vendor chunking
├── public/
│   ├── om-dohe.webp                     # Optimized 30 KB WebP hero portrait
│   ├── om-dohe.jpg                      # Optimized 57 KB fallback portrait
│   ├── favicon.png                      # 64x64 portrait favicon
│   ├── apple-touch-icon.png             # 180x180 touch icon
│   └── robots.txt                       # Search engine crawler policy
├── server/                              # Hardened Fastify backend & static server
│   ├── index.ts                         # Fastify bootstrap, static cache & error handler
│   ├── config/
│   │   └── env.ts                       # Environment, host & CORS allowlist config
│   ├── middleware/
│   │   └── security.ts                  # Helmet CSP, HSTS, Permissions-Policy, CORS & rate limit
│   └── routes/
│       └── health.ts                    # Minimal /api/health endpoint
└── src/                                 # React 19 + TypeScript frontend
    ├── main.tsx                         # Application entry point
    ├── App.tsx                          # Page layout and background/click effect layers
    ├── styles/
    │   └── global.css                   # Archival retro palette, buttons & scroll reveal
    ├── types/
    │   └── portfolio.ts                 # TypeScript interfaces
    ├── data/
    │   └── portfolio.ts                 # Portfolio content, services & contact details
    ├── hooks/
    │   └── useScrollReveal.ts           # Native IntersectionObserver reveal hook
    └── components/
        ├── effects/
        │   ├── MovingGridBackground.tsx # 35x35 moving grid background canvas
        │   └── CrackersBurst.tsx        # Button-click firecracker burst canvas
        ├── layout/
        │   ├── Navbar.tsx               # Minimal header (Favicon, Om Dohe, Web Developer, Contact me)
        │   └── Footer.tsx               # Footer navigation, copyright & back-to-top
        └── sections/
            ├── HeroSection.tsx          # Profile introduction & portrait card
            ├── ServicesSection.tsx      # 6 service cards & Security/SEO audit promotion
            └── ContactSection.tsx       # Direct WhatsApp, Email, Phone & LinkedIn cards
```

---

## Commands

- **Install dependencies:** `npm install`
- **Run local dev server (Frontend `:3000` + Backend `:5000`):** `npm run dev`
- **Build for production:** `npm run build`
- **Run production server:** `npm start`
