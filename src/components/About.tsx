import { BASIC_INFO } from '../data/portfolio';

interface AboutProps {
  onOpenResume: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up grid lg:grid-cols-5 gap-16 items-start">
          <div className="lg:col-span-3">
            <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;01. about</p>
            <h2 className="text-4xl font-bold mb-6 text-text">Senior Full-Stack who ships</h2>

            <div className="space-y-4 text-sub text-[15px] leading-relaxed">
              <p>
                I build end-to-end products from accessible, high-craft interfaces down to
                resilient backends — covering auth, relational data modeling, async workers, and
                cloud deployment, with a focus on voice agents, LLM tools, and document-AI systems.
              </p>
              <p>
                Over 5+ years working with international teams and agencies like Digimark,
                Zweidevs, and Disruptive Effects, I&apos;ve delivered multi-tenant SaaS platforms,
                AI-powered dashboards, and multi-channel marketplace integrations in Node.js,
                React, Next.js, and TypeScript.
              </p>
              <p>
                I&apos;m remote-first and thrive across distributed teams — owning component
                systems, frontend performance, accessibility (WCAG), and reliable delivery from
                Figma to production.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={`mailto:${BASIC_INFO.email}`}
                className="btn-primary text-sm py-3 px-6 whitespace-nowrap"
              >
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M3 8l9 6 9-6M3 8v10a1 1 0 001 1h16a1 1 0 001-1V8M3 8l9-5 9 5" />
                </svg>
                Email me
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="btn-ghost text-sm py-3 px-6 whitespace-nowrap"
              >
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                View CV
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-5">
                Quick facts
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center shrink-0">
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#00D4AA"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text">Lahore, Pakistan</div>
                    <div className="text-xs text-muted font-mono">UTC+5 · Remote</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center shrink-0">
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#00D4AA"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text">Remote-first</div>
                    <div className="text-xs text-muted font-mono">Component systems &amp; SaaS</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center shrink-0">
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="#F5A623"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text">B.S. Software Engineering</div>
                    <div className="text-xs text-muted font-mono">GCUF · 2016 – 2020</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-4">
                Focus areas
              </h3>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-sub">React · Next.js · TypeScript</span>
                    <span className="text-teal font-mono text-xs">Core</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-teal rounded-full w-[95%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-sub">Node.js · AI &amp; LLM Integrations</span>
                    <span className="text-amber font-mono text-xs">Full-Stack</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-amber rounded-full w-[88%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
