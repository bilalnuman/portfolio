import { useEffect } from 'react';
import { BASIC_INFO } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[5000] overflow-hidden bg-black/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Muhammad Bilal Resume Preview"
    >
      <div
        className="w-full max-w-5xl h-full rounded-2xl border flex flex-col min-h-0 overflow-hidden"
        style={{
          background: '#111827',
          borderColor: 'rgba(29, 233, 182, 0.14)',
        }}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-teal/10 bg-card shrink-0 flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] shrink-0" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] shrink-0" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28C840] shrink-0" />
            <span className="ml-2 text-xs font-mono text-muted truncate">
              Muhammad_Bilal_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BASIC_INFO.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg border border-border bg-surface text-xs font-mono text-sub hover:text-teal hover:border-teal/40 transition-all duration-200 whitespace-nowrap"
            >
              Open in tab ↗
            </a>
            <a
              href={BASIC_INFO.cvLink}
              download="Muhammad_Bilal_Resume.pdf"
              className="btn-primary text-xs py-1.5 px-3.5 whitespace-nowrap"
            >
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-8 h-8 rounded-lg border border-teal/20 bg-surface text-muted hover:text-teal hover:border-teal/50 flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-bg">
          <object
            data={`${BASIC_INFO.cvLink}#toolbar=1&navpanes=0`}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Muhammad Bilal ATS-friendly resume PDF preview"
          >
            <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center">
              <p className="text-sub text-sm max-w-md">
                Inline PDF preview isn&apos;t supported in this browser view. You can open or
                download the resume directly below.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={BASIC_INFO.cvLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-sm py-2.5 px-5"
                >
                  Open in new tab ↗
                </a>
                <a
                  href={BASIC_INFO.cvLink}
                  download="Muhammad_Bilal_Resume.pdf"
                  className="btn-primary text-sm py-2.5 px-5"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
