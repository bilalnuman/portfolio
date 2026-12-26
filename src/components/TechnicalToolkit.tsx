interface ToolkitGroup {
  title: string;
  subtitle: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  skills: string[];
  icon: 'backend' | 'frontend' | 'cloud' | 'architecture';
}

const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    title: 'Core',
    subtitle: 'Full-stack JavaScript',
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    icon: 'backend',
    skills: [
      'Node.js',
      'Express.js',
      'NestJS',
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3/SCSS',
    ],
  },
  {
    title: 'State & Data',
    subtitle: 'Queries & forms',
    iconBg: 'rgba(245,166,35,0.1)',
    iconBorder: '1px solid rgba(245,166,35,0.2)',
    iconColor: '#F5A623',
    icon: 'frontend',
    skills: [
      'Redux Toolkit',
      'RTK Query',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
    ],
  },
  {
    title: 'UI & Styling',
    subtitle: 'Design systems',
    iconBg: 'rgba(107,122,153,0.15)',
    iconBorder: '1px solid rgba(107,122,153,0.2)',
    iconColor: '#A8B2CB',
    icon: 'cloud',
    skills: [
      'Tailwind CSS',
      'Material UI',
      'Radix UI',
      'shadcn/ui',
      'HeroUI',
      'Framer Motion',
    ],
  },
  {
    title: 'Integrations & Craft',
    subtitle: 'APIs & quality',
    iconBg: 'rgba(0,168,130,0.1)',
    iconBorder: '1px solid rgba(0,168,130,0.2)',
    iconColor: '#00D4AA',
    icon: 'architecture',
    skills: [
      'REST APIs',
      'AI / LLM APIs',
      'Stripe',
      'Firebase',
      'Recharts',
      'Axios',
      'Responsive Design',
      'WCAG Accessibility',
      'Performance',
      'SSR / SSG',
      'Figma-to-Code',
    ],
  },
];

function ToolkitIcon({ type, color }: { type: ToolkitGroup['icon']; color: string }) {
  if (type === 'backend') {
    return (
      <svg width="18" height="18" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M5 12l4-4m-4 4l4 4M19 12l-4-4m4 4l-4 4" />
      </svg>
    );
  }
  if (type === 'frontend') {
    return (
      <svg width="18" height="18" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9l3 3-3 3M13 15h3" />
      </svg>
    );
  }
  if (type === 'cloud') {
    return (
      <svg width="18" height="18" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
    </svg>
  );
}

export default function TechnicalToolkit() {
  return (
    <section id="skills" className="py-24 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-14">
          <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;02. skills</p>
          <h2 className="text-4xl font-bold text-text">The stack I reach for</h2>
          <p className="text-sub mt-3 max-w-xl mx-auto text-[15px]">
            Production-tested tools for building scalable SaaS dashboards, design systems, and
            AI-integrated interfaces.
          </p>
        </div>

        <div className="fade-up grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOLKIT_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-card border border-border rounded-xl p-6 card-glow transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: group.iconBg, border: group.iconBorder }}
                >
                  <ToolkitIcon type={group.icon} color={group.iconColor} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text">{group.title}</div>
                  <div className="text-xs text-muted font-mono">{group.subtitle}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
