export const BASIC_INFO = {
  firstName: 'Muhammad',
  lastName: 'Bilal',
  fullName: 'Muhammad Bilal',
  phone: '+923141401358',
  email: 'bilal.kalri@gmail.com',
  githubLink: 'https://github.com/bilalnuman',
  githubLinkText: 'github.com/bilalnuman',
  linkedInLink: 'https://www.linkedin.com/in/muhammad-bilal-mern/',
  linkedInLinkText: 'linkedin.com/in/muhammad-bilal-mern',
  whatsappLink: 'https://wa.me/923141401358',
  whatsappLinkText: '+92 314 1401358',
  cvLink: '/assets/resume/muhammad-bilal.pdf',
  logoSrc: '/assets/bilal/logo.png',
};

export interface WorkHistoryItem {
  jobTitle: string;
  company: string;
  city: string;
  from: string;
  to: string;
  history: string;
  tags: string[];
}

export const WORK_HISTORY: WorkHistoryItem[] = [
  {
    jobTitle: 'Senior Full-Stack',
    company: 'Digimark',
    city: 'Lahore, Pakistan (On-site)',
    from: '2024',
    to: 'Present',
    history:
      'Architect and ship end-to-end SaaS platforms for international clients across Next.js, React, TypeScript, and Node.js, spanning an AI voice-agent product and an enterprise operations suite with RBAC, analytics pipelines, API integrations, and scalable UI systems.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'RBAC',
      'AI Voice Agents',
      'Analytics Pipelines',
      'Design Systems',
    ],
  },
  {
    jobTitle: 'Frontend Engineer',
    company: 'Zweidevs',
    city: 'Lahore, Pakistan',
    from: '2023',
    to: '2024',
    history:
      'Built scalable frontends for SaaS products with React, Next.js, and TypeScript — owning UI architecture, state management, and REST/AI API integration. Engineered complex, data-heavy interfaces: dashboards, marketplace integrations, and analytics views using Redux Toolkit, RTK Query, and TanStack Query.',
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'TanStack Query',
      'REST / AI APIs',
      'SaaS Dashboards',
    ],
  },
  {
    jobTitle: 'Frontend Developer',
    company: 'Disruptive Effects',
    city: 'Lahore, Pakistan',
    from: '2021',
    to: '2023',
    history:
      'Built and shipped production web applications with React, Next.js, and TypeScript — developing responsive, reusable component libraries and cross-browser-compatible, accessible interfaces, and optimizing frontend performance.',
    tags: [
      'React',
      'Next.js',
      'TypeScript',
      'Component Libraries',
      'Accessibility',
      'Performance Optimization',
    ],
  },
  {
    jobTitle: 'B.S. Software Engineering',
    company: 'Government College University Faisalabad (GCUF)',
    city: 'Faisalabad, Pakistan',
    from: '2016',
    to: '2020',
    history: 'Graduated with a focus on web systems and human-computer interaction.',
    tags: ['Software Engineering', 'Web Systems', 'Human-Computer Interaction'],
  },
];

export interface StructuredSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  afterParagraphs?: string[];
}

export type ProjectSlide =
  | {
      type: 'text';
      label: string;
      title: string;
      paragraphs: string[];
    }
  | {
      type: 'sections';
      label: string;
      title: string;
      sections: StructuredSection[];
    }
  | {
      type: 'screenshot';
      label: string;
      title: string;
      imageUrl: string;
    };

