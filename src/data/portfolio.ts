export const BASIC_INFO = {
  firstName: 'Muhammad',
  lastName: 'Adnan',
  fullName: 'Muhammad Adnan',
  phone: '+923457872616',
  email: 'adnanchauhdhary@gmail.com',
  githubLink: 'https://github.com/ch-dani',
  githubLinkText: 'github.com/ch-dani',
  linkedInLink: 'https://www.linkedin.com/in/muhammadadnan01',
  linkedInLinkText: 'linkedin.com/in/muhammadadnan01',
  whatsappLink: 'https://wa.me/923457872616',
  whatsappLinkText: '+92 345 787 2616',
  cvLink: '/assets/resume/Muhammad_Adnan_Resume.pdf',
  logoSrc: '/assets/logos/logo-bg-tr.png',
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
    jobTitle: 'Senior Full Stack Engineer',
    company: 'Delcargo',
    city: 'Remote - Delaware, Usa',
    from: '2026',
    to: 'present',
    history:
      'Currently working on a production-level SaaS inventory system handling inbound shipments from US couriers like FedEx, Amazon, and USPS. The system manages end-to-end warehouse operations including receiving stock, barcode scanning, and real-time inventory updates across multiple tenants. Built from scratch with focus on scalable architecture, third-party API integrations, and high-volume data workflows. This project strengthened my experience in designing and managing large-scale, real-world SaaS systems in production.',
    tags: [
      'LARAVEL',
      'ANGULAR',
      'REST APIS',
      'TAILWIND CSS',
      'Jobs & Queues',
      'Real-Time Broadcasting',
      'Multi-Tenant SaaS',
      'Barcode Scanning',
      'Dashboard & Analytics',
    ],
  },
  {
    jobTitle: 'Senior Full Stack Developer',
    company: 'Red Blue Geo',
    city: 'Remote, Ireland',
    from: '2025',
    to: '2026',
    history:
      'Worked remotely with a European team as a Full Stack Developer on an AI-powered SaaS app where users can chat with their documents (similar to Google NotebookLM). Handled both frontend and backend development, building features and improving overall product experience under tight deadlines. This role strengthened my ability to work independently in a remote, fast-paced, and international team environment.',
    tags: ['LARAVEL', 'ANGULAR', 'REST APIS', 'OPTIMIZATION', 'Dashboard & Analytics'],
  },
  {
    jobTitle: 'Senior Backend Developer',
    company: 'K9 Technologies',
    city: 'Lahore, Pakistan',
    from: '2023',
    to: '2025',
    history:
      'At K9 Technologies, I worked on a large-scale warehouse and inventory management system used in Australia. Built automation workflows using Laravel jobs and queues, including email processing, file parsing, and real-time notifications. Worked with AWS services like S3, EC2, DynamoDB, and GraphQL, along with deployment and infrastructure management. Also integrated Stripe and Xero for billing and accounting, gaining strong experience in scalable, production-level systems.',
    tags: [
      'LARAVEL',
      'ANGULAR',
      'AWS',
      'REST APIS',
      'JOBS & QUEUES',
      'DYNAMO DB',
      'PAYMENT GATEWAYS',
      'XERO INTEGRATION',
      'GRAPH QL',
      'DB OPTIMIZATION',
      'Dashboard & Analytics',
      'HANDLING LARGE DATABASE',
    ],
  },
  {
    jobTitle: 'Full Stack Developer',
    company: 'Coding Pixel',
    city: 'Lahore, Pakistan',
    from: '2022',
    to: '2023',
    history:
      'At Coding Pixel, I worked on advanced Laravel and Vue.js applications with focus on third-party API integrations and complex requirements. Implemented jobs, queues, payment gateways, and webhooks, while also contributing to frontend features in Vue.js. Worked in a team using Asana, followed tight deadlines, and operated in a Linux environment. This role strengthened my skills in building scalable systems and handling real-world development challenges.',
    tags: ['PHP', 'LARAVEL', 'LARAVEL BLADE', 'VUE.JS', 'APIS', 'JOBS & QUEUES', 'UBUNTU'],
  },
  {
    jobTitle: 'PHP/Laravel Developer',
    company: 'App Dev Zone',
    city: 'Lahore, Pakistan',
    from: '2020',
    to: '2022',
    history:
      'Started as a web development intern, learning HTML, CSS, Bootstrap, JavaScript, Core PHP, and Laravel through hands-on training. Worked on small tasks, bug fixes, and feature updates in existing projects, gradually moving to small and medium-level applications. Later joined a company in Lahore where I worked on multiple web projects like blogs, news, and tool-based systems. Also handled deployment and client requirements, which helped me grow into a more confident Laravel developer.',
    tags: ['PHP', 'HTML', 'CSS', 'BOOTSTRAP', 'JAVASCRIPT', 'JQUERY', 'LARAVEL', 'CPANEL'],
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
    }
  | {
      type: 'video';
      label: string;
      title: string;
      videoUrl: string;
    };

