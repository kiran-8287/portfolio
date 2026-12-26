import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import type { Project } from '../data/projects';

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const FLAGSHIP_IDS = ['techsearch', 'grain-quality-analyzer', 'crimescope', 'numerix'];

type FilterKey = 'all' | 'ai-data' | 'fullstack' | 'systems';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai-data', label: 'AI & Data' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'systems', label: 'Systems & C11' },
];

function classifyProject(project: Project): Exclude<FilterKey, 'all'> {
  const id = project.id;
  if (['techsearch', 'grain-quality-analyzer', 'crimescope', 'termsguard', 'fin-voice'].includes(id)) {
    return 'ai-data';
  }
  if (['numerix', 'vehant-xray', 'rubiks'].includes(id)) {
    return 'systems';
  }
  return 'fullstack';
}

function getCover(project: Project) {
  return typeof project.image === 'string'
    ? { src: project.image, alt: project.name, fit: undefined as 'contain' | undefined }
    : project.image;
}

const ProjectsSection = ({ projects, onSelectProject }: ProjectsSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackScrollRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  const flagships = useMemo(
    () =>
      FLAGSHIP_IDS.map((id) => projects.find((p) => p.id === id)).filter(
        (p): p is Project => Boolean(p)
      ),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => classifyProject(p) === activeFilter);
  }, [projects, activeFilter]);

  const counts = useMemo(() => {
    return {
      all: projects.length,
      'ai-data': projects.filter((p) => classifyProject(p) === 'ai-data').length,
      fullstack: projects.filter((p) => classifyProject(p) === 'fullstack').length,
      systems: projects.filter((p) => classifyProject(p) === 'systems').length,
    };
  }, [projects]);

  useGSAP(
    () => {
      if (previewRef.current) {
        quickX.current = gsap.quickTo(previewRef.current, 'x', {
          duration: 0.3,
          ease: 'power3.out',
        });
        quickY.current = gsap.quickTo(previewRef.current, 'y', {
          duration: 0.3,
          ease: 'power3.out',
        });
      }
    },
    { scope: sectionRef }
  );

  const scrollTrackBy = (direction: -1 | 1) => {
    const el = trackScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 520, behavior: 'smooth' });
  };

  // Flip layout transition on filter switch
  useGSAP(
    () => {
      if (!flipStateRef.current) return;
      Flip.from(flipStateRef.current, {
        duration: 0.45,
        ease: 'power3.inOut',
        stagger: 0.02,
        absolute: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
      flipStateRef.current = null;
    },
    { dependencies: [activeFilter], scope: indexRef }
  );

  const handleFilterChange = (next: FilterKey) => {
    if (next === activeFilter) return;
    flipStateRef.current = Flip.getState('.project-index-row');
    setActiveFilter(next);
  };

  const handleIndexPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!quickX.current || !quickY.current) return;
    quickX.current(e.clientX + 24);
    quickY.current(e.clientY - 90);
  };

  const hoveredCover = hoveredProject ? getCover(hoveredProject) : null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b border-hairline scroll-mt-16"
    >
      {/* Part A: Scrollable Horizontal Flagship Showcase (never blocks vertical scroll) */}
      <div className="py-16 md:py-24 border-b border-hairline">
        <div className="mx-auto max-w-6xl w-full px-5 md:px-10 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Selected Work
            </h2>
            <p className="text-sm text-ink-muted mt-1.5">
              Four flagship builds spanning retrieval, computer vision, data analytics, and C11.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrackBy(-1)}
              aria-label="Scroll projects left"
              className="w-9 h-9 rounded-[4px] border border-hairline bg-surface text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer active:scale-[0.95]"
            >
              <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(1)}
              aria-label="Scroll projects right"
              className="w-9 h-9 rounded-[4px] border border-hairline bg-surface text-ink flex items-center justify-center hover:border-ink transition-colors cursor-pointer active:scale-[0.95]"
            >
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackScrollRef}
          className="overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-10 flex gap-6 md:gap-7 w-max">
            {flagships.map((project, index) => {
              const cover = getCover(project);
              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group snap-start w-[82vw] sm:w-[440px] md:w-[480px] lg:w-[520px] shrink-0 border border-hairline bg-surface rounded-[4px] overflow-hidden cursor-pointer flex flex-col hover:border-ink transition-colors duration-200"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted border-b border-hairline">
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                        cover.fit === 'contain' ? 'object-contain p-8 bg-white' : 'object-cover object-top'
                      }`}
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 gap-2.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wider">
                        0{index + 1} &nbsp;·&nbsp; {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-signal tabular-nums">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink group-hover:text-accent transition-colors duration-150">
                      {project.name}
                    </h3>

                    <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    <div className="mt-auto pt-3.5 border-t border-hairline flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] text-ink-muted truncate">
                        {project.technologies.slice(0, 4).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-accent shrink-0">
                        Explore
                        <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part B: Complete 12-Project Hairline Index */}
      <div
        ref={indexRef}
        className="mx-auto max-w-6xl px-5 md:px-10 py-20 md:py-24"
        onPointerMove={handleIndexPointerMove}
        onPointerLeave={() => setHoveredProject(null)}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
            Complete Index
          </h3>

          {/* Minimal underline filter tabs */}
          <div className="flex flex-wrap items-center gap-5 border-b border-hairline sm:border-b-0">
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleFilterChange(f.key)}
                  className={`relative pb-2 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap tabular-nums ${
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {f.label}{' '}
                  <span className="font-mono text-[11px] opacity-70">
                    ({counts[f.key]})
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-accent transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline table */}
        <div className="border-t border-hairline divide-y divide-hairline">
          {filteredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              onMouseEnter={() => setHoveredProject(project)}
              onFocus={() => setHoveredProject(project)}
              onBlur={() => setHoveredProject(null)}
              className="project-index-row w-full text-left px-3 py-4 md:py-5 grid grid-cols-12 gap-3 items-baseline transition-colors duration-150 hover:bg-accent hover:text-accent-ink cursor-pointer group"
            >
              <span className="col-span-2 sm:col-span-1 font-mono text-xs tabular-nums text-ink-muted group-hover:text-accent-ink/80">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="col-span-8 sm:col-span-4 font-display font-semibold text-base md:text-lg text-ink group-hover:text-accent-ink">
                {project.name}
              </span>
              <span className="hidden sm:block sm:col-span-3 font-mono text-xs text-ink-muted group-hover:text-accent-ink/85 truncate">
                {project.category}
              </span>
              <span className="hidden md:block md:col-span-3 font-mono text-xs text-ink-muted group-hover:text-accent-ink/85 truncate">
                {project.technologies.slice(0, 3).join(', ')}
              </span>
              <span className="col-span-2 sm:col-span-4 md:col-span-1 flex justify-end text-ink-muted group-hover:text-accent-ink">
                <FiArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop cursor-tracking preview thumbnail (lenis/ToyFight pattern) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block fixed top-0 left-0 z-40 w-64 aspect-[16/10] pointer-events-none border border-hairline bg-surface rounded-[4px] overflow-hidden shadow-lg transition-opacity duration-150 ${
          hoveredCover ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredCover && (
          <img
            src={hoveredCover.src}
            alt=""
            className={`w-full h-full ${
              hoveredCover.fit === 'contain' ? 'object-contain p-4 bg-white' : 'object-cover object-top'
            }`}
          />
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
