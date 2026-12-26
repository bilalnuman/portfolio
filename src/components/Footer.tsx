import { BASIC_INFO } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 bg-bg relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#home" className="shrink-0">
          <img
            src={BASIC_INFO.logoSrc}
            alt="Muhammad Bilal logo"
            className="h-12 w-auto object-contain"
          />
        </a>
        <span className="text-xs text-muted font-mono text-center">
          © 2026 {BASIC_INFO.fullName} · Senior Full-Stack Engineer · Lahore, Pakistan
        </span>
        <span className="text-xs text-muted font-mono text-center">
          Open to remote · Lahore · Select freelance work
        </span>
      </div>
    </footer>
  );
}
