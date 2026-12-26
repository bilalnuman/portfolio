import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/portfolio';

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectsModal({ isOpen, onClose }: ProjectsModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'right' | 'left'>('right');
  const [slideKey, setSlideKey] = useState(0);
  const [failedThumbnails, setFailedThumbnails] = useState<Record<number, boolean>>({});
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});

  const activeProject: PortfolioProject = PORTFOLIO_PROJECTS[activeIndex];
  const activeSlide = activeProject.slides[slideIndex];
  const slideCount = activeProject.slides.length;
  const accentColor = activeProject.accentColor;

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= slideCount || nextIdx === slideIndex) {
        return;
      }
      setSlideDirection(nextIdx > slideIndex ? 'right' : 'left');
      setSlideIndex(nextIdx);
      setSlideKey((k) => k + 1);
    },
    [slideCount, slideIndex]
  );

  const selectProject = (index: number) => {
    if (index === activeIndex) {
      return;
    }
    setActiveIndex(index);
    setSlideIndex(0);
    setSlideDirection('right');
    setSlideKey((k) => k + 1);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        goToSlide(slideIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        goToSlide(slideIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goToSlide, slideIndex]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[5000] overflow-hidden bg-black/90 backdrop-blur-sm flex items-stretch justify-center p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Projects Showcase"
    >
      <div className="w-full max-w-[1440px] flex flex-col lg:flex-row gap-4 md:gap-6 h-full min-h-0">
        {/* Project sidebar */}
        <aside className="proj-list lg:shrink-0 lg:w-80 xl:w-[340px] flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-x-hidden lg:overflow-y-auto pb-2 lg:pb-0 lg:pr-2">
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectProject(index)}
                className={`group rounded-xl p-3.5 text-left cursor-pointer transition-all duration-200 border shrink-0 w-64 lg:w-full ${
                  isSelected ? 'thumb-active' : ''
                }`}
                style={{
                  background: isSelected ? 'rgba(29, 233, 182, 0.06)' : 'rgba(14, 21, 32, 0.85)',
                  borderColor: isSelected ? 'rgba(29, 233, 182, 0.35)' : 'rgba(29, 233, 182, 0.1)',
                }}
              >
                <div
                  className="w-full h-24 lg:h-28 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'rgba(29, 233, 182, 0.04)',
                    border: `1px solid ${project.accentColor}26`,
                  }}
                >
                  {failedThumbnails[project.id] ? (
                    <div className="px-3 text-center text-xs font-mono text-muted">
                      {project.category}
                    </div>
                  ) : (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbnails((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <p
                  className="text-sm font-semibold leading-tight mb-2 transition-colors"
                  style={{ color: isSelected ? '#E8EBF4' : '#94A3B8' }}
                >
                  {project.title}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded font-mono"
                      style={{
                        background: isSelected
                          ? `${project.accentColor}1A`
                          : 'rgba(29, 233, 182, 0.06)',
                        color: isSelected ? project.accentColor : '#6B7A99',
                        border: `1px solid ${
                          isSelected ? `${project.accentColor}40` : 'rgba(29, 233, 182, 0.14)'
                        }`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Main viewer */}
        <div
          className="flex-1 rounded-2xl border flex flex-col min-h-0 overflow-hidden"
          style={{
            background: '#111827',
            borderColor: 'rgba(29, 233, 182, 0.14)',
          }}
        >
          {/* Chrome header */}
          <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-teal/10 bg-card shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28C840] shrink-0" />
              <span className="ml-3 text-xs font-mono text-muted truncate">
                {activeProject.title}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close projects showcase"
              className="w-9 h-9 rounded-lg border border-teal/20 bg-surface text-muted hover:text-teal hover:border-teal/50 flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Active slide body */}
          <div className="flex-1 min-h-0 overflow-y-auto p-6 md:p-8">
            <div
              key={`${activeProject.id}-${slideKey}`}
              className={slideDirection === 'right' ? 'slide-enter-right' : 'slide-enter-left'}
            >
              <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-bold text-text">{activeSlide.title}</h3>
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded font-mono"
                      style={{
                        background: `${accentColor}15`,
                        color: accentColor,
                        border: `1px solid ${accentColor}30`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {activeSlide.type === 'text' && (
                <div className="space-y-4 max-w-4xl">
                  {activeSlide.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="text-sm md:text-[15px] leading-relaxed text-[#94A3B8]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {activeSlide.type === 'sections' && (
                <div className="space-y-6 max-w-4xl text-sm md:text-[15px] leading-relaxed text-[#94A3B8]">
                  {activeSlide.sections.map((section, sIdx) => (
                    <section key={section.heading ?? sIdx} className="space-y-2.5">
                      {section.heading && (
                        <h4 className="text-lg font-bold text-text">{section.heading}</h4>
                      )}
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                      ))}
                      {section.bullets && (
                        <ul className="list-disc pl-6 space-y-1">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {section.afterParagraphs?.map((paragraph) => (
                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                      ))}
                    </section>
                  ))}
                </div>
              )}

              {activeSlide.type === 'screenshot' && (
                <div className="rounded-xl border border-border bg-bg p-3 flex items-center justify-center min-h-[300px]">
                  {failedMedia[activeSlide.imageUrl] ? (
                    <div className="py-16 px-4 text-center text-sm font-mono text-muted">
                      Preview image unavailable for {activeSlide.title}
                    </div>
                  ) : (
                    <img
                      src={activeSlide.imageUrl}
                      alt={`${activeProject.title} - ${activeSlide.title}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedMedia((prev) => ({
                          ...prev,
                          [activeSlide.imageUrl]: true,
                        }))
                      }
                      className="w-full max-h-[65vh] object-contain rounded-lg"
                    />
                  )}
                </div>
              )}

              {activeSlide.type === 'video' && (
                <div className="rounded-xl border border-border bg-bg p-3 flex items-center justify-center min-h-[300px]">
                  {failedMedia[activeSlide.videoUrl] ? (
                    <div className="py-16 px-4 text-center text-sm font-mono text-muted">
                      Video stream could not be loaded.{' '}
                      <a
                        href={activeSlide.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal underline ml-1"
                      >
                        Open video directly
                      </a>
                    </div>
                  ) : (
                    <video
                      key={activeSlide.videoUrl}
                      src={activeSlide.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setFailedMedia((prev) => ({
                          ...prev,
                          [activeSlide.videoUrl]: true,
                        }))
                      }
                      className="w-full max-h-[65vh] object-contain rounded-lg"
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Slide controls footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-teal/10 bg-card shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto">
              {activeProject.slides.map((slide, idx) => (
                <button
                  key={`${slide.title}-${idx}`}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors whitespace-nowrap cursor-pointer ${
                    idx === slideIndex
                      ? 'bg-teal/15 text-teal border border-teal/35'
                      : 'text-muted hover:text-text border border-transparent'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => goToSlide(slideIndex - 1)}
                disabled={slideIndex === 0}
                aria-label="Previous slide"
                className="nav-btn w-8 h-8 rounded-lg border border-teal/15 text-muted text-sm flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1)}
                disabled={slideIndex === slideCount - 1}
                aria-label="Next slide"
                className="nav-btn w-8 h-8 rounded-lg border border-teal/15 text-muted text-sm flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                →
              </button>
              <span className="text-xs font-mono text-muted ml-2 tabular-nums">
                {slideIndex + 1} / {slideCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
