interface HeroProps {
  onOpenProjects: () => void;
}

export default function Hero({ onOpenProjects }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen grid-bg flex items-center overflow-hidden"
    >
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="status-dot" />
              <span className="text-xs font-mono text-teal tracking-widest uppercase">
                Available for remote work
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-4 text-text">
              Muhammad
              <br />
              <span className="text-teal teal-glow">Adnan</span>
              <span className="cursor-blink" aria-hidden="true" />
            </h1>

            <p className="text-xl font-light text-sub mb-2 leading-relaxed">
              Laravel &amp; Full-Stack Developer
            </p>

            <p className="text-sub text-base leading-relaxed mb-8 max-w-lg">
              5+ years building production SaaS systems with service-oriented architecture,
              background queues, and REST APIs. Based in Pakistan — working with teams in Europe
              &amp; USA.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                onClick={onOpenProjects}
                className="btn-primary whitespace-nowrap"
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                View my work
              </a>
              <a href="#contact" className="btn-ghost whitespace-nowrap">
                Get in touch
              </a>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-text tabular-nums">5+</div>
                <div className="text-xs text-muted font-mono mt-1">years experience</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-text tabular-nums">20+</div>
                <div className="text-xs text-muted font-mono mt-1">projects shipped</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-text tabular-nums">3</div>
                <div className="text-xs text-muted font-mono mt-1">SaaS systems built</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-teal">Remote</div>
                <div className="text-xs text-muted font-mono mt-1">ready</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface">
                <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
                <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
                <span className="ml-2 text-xs font-mono text-muted">UserService.php</span>
              </div>

              <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-teal">namespace</span>{' '}
                  <span className="text-sub">App\Services;</span>
                  {'\n\n'}
                  <span className="text-teal">class</span>{' '}
                  <span className="text-amber">UserService</span> {'{'}
                  {'\n  '}
                  <span className="text-teal">public function</span>{' '}
                  <span className="text-text">__construct</span>(
                  {'\n    '}
                  <span className="text-teal">private</span>{' '}
                  <span className="text-amber">UserRepository</span>{' '}
                  <span className="text-sub">$repo</span>,
                  {'\n    '}
                  <span className="text-teal">private</span>{' '}
                  <span className="text-amber">MailService</span>{'   '}
                  <span className="text-sub">$mail</span>,
                  {'\n    '}
                  <span className="text-teal">private</span>{' '}
                  <span className="text-amber">CacheService</span>{'  '}
                  <span className="text-sub">$cache</span>,
                  {'\n  '}
                  ) {'{}'}
                  {'\n\n  '}
                  <span className="text-teal">public function</span>{' '}
                  <span className="text-text">register</span>(
                  <span className="text-amber">RegisterDTO</span>{' '}
                  <span className="text-sub">$dto</span>):{' '}
                  <span className="text-amber">User</span> {'{'}
                  {'\n    '}
                  <span className="text-sub">$user</span> ={' '}
                  <span className="text-sub">$this</span>-&gt;
                  <span className="text-sub">repo</span>-&gt;
                  <span className="text-text">create</span>(
                  <span className="text-sub">$dto</span>);
                  {'\n    '}
                  <span className="text-sub">$this</span>-&gt;
                  <span className="text-sub">mail</span>-&gt;
                  <span className="text-text">sendWelcome</span>(
                  <span className="text-sub">$user</span>);
                  {'\n    '}
                  <span className="text-sub">$this</span>-&gt;
                  <span className="text-sub">cache</span>-&gt;
                  <span className="text-text">warm</span>(
                  <span className="text-sub">$user</span>);
                  {'\n    '}
                  <span className="text-teal">return</span>{' '}
                  <span className="text-sub">$user</span>;
                  {'\n  }'}
                  {'\n}'}
                </code>
              </pre>
            </div>

            <div className="flex gap-3 mt-4 justify-end">
              <div className="skill-badge">
                <span className="text-teal">✓</span> Service pattern
              </div>
              <div className="skill-badge">
                <span className="text-teal">✓</span> Clean architecture
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted z-10">
        <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-border to-transparent" />
      </div>
    </section>
  );
}