export interface PortfolioProject {
  id: number;
  title: string;
  stack: string[];
  category: string;
  accentColor: string;
  thumbnail: string;
  slides: ProjectSlide[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    title: 'SaaS Warehousing & Logistics Platform',
    stack: ['Laravel', 'Horizon', 'Stripe', 'MySQL', 'Redis', 'AWS SQS', 'AWS S3', 'DynamoDB', 'Ionic'],
    category: 'Backend · API',
    accentColor: '#1DE9B6',
    thumbnail:
      'https://res.cloudinary.com/dpctarwul/image/upload/v1779618976/performance_management_orgc8r.png',
    slides: [
      {
        type: 'text',
        label: 'Overview',
        title: 'Overview',
        paragraphs: [
          'The Warehousing & Logistics Management System is a tenant-based software platform built to streamline day-to-day warehouse and transport operations for logistics businesses. The system is currently running in production and is actively used by ColdXpress Logistics to manage large-scale warehousing, delivery, and customer operations efficiently.',
          'The platform is designed to reduce manual coordination and simplify operational workflows across warehousing, transportation, and customer management. Customers can submit purchase orders directly through the system or via email integrations, allowing warehouse and logistics teams to process incoming operations quickly and accurately. Once sale orders are created, delivery consignments are automatically generated and assigned for dispatch.',
          'A dedicated mobile application is provided to drivers, allowing them to receive assigned consignments, follow delivery instructions, and complete runs efficiently. The system is optimized around delivery zones and predefined delivery runs, helping drivers follow the most efficient routes while reducing operational costs, travel time, and delays. This structured logistics workflow helps improve delivery performance and operational visibility across the organization.',
          'The warehousing side of the platform is supported through a specialized warehouse scanning application used by operational staff to receive inventory, scan goods, and allocate stock into appropriate storage locations such as chilled or frozen areas based on product requirements. The platform also includes detailed reporting for both customers and drivers, including stock movement visibility, driver performance tracking, profit monitoring, and incident or damage claims management.',
          'The system additionally handles customer billing and service charging by generating invoices for logistics, warehousing, and storage services provided throughout operations. Each customer operates with a dedicated rate card configured according to negotiated pricing structures and business requirements, allowing the platform to support flexible commercial operations while maintaining accurate financial processing.',
        ],
      },
      {
        type: 'screenshot',
        label: 'Overview',
        title: 'Overview Diagram',
        imageUrl:
          'https://res.cloudinary.com/dpctarwul/image/upload/v1779621758/overview_coldx_jsu5pe.png',
      },
      {
        type: 'video',
        label: 'Video Tutorial',
        title: 'Introduction',
        videoUrl: 'https://res.cloudinary.com/dpctarwul/video/upload/v1779624098/xdock_short_yml1wv.mov',
      },
      {
        type: 'video',
        label: 'Video Tutorial',
        title: 'Multiple Leg Consignment Form',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779622884/create_multileg_consignment_loazhr.mov',
      },
    ],
  },
  {
    id: 2,
    title: 'Delcargo Website',
    stack: ['Laravel', 'Horizon', 'Redis', 'Vue'],
    category: 'Backend · DevOps',
    accentColor: '#06B6D4',
    thumbnail:
      'https://res.cloudinary.com/dpctarwul/image/upload/v1779625989/Screenshot_2026-05-24_at_5.26.23_PM_sbrgtd.png',
    slides: [
      {
        type: 'text',
        label: 'Overview',
        title: 'Overview',
        paragraphs: [
          'The DelCargo website is a modern and professionally designed business website developed to showcase the company’s warehousing and logistics services in a clean, engaging, and visually appealing way. Unlike a management system, the primary goal of this project is to build a strong digital presence that helps attract potential customers and clearly present the company’s services and operational capabilities.',
          'The website focuses heavily on user experience, smooth navigation, and elegant visual presentation. Light animations, responsive layouts, and carefully structured sections are used throughout the platform to create a professional and polished feel without making the interface overwhelming. The design is intentionally kept clean and performance-oriented to ensure visitors can quickly access information across all devices.',
          'Developed using Angular, the platform is fully responsive, optimized for speed, and designed to deliver fast loading times and smooth interactions. The website effectively highlights the company’s warehousing operations, logistics services, storage capabilities, and business strengths while maintaining a modern and trustworthy brand identity.',
          'Overall, the project serves as a professional digital showcase for the company, helping improve customer engagement, online visibility, and service presentation through a modern web experience.',
        ],
      },
      {
        type: 'screenshot',
        label: 'Overview',
        title: 'Overview',
        imageUrl:
          'https://res.cloudinary.com/dpctarwul/image/upload/v1779625989/Screenshot_2026-05-24_at_5.26.23_PM_sbrgtd.png',
      },
      {
        type: 'video',
        label: 'Overview',
        title: 'Landing Page',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779674220/delcargo_website_qstwfl.mp4',
      },
      {
        type: 'video',
        label: 'ContactUs Page',
        title: 'Contact Us Page',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779673546/contactus_ydqz9i.mov',
      },
    ],
  },
  {
    id: 3,
    title: 'Buying Groups & Inventory Management System',
    stack: ['Laravel', 'Passport', 'Angular', 'Docker'],
    category: 'Full-Stack · Auth',
    accentColor: '#8B5CF6',
    thumbnail:
      'https://res.cloudinary.com/dpctarwul/image/upload/v1779709432/Screenshot_2026-05-25_at_4.43.23_PM_xraltr.png',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Buying Groups & Inventory Management System',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'A multi-tenant SaaS platform designed to streamline the complete inventory lifecycle for buying groups, warehousing teams, and administrative operations. The system is built around a centralized workflow where buyers commit inventory, warehouses process and manage stock, and administrators oversee the entire operational flow through advanced controls, reporting, and financial management.',
              'The platform consists of three dedicated portals, each tailored for a specific operational role:',
            ],
          },
          {
            heading: 'Admin & Staff Portal',
            paragraphs: [
              'The administrative portal serves as the core management center of the platform. It enables teams to manage deals, commitments, inventory, customers, payments, reporting, and operational workflows from a single system. Administrators can monitor stock movement across warehouses, resolve inventory issues, manage damaged or missing items, and coordinate release operations for customer shipments.',
              'The portal also provides detailed reporting and financial visibility to ensure smooth day-to-day operations and efficient inventory control across multiple buying groups.',
            ],
          },
          {
            heading: 'Buyer Portal',
            paragraphs: [
              'The buyer portal allows buying groups to manage their inventory commitments and warehouse operations with full transparency. Buyers can create commitments, ship inventory to assigned warehouse locations, track inbound shipments, manage returns, and monitor stock status in real time.',
              'When damaged inventory is identified during warehouse receiving, the platform supports a structured revised-offer workflow where updated pricing can be proposed to the buyer. Buyers can then accept or reject the revised offer directly within the system.',
              'The portal also includes wallet and payment management features, allowing buyers to:',
            ],
            bullets: [
              'Track balances and transactions',
              'Request payouts',
              'Monitor payments and financial activity',
              'Access support and operational updates',
            ],
          },
          {
            heading: 'Warehousing Portal',
            paragraphs: [
              "The warehousing portal is optimized for operational efficiency and inventory accuracy. Upon receiving shipments, warehouse staff inspect, open, and scan every individual item inside each box before inventory is added to the associated buying group's stock.",
              'If damaged or missing items are detected during receiving, those items are automatically placed into an “Awaiting Action” workflow for further review and decision-making by administrators and buyers.',
              'The warehouse team also manages order fulfillment operations, including:',
            ],
            bullets: [
              'Picking inventory',
              'Packing shipments',
              'Releasing customer orders',
              'Shipping outbound stock',
            ],
            afterParagraphs: [
              'To further streamline fulfillment, the system includes an advanced pre-packing and boxing workflow. Warehouse teams can prepare and organize inventory into predefined boxes before release orders are created, significantly reducing fulfillment time and improving shipping efficiency once orders are placed.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Multi-tenant SaaS architecture',
              'Dedicated portals for Admin, Buyers, and Warehousing Teams',
              'End-to-end inventory lifecycle management',
              'Real-time shipment and inventory tracking',
              'Barcode-based receiving and stock processing',
              'Damaged inventory handling with revised pricing workflows',
              'Wallet, payout, and transaction management',
              'Advanced warehouse packing and boxing workflows',
            ],
          },
          {
            paragraphs: [
              'The platform was designed to simplify complex warehouse and buying-group operations while improving transparency, inventory accuracy, and operational speed across the entire supply chain.',
            ],
          },
        ],
      },
      {
        type: 'video',
        label: 'Admin & Staff Portal',
        title: 'Admin & Staff Portal',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779697597/admin-portal_gm92ln.mp4',
      },
      {
        type: 'video',
        label: 'Buyer Portal',
        title: 'Buyer Portal',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779697597/buyer-portal_gm92ln.mp4',
      },
      {
        type: 'video',
        label: 'Warehousing Portal',
        title: 'Warehousing Portal',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779697597/warehousing-portal_gm92ln.mp4',
      },
    ],
  },
  {
    id: 4,
    title: 'Talk To Documents',
    stack: ['Angular', 'PostgreSQL', 'Bootstrap', 'AI Chatbot', 'Docker'],
    category: 'Full-Stack',
    accentColor: '#F59E0B',
    thumbnail:
      'https://res.cloudinary.com/dpctarwul/image/upload/v1779711334/Screenshot_2026-05-25_at_5.15.04_PM_mznh6h.png',
    slides: [
      {
        type: 'sections',
        label: 'Overview',
        title: 'Talk To Documents',
        sections: [
          {
            heading: 'Project Overview',
            paragraphs: [
              'An AI-powered multi-tenant SaaS platform designed to transform the way users interact with documents through conversational AI. The system enables users to upload documents and communicate with them naturally using an intelligent chatbot integrated with Large Language Models (LLMs).',
              'Users can ask questions, request summaries, perform analysis, and retrieve insights directly from their uploaded files, making research and document understanding significantly faster and more efficient.',
            ],
          },
          {
            heading: 'AI Chat & Document Intelligence',
            paragraphs: [
              'The platform includes a context-aware AI chatbot that generates responses based on the content of associated documents. Whenever files are uploaded, they are processed and connected with AI models, allowing users to interact with their data in a conversational and research-focused environment.',
              'Users can perform various AI-assisted tasks including:',
            ],
            bullets: [
              'Asking questions from uploaded documents',
              'Generating summaries and explanations',
              'Performing document analysis and research',
              'Extracting important insights and information',
              'Maintaining contextual conversations across chats',
            ],
          },
          {
            heading: 'Project & Chat Management',
            paragraphs: [
              'The system is structured around projects and chats to help users organize research and conversations efficiently. Each project can contain multiple chats, and every chat may have its own dedicated files and discussion context.',
              'Users can:',
            ],
            bullets: [
              'Create unlimited projects',
              'Manage multiple AI chats within projects',
              'Associate files with specific conversations',
              'Save notes and important responses',
              'Organize research content in a structured workflow',
            ],
          },
          {
            heading: 'Tenant & AI Model Management',
            paragraphs: [
              'As a tenant-based SaaS platform, organizations have complete control over their workspace, users, AI configurations, and analytics.',
              'Tenant administrators can:',
            ],
            bullets: [
              'Manage users and workspace access',
              'Monitor AI token consumption and usage',
              'View analytics and activity reports',
              'Configure AI settings and integrations',
              'Add and manage their own LLM models and API keys',
            ],
            afterParagraphs: [
              'This flexibility allows organizations to use their preferred AI providers while maintaining full control over scalability, costs, and AI infrastructure.',
            ],
          },
          {
            heading: 'Key Highlights',
            bullets: [
              'Multi-tenant AI SaaS architecture',
              'AI-powered conversational chatbot',
              'Document-based question answering',
              'Research and analysis focused workflows',
              'Project and multi-chat organization system',
              'File association with contextual conversations',
              'Notes and content saving capabilities',
              'Token usage monitoring and analytics',
              'User and tenant management',
              'Custom LLM model integration support',
              'Scalable and responsive system design',
            ],
          },
        ],
      },
      {
        type: 'video',
        label: 'Results',
        title: 'Introduction',
        videoUrl:
          'https://res.cloudinary.com/dpctarwul/video/upload/v1779709816/Talk_To_docs_z9mkvm.mov',
      },
    ],
  },
];

export const FEATURED_OVERVIEW_IMAGE =
  'https://res.cloudinary.com/dpctarwul/image/upload/v1779621758/overview_coldx_jsu5pe.png';
