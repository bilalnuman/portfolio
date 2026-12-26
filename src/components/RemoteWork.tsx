interface RemoteAttr {
  title: string;
  description: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  path: string;
}

const REMOTE_ATTRS: RemoteAttr[] = [
  {
    title: 'Full Stack Engineering',
    description:
      'I build end-to-end products from accessible, high-craft interfaces down to resilient backends — covering auth, relational data modeling, async workers, and cloud deployment.',
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  },
  {
    title: 'AI-Integrated UIs',
    description:
      'Interfaces built around LLM, voice-agent, RAG chat, and document-AI APIs — the frontend layer that makes AI usable in production SaaS products.',
    iconBg: 'rgba(245,166,35,0.1)',
    iconBorder: '1px solid rgba(245,166,35,0.2)',
    iconColor: '#F5A623',
    path: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Performance & Accessibility',
    description:
      'Fast, WCAG-aligned, cross-browser apps with code splitting, lazy loading, SSR/SSG, and Core Web Vitals built in from the start.',
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Async-first communicator',
    description:
      'I document decisions, write clear PR descriptions, and communicate proactively across remote international teams.',
    iconBg: 'rgba(107,122,153,0.15)',
    iconBorder: '1px solid rgba(107,122,153,0.2)',
    iconColor: '#A8B2CB',
    path: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  {
    title: 'Component systems',
    description:
      'Scalable, reusable, type-safe UI libraries built with Tailwind CSS, Radix UI, shadcn/ui, Material UI, and HeroUI.',
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
  {
    title: 'Timezone overlap',
    description:
      'Based in Lahore (PKT, UTC+5) with reliable overlap for UK, EU, and global remote teams — open to remote roles and select freelance work.',
    iconBg: 'rgba(245,166,35,0.1)',
    iconBorder: '1px solid rgba(245,166,35,0.2)',
    iconColor: '#F5A623',
    path: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
];

export default function RemoteWork() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-14">
          <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;05. what i do</p>
          <h2 className="text-4xl font-bold text-text">Full-stack, done properly</h2>
          <p className="text-sub mt-3 max-w-xl mx-auto text-[15px]">
            End-to-end engineering from resilient APIs and backends to fast, accessible interfaces
            for modern product teams.
          </p>
        </div>

        <div className="fade-up grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REMOTE_ATTRS.map((attr) => (
            <div
              key={attr.title}
              className="bg-card border border-border rounded-xl p-6 card-glow transition-all duration-300"
            >
              <div
                className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center"
                style={{ background: attr.iconBg, border: attr.iconBorder }}
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke={attr.iconColor}
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d={attr.path} />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-text mb-2">{attr.title}</h3>
              <p className="text-sub text-sm leading-relaxed">{attr.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
