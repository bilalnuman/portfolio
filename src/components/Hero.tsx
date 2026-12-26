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
                Available for Full-Stack roles · Remote &amp; Lahore
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-4 text-text">
              Muhammad
              <br />
              <span className="text-teal teal-glow">Bilal</span>
              <span className="cursor-blink" aria-hidden="true" />
            </h1>

            <p className="text-xl font-light text-sub mb-2 leading-relaxed">
              Senior Full-Stack JavaScript Engineer
            </p>

            <p className="text-sub text-base leading-relaxed mb-8 max-w-lg">
              5+ years crafting scalable, accessible, high-performance interfaces in Node.js,
              React, Next.js &amp; TypeScript — including AI-integrated product UIs.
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
                <div className="text-2xl font-bold text-text tabular-nums">10+</div>
                <div className="text-xs text-muted font-mono mt-1">products shipped</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-text tabular-nums">6+</div>
                <div className="text-xs text-muted font-mono mt-1">marketplace integrations</div>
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
                <span className="ml-2 text-xs font-mono text-muted">ProjectService.ts</span>
              </div>

              <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-teal">import</span> {'{ '}
                  <span className="text-amber">QueryClient</span>
                  {' } '}
                  <span className="text-teal">from</span>{' '}
                  <span className="text-sub">&apos;@tanstack/react-query&apos;</span>;
                  {'\n\n'}
                  <span className="text-teal">export class</span>{' '}
                  <span className="text-amber">SaaSPlatform</span> {'{'}
                  {'\n  '}
                  <span className="text-teal">constructor</span>(
                  {'\n    '}
                  <span className="text-teal">private readonly</span>{' '}
                  <span className="text-sub">api</span>:{' '}
                  <span className="text-amber">ApiClient</span>,
                  {'\n    '}
                  <span className="text-teal">private readonly</span>{' '}
                  <span className="text-sub">ai</span>:{' '}
                  <span className="text-amber">VoiceAgentSDK</span>,
                  {'\n    '}
                  <span className="text-teal">private readonly</span>{' '}
                  <span className="text-sub">cache</span>:{' '}
                  <span className="text-amber">QueryClient</span>,
                  {'\n  '}
                  ) {'{}'}
                  {'\n\n  '}
                  <span className="text-teal">async</span>{' '}
                  <span className="text-text">shipFeature</span>(
                  <span className="text-sub">spec</span>:{' '}
                  <span className="text-amber">ProductSpec</span>):{' '}
                  <span className="text-amber">Promise</span>&lt;
                  <span className="text-amber">Release</span>&gt; {'{'}
                  {'\n    '}
                  <span className="text-teal">const</span>{' '}
                  <span className="text-sub">data</span> ={' '}
                  <span className="text-teal">await</span>{' '}
                  <span className="text-sub">this</span>.<span className="text-sub">api</span>.
                  <span className="text-text">sync</span>(<span className="text-sub">spec</span>);
                  {'\n    '}
                  <span className="text-teal">await</span>{' '}
                  <span className="text-sub">this</span>.<span className="text-sub">ai</span>.
                  <span className="text-text">evaluate</span>(<span className="text-sub">data</span>);
                  {'\n    '}
                  <span className="text-sub">this</span>.<span className="text-sub">cache</span>.
                  <span className="text-text">invalidateQueries</span>();
                  {'\n    '}
                  <span className="text-teal">return</span>{' '}
                  <span className="text-sub">data</span>;
                  {'\n  }'}
                  {'\n}'}
                </code>
              </pre>
            </div>

            <div className="flex gap-3 mt-4 justify-end">
              <div className="skill-badge">
                <span className="text-teal">✓</span> Type-safe architecture
              </div>
              <div className="skill-badge">
                <span className="text-teal">✓</span> AI-integrated UIs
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
