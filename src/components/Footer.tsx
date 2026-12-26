import { BASIC_INFO } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 bg-bg relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#home" className="shrink-0">
          <img
            src={BASIC_INFO.logoSrc}
            alt="Muhammad Adnan logo"
            className="h-16 w-auto object-contain"
          />
        </a>
        <span className="text-xs text-muted font-mono text-center">
          {BASIC_INFO.fullName} · Laravel &amp; Full-Stack Developer · Lahore, Pakistan
        </span>
        <span className="text-xs text-muted font-mono text-center">
          Open to remote · On Site · Across Timezones
        </span>
      </div>
    </footer>
  );
}
