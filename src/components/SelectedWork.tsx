import { useState } from 'react';
import { BASIC_INFO, FEATURED_OVERVIEW_IMAGE } from '../data/portfolio';

interface SelectedWorkProps {
  onOpenProjects: () => void;
}

const FEATURED_STACK = ['Laravel 11', 'Angular 17', 'AWS SQS', 'Redis', 'MySQL', 'Sanctum'];

export default function SelectedWork({ onOpenProjects }: SelectedWorkProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up mb-14">
          <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;03. projects</p>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="text-4xl font-bold text-text">Selected work</h2>
            <a
              href={BASIC_INFO.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-sm py-2.5 px-5 whitespace-nowrap"
            >
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub profile
            </a>
          </div>
        </div>

        <div className="space-y-8">
          <div className="fade-up bg-card border border-border rounded-2xl overflow-hidden card-glow transition-all duration-300">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="tag tag-teal">Featured project</span>
                    <span className="tag tag-gray">SaaS</span>
                  </div>

                  <h3 className="text-2xl font-bold text-text mb-3">
                    Multi-tenant SaaS Platform
                  </h3>

                  <p className="text-sub text-[15px] leading-relaxed mb-6">
                    A full-featured subscription SaaS system with tenant isolation, automated
                    billing, background invoice generation via AWS SQS, and a role-based permission
                    system. Built from scratch using the service pattern for clean separation of
                    concerns.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {FEATURED_STACK.map((tech) => (
                      <span key={tech} className="skill-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 bg-surface rounded-xl border border-border mb-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-teal tabular-nums">99.2%</div>
                      <div className="text-xs text-muted font-mono mt-1">Uptime</div>
                    </div>
                    <div className="text-center border-x border-border">
                      <div className="text-lg font-bold text-text tabular-nums">50ms</div>
                      <div className="text-xs text-muted font-mono mt-1">API response</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-text tabular-nums">20+</div>
                      <div className="text-xs text-muted font-mono mt-1">Tenants</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onOpenProjects}
                    className="btn-primary text-sm py-2.5 px-5 whitespace-nowrap"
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
                      <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    View All Projects
                  </button>
                  <a
                    href={BASIC_INFO.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost text-sm py-2.5 px-5 whitespace-nowrap"
                  >
                    GitHub
                  </a>
                </div>
              </div>

              <div className="border-t lg:border-t-0 lg:border-l border-border p-8 flex flex-col justify-center">
                <button
                  type="button"
                  onClick={onOpenProjects}
                  aria-label="Open interactive project showcase"
                  className="project-placeholder rounded-xl p-2 overflow-hidden min-h-[260px] w-full"
                >
                  {imgError ? (
                    <div className="flex flex-col items-center gap-2 py-12 px-4 text-center">
                      <span className="text-teal text-sm font-mono">Multi-tenant SaaS Architecture</span>
                      <span className="text-xs text-muted">Click to explore all 4 projects &amp; demos</span>
                    </div>
                  ) : (
                    <img
                      src={FEATURED_OVERVIEW_IMAGE}
                      alt="Multi-tenant SaaS Platform architecture overview diagram"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
