import { BASIC_INFO } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up grid lg:grid-cols-5 gap-16 items-start">
          <div className="lg:col-span-3">
            <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;01. about</p>
            <h2 className="text-4xl font-bold mb-6 text-text">The developer behind the code</h2>

            <div className="space-y-4 text-sub text-[15px] leading-relaxed">
              <p>
                I&apos;m a full-stack developer from Lahore, Pakistan with over 5 years of hands-on
                experience building and scaling web applications. My foundation is Laravel —
                specifically designing service-oriented, maintainable backend systems that teams
                can confidently work in and ship from.
              </p>
              <p>
                I&apos;ve built SaaS platforms from zero — handling multi-tenancy, background job
                processing, REST API design, and AWS infrastructure. On the frontend, I work in
                Angular to deliver clean, responsive interfaces that connect seamlessly with robust
                APIs.
              </p>
              <p>
                I&apos;ve worked remotely and I understand what it takes to collaborate
                async-first: clear written communication, self-directed delivery, and reliable
                execution across timezones. I&apos;m actively looking for remote roles with teams
                in any timezone.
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

              <a
                href={BASIC_INFO.cvLink}
                download
                target="_blank"
                rel="noopener noreferrer"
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
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Download CV
              </a>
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
                    <div className="text-xs text-muted font-mono">UTC+5 · PKT</div>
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
                    <div className="text-sm font-medium text-text">Remote-ready</div>
                    <div className="text-xs text-muted font-mono">Async-first workflow</div>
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
                    <div className="text-sm font-medium text-text">Timezone overlap</div>
                    <div className="text-xs text-muted font-mono">
                      Comfortable with any timezone
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xs font-mono text-muted uppercase tracking-widest mb-4">
                Languages
              </h3>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-sub">English</span>
                    <span className="text-teal font-mono text-xs">Professional</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-teal rounded-full w-[78%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-sub">Urdu</span>
                    <span className="text-amber font-mono text-xs">Native</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-amber rounded-full w-full" />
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