export interface PortfolioProject {
  id: number;
  title: string;
  company?: string;
  blurb: string;
  stack: string[];
  category: string;
  accentColor: string;
  thumbnail: string;
  liveUrl?: string;
  slides: ProjectSlide[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    title: 'Watchlytics',
    company: 'Zweidevs',
    blurb: 'Multi-channel e-commerce & inventory management SaaS.',
    stack: [
      'Node.js',
      'Next.js 15',
      'React 19',
      'TypeScript',
      'TanStack Query',
      'Tailwind CSS',
      'HeroUI',
      'Firebase',
      'Stripe',
    ],
    category: 'Featured · SaaS',
    accentColor: '#1DE9B6',
    thumbnail: '/assets/bilal/watchlytics.jpg',
    liveUrl: 'https://watchlytics.io/',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Watchlytics',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'A production-grade SaaS dashboard unifying inventory management, market-intelligence (price monitoring, movement analytics, AI-powered deal evaluation, priority alerts), sales & shipping, and financial reporting across 6+ marketplaces — eBay, Shopify, WooCommerce, Chrono24, Bezel, and Facebook.',
              'Built the frontend end-to-end: 240+ components, real-time notifications, Stripe checkout, and rich analytics.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Multi-channel sync across eBay, Shopify, WooCommerce, Chrono24, Bezel, and Facebook',
              '240+ reusable, type-safe UI components',
              'Market intelligence with price monitoring and AI-powered deal evaluation',
              'Real-time notifications powered by Firebase',
              'Stripe checkout and subscription billing flows',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Dashboard Preview',
        imageUrl: '/assets/bilal/watchlytics.jpg',
      },
    ],
  },
  {
    id: 2,
    title: 'PlanEx',
    company: 'Digimark',
    blurb: 'Enterprise workforce & operations management SaaS.',
    stack: [
      'Node.js',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Zustand',
      'React Query',
      'Tailwind CSS',
      'Radix UI',
      'Axios',
    ],
    category: 'Featured · Enterprise SaaS',
    accentColor: '#06B6D4',
    thumbnail: '/assets/bilal/planex.png',
    liveUrl: 'https://planex-app.digimarkdevelopers.live',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'PlanEx',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'A multi-module enterprise platform unifying fragmented departmental tools — employee management (onboarding/offboarding, activity logs), project & delivery tracking, HR/attendance and leave, and payroll/expense/billing with financial dashboards.',
              'Delivered 30+ reusable, type-safe components enabling end-to-end employee lifecycle management, real-time attendance/expense/payroll views, and Excel-based reporting in a responsive, accessible UI.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Employee onboarding/offboarding and activity logs',
              'Project and delivery tracking modules',
              'HR, attendance, and leave management workflows',
              'Payroll, expense, and billing with financial dashboards',
              'Excel-based reporting in an accessible Next.js 16 & React 19 UI',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Platform Preview',
        imageUrl: '/assets/bilal/planex.png',
      },
    ],
  },
  {
    id: 3,
    title: 'Scintia Callflow',
    company: 'Digimark',
    blurb: 'AI voice-agent SaaS platform with sales dashboard.',
    stack: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'React Router',
      'Tailwind CSS',
    ],
    category: 'Featured · AI SaaS',
    accentColor: '#8B5CF6',
    thumbnail: '/assets/bilal/scintia-callflow.png',
    liveUrl: 'https://sales.scintiacallflow.ai/',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Scintia Callflow',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'Built the sales-facing portal of a multi-panel AI voice-agent SaaS, delivering dashboards, subscription plan/billing management, call-log workflows, and call analytics tailored to sales teams.',
              'Integrated REST and AI voice-agent APIs for authentication, billing, and real-time call analytics with a responsive, intuitive interface.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Sales-facing dashboard for a multi-panel AI voice-agent platform',
              'Subscription plan and billing management flows',
              'Call-log workflows and real-time call analytics',
              'REST and AI voice-agent API integration via RTK Query',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Sales Dashboard Preview',
        imageUrl: '/assets/bilal/scintia-callflow.png',
      },
    ],
  },
  {
    id: 5,
    title: 'Docsify',
    company: 'Zweidevs',
    blurb: 'AI-powered multi-format document translation app.',
    stack: [
      'Node.js',
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'AI Translation APIs',
    ],
    category: 'Featured · Document AI',
    accentColor: '#1DE9B6',
    thumbnail: '/assets/bilal/docsify.png',
    liveUrl: 'https://docsify.io/',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Docsify',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'An AI-powered web app that translates documents across formats — PDF, DOCX, and TXT — into multiple languages.',
              'Built the responsive frontend with file-upload workflows, dynamic rendering of translation results, and a clean, guided UI, integrating third-party AI translation APIs with format-aware upload and result-rendering pipelines.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Supports PDF, DOCX, and TXT document translation',
              'Format-aware upload and result-rendering pipelines',
              'Third-party AI translation API integrations',
              'Clean, guided, responsive workflow',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'App Preview',
        imageUrl: '/assets/bilal/docsify.png',
      },
    ],
  },
  {
    id: 6,
    title: 'Mall Shark',
    company: 'Disruptive Effects',
    blurb: 'Multi-vendor e-commerce marketplace connecting small businesses and shoppers.',
    stack: ['Node.js', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    category: 'E-Commerce Marketplace',
    accentColor: '#06B6D4',
    thumbnail: '/assets/bilal/mallshark.png',
    liveUrl: 'https://mallshark.com',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Mall Shark',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'Mall Shark is a multi-vendor U.S. e-commerce marketplace connecting shoppers with hundreds of small businesses and independent merchants in one unified platform. It spans categories including fashion, electronics, home goods, and year-round curated deals.',
              'The platform pairs AI-powered product search and discovery with a unified multi-vendor cart, supporting traditional online payments alongside crypto-friendly checkout options. Built responsive interfaces and reusable UI components focused on delivering a fast, seamless shopping and selling experience.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Multi-vendor marketplace ecosystem built for small businesses and independent sellers',
              'AI-driven product search and discovery across diverse shopping categories',
              'Unified multi-vendor cart and streamlined checkout supporting cards, PayPal, and crypto',
              'Dedicated merchant storefronts with listings, analytics, and order-tracking workflows',
              'Responsive, reusable React & Next.js component library tailored for cross-device shopping',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Marketplace Preview',
        imageUrl: '/assets/bilal/mallshark.png',
      },
    ],
  },
  {
    id: 7,
    title: 'Mycloudclo',
    blurb: 'On-demand wardrobe & closet storage platform with digital cataloging.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    category: 'Consumer SaaS',
    accentColor: '#8B5CF6',
    thumbnail: '/assets/bilal/mycloudclo.png',
    liveUrl: 'https://mycloudclo.com',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Mycloudclo',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'CloudClo (Mycloudclo) is an on-demand wardrobe and seasonal clothing storage platform serving Greater Boston, managed entirely from phone or web. Users scan and catalog their garments, schedule doorstep pickups, store clothing in a climate-controlled (72°F), 24/7 video-monitored, fully insured facility, and request items back in as little as 48 hours.',
              'The platform supports flexible monthly, seasonal (3-month / 6-month), and annual plans. Built the frontend for subscriptions, metered usage tracking, dunning, and VAT invoicing flows.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Digital closet photo cataloging to track every stored garment across mobile and web',
              'Doorstep pickup scheduling and on-demand delivery returns within 48 hours',
              'Flexible subscription plans (monthly, 3-month, 6-month seasonal, and annual)',
              'Frontend architecture for subscriptions, metered usage, dunning, and VAT invoicing',
              'Secure garment care positioning covering climate-controlled (72°F), insured storage',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Platform Preview',
        imageUrl: '/assets/bilal/mycloudclo.png',
      },
    ],
  },
  {
    id: 8,
    title: 'Gnizzel',
    blurb: 'Dental marketplace connecting clinics with patients for bookings and deals.',
    stack: ['Node.js', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    category: 'Healthcare Marketplace',
    accentColor: '#F59E0B',
    thumbnail: '/assets/bilal/gnizzel.png',
    liveUrl: 'https://www.gnizzel.com/',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Gnizzel',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'Gnizzel is a digital health-tech marketplace designed to streamline dental clinic scheduling and connect practices directly with new patients seeking oral care. Clinics can organize their calendars, publish open and last-minute or cancelled appointment slots, and offer promotional deals to fill unused chair time.',
              'Patients can quickly discover nearby dental clinics, compare available slots and offers, and book appointments with minimal friction. Built responsive, accessible booking interfaces and reusable UI components to keep the scheduling experience fast and intuitive for both clinics and patients.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Two-sided dental marketplace connecting patients directly with local clinics',
              'Calendar organization with support for routine and last-minute cancelled slots',
              'Promotional deals and offers helping clinics attract new patients',
              'Streamlined, accessible patient booking flows across mobile and desktop',
              'Reusable React & Next.js UI components backed by Node.js APIs',
            ],
          },
        ],
      },
      {
        type: 'screenshot',
        label: 'Preview',
        title: 'Marketplace Preview',
        imageUrl: '/assets/bilal/gnizzel.png',
      },
    ],
  },
];

export const FEATURED_OVERVIEW_IMAGE = '/assets/bilal/watchlytics.jpg';
