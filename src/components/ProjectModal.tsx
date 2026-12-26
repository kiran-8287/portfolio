import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiX } from 'react-icons/fi';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function renderFormattedDescription(text: string) {
  const blocks = text.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith('•') || block.startsWith('- ')) {
      const clean = block.replace(/^[•-]\s*/, '');
      const colonIdx = clean.indexOf(':');
      if (colonIdx > 0 && colonIdx < 48) {
        const heading = clean.slice(0, colonIdx);
        const body = clean.slice(colonIdx + 1).trim();
        return (
          <div key={idx} className="border-l-2 border-accent pl-3.5 py-0.5 text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">{heading}: </span>
            {body}
          </div>
        );
      }
      return (
        <p key={idx} className="border-l-2 border-hairline pl-3.5 text-sm leading-relaxed text-ink-muted">
          {clean}
        </p>
      );
    }

    return (
      <p key={idx} className="text-sm leading-relaxed text-ink-muted">
        {block}
      </p>
    );
  });
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const lenis = useLenis();

  const hasImages = project.images.length > 0;
  const image = hasImages ? project.images[currentImageIndex] : undefined;
  const slide = image
    ? typeof image === 'string'
      ? { src: image, alt: project.name }
      : image
    : undefined;

  useEffect(() => {
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [lenis]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && project.images.length > 1) {
        setIsImageLoading(true);
        setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'ArrowLeft' && project.images.length > 1) {
        setIsImageLoading(true);
        setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, project.images.length]);

  const handleNext = () => {
    setIsImageLoading(true);
    setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setIsImageLoading(true);
    setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const hasAnyLink = Boolean(
    project.links.github ||
      (project.links.githubLinks && project.links.githubLinks.length > 0) ||
      project.links.demo ||
      project.links.video
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink/60 dark:bg-black/75"
        onClick={onClose}
      />

      {/* Modal shell */}
      <div
        className={`relative w-full h-[90dvh] bg-surface border border-hairline rounded-[6px] overflow-hidden flex flex-col md:flex-row ${
          slide ? 'max-w-[94vw] xl:max-w-[1360px]' : 'max-w-2xl h-auto max-h-[85dvh]'
        }`}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-30 p-2 rounded-[4px] border border-hairline bg-surface text-ink hover:border-ink hover:text-accent transition-colors duration-150 cursor-pointer active:scale-[0.97]"
          aria-label="Close modal"
        >
          <FiX className="w-4 h-4" />
        </button>

        {/* Left: Image gallery */}
        {slide && (
          <div className="w-full md:w-[60%] h-[36dvh] md:h-full bg-surface-muted border-b md:border-b-0 md:border-r border-hairline flex flex-col shrink-0">
            <div className="relative flex-1 min-h-0 flex items-center justify-center p-4">
              {project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 z-10 p-2 rounded-[4px] border border-hairline bg-surface/95 text-ink hover:border-ink transition-colors cursor-pointer active:scale-[0.97]"
                    aria-label="Previous image"
                  >
                    <FiArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 z-10 p-2 rounded-[4px] border border-hairline bg-surface/95 text-ink hover:border-ink transition-colors cursor-pointer active:scale-[0.97]"
                    aria-label="Next image"
                  >
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {isImageLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-xs text-ink-muted">Loading...</span>
                </div>
              )}

              <img
                key={currentImageIndex}
                src={slide.src}
                alt={slide.alt}
                onLoad={() => setIsImageLoading(false)}
                className={`max-w-full max-h-full object-contain transition-opacity duration-200 ${
                  isImageLoading ? 'opacity-0' : 'opacity-100'
                }`}
              />
            </div>

            {/* Thumbnail strip */}
            {project.images.length > 1 && (
              <div
                data-lenis-prevent
                className="border-t border-hairline px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar bg-surface"
              >
                {project.images.map((item, idx) => {
                  const thumb = typeof item === 'string' ? { src: item, alt: `${project.name} ${idx + 1}` } : item;
                  const active = idx === currentImageIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (idx === currentImageIndex) return;
                        setIsImageLoading(true);
                        setCurrentImageIndex(idx);
                      }}
                      className={`shrink-0 h-11 w-16 overflow-hidden rounded-[2px] border transition-colors cursor-pointer ${
                        active ? 'border-accent' : 'border-hairline opacity-65 hover:opacity-100'
                      }`}
                      aria-label={`View screenshot ${idx + 1}`}
                    >
                      <img src={thumb.src} alt="" className="w-full h-full object-cover object-top" />
                    </button>
                  );
                })}
                <span className="ml-auto font-mono text-[11px] text-ink-muted tabular-nums shrink-0 pl-2">
                  {currentImageIndex + 1} / {project.images.length}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Right: Technical details */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto p-6 md:p-8 space-y-7 bg-surface text-ink"
        >
          <div className="pr-10 space-y-2">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <span>{project.category}</span>
              <span>·</span>
              <span className="text-signal">{project.status}</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink">
              {project.name}
            </h2>
          </div>

          {hasAnyLink && (
            <div className="flex flex-wrap gap-3 pb-5 border-b border-hairline">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-accent text-accent-ink text-sm font-medium hover:opacity-90 active:scale-[0.97] transition-[opacity,transform]"
                >
                  <span>Live Demo</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.github && !project.links.githubLinks && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-hairline text-ink text-sm font-medium hover:border-ink transition-colors active:scale-[0.97]"
                >
                  <span>Source Code</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.githubLinks?.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-hairline text-ink text-sm font-medium hover:border-ink transition-colors active:scale-[0.97]"
                >
                  <span>{link.label}</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
              {project.links.video && (
                <a
                  href={project.links.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-hairline text-ink text-sm font-medium hover:border-ink transition-colors active:scale-[0.97]"
                >
                  <span>Demo Video</span>
                  <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Overview
            </h3>
            <div className="space-y-3">
              {renderFormattedDescription(project.fullDescription || project.description)}
            </div>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-hairline">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Implementation Highlights
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                {project.highlights.map((item) => (
                  <li key={item} className="pl-3.5 border-l-2 border-hairline">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-hairline space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Stack
            </h3>
            <p className="font-mono text-xs text-ink leading-relaxed">
              {project.technologies.join('  ·  ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
