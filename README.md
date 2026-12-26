# Muhammad Bilal — Portfolio

Personal developer portfolio for **Muhammad Bilal**, a Senior Full-Stack JavaScript Engineer specializing in React, Next.js, Node.js, TypeScript, SaaS platforms, and AI-integrated interfaces.

**Repository:** [github.com/bilalnuman/portfolio](https://github.com/bilalnuman/portfolio)

---

## Overview

A modern, responsive single-page portfolio built with React, TypeScript, Vite, and Tailwind CSS. It highlights production SaaS projects, technical skills, career history, services, and direct contact options—featuring a dark navy-and-teal aesthetic with smooth scroll-reveal transitions and an interactive project showcase modal.

### Key Features

- **Responsive Navigation & Scroll Spy** — Fixed glassmorphic navigation bar with active section tracking, mobile drawer menu, and direct CV download.
- **Interactive Project Showcase Modal** — Browse all 8 shipped projects with sidebar thumbnails, multi-slide overviews, full-resolution preview captures, live site links, and keyboard navigation (`Escape`, `←`, `→`).
- **Career & Education Timeline** — Structured timeline covering roles at Digimark, Zweidevs, and Disruptive Effects alongside B.S. Software Engineering at GCUF.
- **Technical Toolkit** — Organized breakdown across Core, State & Data, UI & Styling, and Integrations & Craft.
- **Services & Remote Collaboration** — Overview of engineering capabilities including Full-Stack Engineering, AI-Integrated UIs, Performance & Accessibility, and component systems.
- **Direct Contact Hub** — One-click links for Email, LinkedIn, GitHub, and WhatsApp.
- **Accessibility & Motion Preferences** — Semantic landmarks, visible controls, image fallback handling, and `prefers-reduced-motion` support.

---

## Featured Projects

| Project | Summary | Core Stack | Live Link |
| :--- | :--- | :--- | :--- |
| **Watchlytics** | Multi-channel e-commerce & inventory SaaS across 6+ marketplaces with 240+ UI components and AI deal evaluation. | Next.js 15, React 19, TypeScript, TanStack Query, Firebase, Stripe | [watchlytics.io](https://watchlytics.io/) |
| **PlanEx** | Enterprise workforce & operations management SaaS covering HR, attendance, payroll, and project tracking. | Node.js, Next.js 16, React 19, TypeScript, Zustand, Radix UI | [planex-app.digimarkdevelopers.live](https://planex-app.digimarkdevelopers.live) |
| **Scintia Callflow** | Sales-facing portal of a multi-panel AI voice-agent SaaS with call analytics and billing workflows. | React.js, TypeScript, Redux Toolkit, RTK Query, Tailwind CSS | [sales.scintiacallflow.ai](https://sales.scintiacallflow.ai/) |
| **Digimark** | Generative AI development company website featuring an integrated RAG-based chat system. | Node.js, Next.js, React, TypeScript, RAG | [digimarkdevelopers.com](https://digimarkdevelopers.com/) |
| **Docsify** | AI-powered multi-format document translation app supporting PDF, DOCX, and TXT files. | Node.js, Next.js, React, TypeScript, AI Translation APIs | [docsify.io](https://docsify.io/) |
| **Mall Shark** | E-commerce marketplace connecting buyers and sellers with responsive reusable UI components. | Node.js, Next.js, React, TypeScript, Tailwind CSS | [mallshark.com](https://mallshark.com) |
| **Mycloudclo** | On-demand closet storage platform featuring subscriptions, metered usage, dunning, and VAT invoicing. | Next.js, React, TypeScript, Tailwind CSS | [mycloudclo.com](https://mycloudclo.com) |
| **Gnizzel** | Marketplace helping clinics connect with new patients via deals and last-minute booking slots. | Next.js, React, TypeScript, Tailwind CSS | [gnizzel.com](https://www.gnizzel.com/) |

---

## Tech Stack

- **Framework:** React 19, TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Typography:** Sora & DM Mono (Google Fonts)

---

## Project Structure

```text
├── public/
│   └── assets/
│       ├── bilal/               # Brand logo and project screenshots
│       └── resume/              # Downloadable PDF resume
├── src/
│   ├── components/
│   │   ├── About.tsx            # Bio, quick facts, and focus areas
│   │   ├── Contact.tsx          # Email, LinkedIn, GitHub, and WhatsApp links
│   │   ├── Footer.tsx           # Brand mark and footer details
│   │   ├── Hero.tsx             # Hero section, metrics strip, and TypeScript preview card
│   │   ├── Navbar.tsx           # Fixed navigation bar and mobile menu
│   │   ├── ProjectsModal.tsx    # Interactive project showcase modal
│   │   ├── RemoteWork.tsx       # Services and engineering strengths grid
│   │   ├── SelectedWork.tsx     # Featured project spotlight card
│   │   ├── TechnicalToolkit.tsx # Grouped skills matrix
│   │   └── WorkHistory.tsx      # Experience and education timeline
│   ├── data/
│   │   └── portfolio.ts         # Centralized profile, experience, and project data
│   ├── App.tsx                  # Root layout, scroll spy, and modal state
│   ├── index.css                # Theme variables, custom styles, and animations
│   └── main.tsx                 # Application entry point
├── index.html                   # HTML entry point and SEO/OpenGraph metadata
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/bilalnuman/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Runs the development server at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist/` and `server.js`) |

---

## Customization

All personal details, experience entries, education, and project definitions are centralized in `src/data/portfolio.ts`. Update that file—and replace assets inside `public/assets/bilal/` or `public/assets/resume/`—to adapt the portfolio content without modifying layout components.

---

## Contact

- **Email:** [bilal.kalri@gmail.com](mailto:bilal.kalri@gmail.com)
- **LinkedIn:** [linkedin.com/in/muhammad-bilal-mern](https://www.linkedin.com/in/muhammad-bilal-mern/)
- **GitHub:** [github.com/bilalnuman](https://github.com/bilalnuman)
- **WhatsApp:** [+92 314 1401358](https://wa.me/923141401358)

---

## License

© 2026 Muhammad Bilal. All rights reserved.
