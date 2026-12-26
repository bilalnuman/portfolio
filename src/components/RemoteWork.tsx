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
    title: 'Async-first communicator',
    description:
      'I document decisions, write clear PR descriptions, and update progress proactively — so you always know where things stand without a meeting.',
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  },
  {
    title: 'Timezone overlap',
    description:
      "PKT (UTC+5) gives 4–5 hrs morning overlap with UK/EU and partial overlap with Australia. I'm flexible to shift my hours around your team's core time.",
    iconBg: 'rgba(245,166,35,0.1)',
    iconBorder: '1px solid rgba(245,166,35,0.2)',
    iconColor: '#F5A623',
    path: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Self-directed delivery',
    description:
      "I break down tasks, manage my own deadlines, and flag blockers early. Remote work demands ownership — I've been doing it without hand-holding.",
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Clean, readable code',
    description:
      'I write code for the next developer, not just for today. Service patterns, proper naming, and inline documentation mean onboarding is painless.',
    iconBg: 'rgba(107,122,153,0.15)',
    iconBorder: '1px solid rgba(107,122,153,0.2)',
    iconColor: '#A8B2CB',
    path: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  },
  {
    title: 'Fast onboarding',
    description:
      "I've joined projects mid-flight and contributed within the first week. Reading existing codebases and adapting to team conventions is a skill I've actively built.",
    iconBg: 'rgba(0,212,170,0.1)',
    iconBorder: '1px solid rgba(0,212,170,0.2)',
    iconColor: '#00D4AA',
    path: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Team-oriented',
    description:
      "I've used Slack, Jira, Notion, GitHub Projects, and Trello across distributed teams. Tools change — the discipline of staying aligned doesn't.",
    iconBg: 'rgba(245,166,35,0.1)',
    iconBorder: '1px solid rgba(245,166,35,0.2)',
    iconColor: '#F5A623',
    path: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
];

export default function RemoteWork() {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up text-center mb-14">
          <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;05. remote work</p>
          <h2 className="text-4xl font-bold text-text">Built for remote teams</h2>
          <p className="text-sub mt-3 max-w-xl mx-auto text-[15px]">
            What hiring managers in Europe and Australia actually care about.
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
