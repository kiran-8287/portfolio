import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useLenis } from 'lenis/react';
import { FiArrowUpRight, FiRepeat } from 'react-icons/fi';
import kiran from '../data/kiran.json';
import type { Project } from '../data/projects';
import type { ThemeMode } from '../hooks/useTheme';
import CircularSkills from './CircularSkills';

gsap.registerPlugin(useGSAP);

interface StackSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  paused: boolean;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

interface SkillEntry {
  name: string;
  note: string;
  matchTerms: string[];
}

const STACK_COLUMNS: { title: string; items: SkillEntry[] }[] = [
  {
    title: 'Languages',
    items: [
      { name: 'C++', note: `${kiran.leetcode} LeetCode`, matchTerms: ['c++'] },
      { name: 'C11', note: 'NUMERIX library', matchTerms: ['c11', 'cmake'] },
      { name: 'Python', note: 'ML, CV & FastAPI', matchTerms: ['python'] },
      { name: 'TypeScript', note: 'Full-stack apps', matchTerms: ['typescript'] },
      { name: 'JavaScript', note: 'ES2023+ & Web Workers', matchTerms: ['javascript'] },
      { name: 'SQL', note: 'Triggers & transactions', matchTerms: ['postgresql', 'sqlite'] },
    ],
  },
  {
    title: 'Backend & Systems',
    items: [
      { name: 'Node.js', note: 'APIs & reverse proxies', matchTerms: ['node.js'] },
      { name: 'Express', note: 'REST & auth middleware', matchTerms: ['express'] },
      { name: 'FastAPI', note: 'Python inference APIs', matchTerms: ['fastapi'] },
      { name: 'PostgreSQL', note: 'Triggers + RLS locks', matchTerms: ['postgresql'] },
      { name: 'SQLite', note: 'Read-only snapshots', matchTerms: ['sqlite'] },
      { name: 'Docker', note: 'Containerized pipelines', matchTerms: ['docker'] },
    ],
  },
  {
    title: 'Frontend & Data',
    items: [
      { name: 'React', note: 'v18 & v19 interfaces', matchTerms: ['react'] },
      { name: 'Vite', note: 'Fast builds', matchTerms: ['vite'] },
      { name: 'Tailwind CSS', note: 'Design tokens', matchTerms: ['tailwind'] },
      { name: 'OpenCV', note: 'Segmentation & X-ray', matchTerms: ['opencv', 'scikit-image'] },
      { name: 'scikit-learn', note: 'PCA, clustering, SVM', matchTerms: ['scikit-learn'] },
      { name: 'NumPy', note: 'Array pipelines', matchTerms: ['numpy'] },
    ],
  },
];

const RIBBON_ITEMS = [
  'C++',
  'C11',
  'PYTHON',
  'TYPESCRIPT',
  'POSTGRESQL',
  'FASTAPI',
  'REACT',
  'NODE.JS',
  'OPENCV',
  'DOCKER',
  'SCIKIT-LEARN',
  'SQLITE',
];

const StackSection = ({ theme, projects, onSelectProject, onToggleTheme, paused }: StackSectionProps) => {
  const headingRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ribbonTweenRef = useRef<gsap.core.Tween | null>(null);
  const skewToRef = useRef<gsap.QuickToFunc | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string>('PostgreSQL');
  const [viewMode, setViewMode] = useState<'matrix' | 'orbit'>('orbit');

  const allSkills = useMemo(
    () => STACK_COLUMNS.flatMap((col) => col.items),
    []
  );

  const activeEntry = useMemo(
    () => allSkills.find((s) => s.name === selectedSkill) || allSkills[0],
    [allSkills, selectedSkill]
  );

  const linkedProjects = useMemo(() => {
    if (!activeEntry) return [];
    return projects.filter((p) => {
      const techs = p.technologies.map((t) => t.toLowerCase());
      return activeEntry.matchTerms.some((term) =>
        techs.some((tech) => tech.includes(term))
      );
    });
  }, [projects, activeEntry]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!trackRef.current) return;
        ribbonTweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 34,
          ease: 'none',
        });

        skewToRef.current = gsap.quickTo(trackRef.current, 'skewX', {
          duration: 0.25,
          ease: 'power2.out',
        });
      });

      return () => {
        ribbonTweenRef.current = null;
        skewToRef.current = null;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  useGSAP(() => {
    ribbonTweenRef.current?.paused(paused);
  }, [paused]);

  // Scroll-velocity modulation (lenis.dev pattern)
  const lenis = useLenis(({ velocity }) => {
    if (paused) return;
    const tween = ribbonTweenRef.current;
    if (tween) {
      const factor = gsap.utils.clamp(-3.2, 3.2, velocity * 0.14);
      const targetScale = factor === 0 ? 1 : factor;
      gsap.to(tween, {
        timeScale: targetScale,
        duration: 0.2,
        overwrite: 'auto',
      });
    }
    if (skewToRef.current) {
      skewToRef.current(gsap.utils.clamp(-5, 5, velocity * 0.22));
    }
  });

  function toggleView() {
    if (viewMode === 'orbit') {
      setViewMode('matrix');
      return;
    }

    setViewMode('orbit');
    const heading = headingRef.current;
    if (!heading) return;
    if (lenis && !paused) lenis.scrollTo(heading, { offset: -88, duration: .65 });
    else window.scrollTo({ top: heading.getBoundingClientRect().top + window.scrollY - 88, behavior: 'instant' });
  }

  return (
    <section
      aria-labelledby="stack-heading"
      ref={sectionRef}
      className="py-20 md:py-28 border-b border-hairline overflow-x-clip"
    >
      {/* Velocity-reactive monospace ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-hairline py-3.5 mb-16 overflow-hidden select-none bg-surface/50"
      >
        <div
          ref={trackRef}
          className="flex w-max whitespace-nowrap font-mono text-xs tracking-[0.18em] text-ink-muted will-change-transform"
        >
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center">
              {RIBBON_ITEMS.map((item) => (
                <span key={`${loop}-${item}`} className="mx-6">
                  {item}
                  <span className="ml-12 text-accent/70">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lenis already offsets the fixed header. Native scrolling needs the full gap. */}
      <div id="skills" className="mx-auto max-w-6xl px-5 md:px-10 scroll-mt-4 motion-reduce:scroll-mt-22">
        <div ref={headingRef} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 id="stack-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Stack
            </h2>
            <p className="text-sm text-ink-muted mt-1.5">
              {viewMode === 'matrix'
                ? 'Select a tool to see which shipped projects depend on it.'
                : 'Choose a tool to see where I use it. Select the sun or moon to change the sky.'}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            {viewMode === 'matrix' && (
              <span className="hidden sm:inline font-mono text-xs text-accent tabular-nums">
                Selected: {activeEntry.name}
              </span>
            )}
            <button
              type="button"
              onClick={toggleView}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border border-hairline bg-surface font-mono text-xs text-ink hover:border-ink transition-colors cursor-pointer active:scale-[0.97]"
              aria-label={viewMode === 'matrix' ? 'Swap to circular orbit view' : 'Swap to matrix view'}
            >
              <FiRepeat className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>{viewMode === 'matrix' ? 'Orbit View' : 'Matrix View'}</span>
            </button>
          </div>
        </div>

        {viewMode === 'orbit' ? (
          <div className="pt-4">
            <CircularSkills
              onToggleTheme={onToggleTheme}
              theme={theme}
              projects={projects}
              onSelectProject={onSelectProject}
            />
          </div>
        ) : (
          <>
            {/* 3-Column Hairline Matrix */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-hairline md:divide-x divide-y md:divide-y-0 divide-hairline">
              {STACK_COLUMNS.map((column) => (
                <div key={column.title} className="py-7 md:px-7 md:first:pl-0 md:last:pr-0">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-5">
                    {column.title}
                  </h3>
                  <ul className="space-y-1">
                    {column.items.map((item) => {
                      const isSelected = selectedSkill === item.name;
                      return (
                        <li key={item.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(item.name)}
                            className={`w-full py-2 px-2 -mx-2 rounded-[3px] flex items-baseline justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-accent text-accent-ink'
                                : 'hover:bg-surface-muted text-ink'
                            }`}
                          >
                            <span className="font-medium text-sm">{item.name}</span>
                            <span
                              className={`font-mono text-[11px] ${
                                isSelected ? 'text-accent-ink/85' : 'text-ink-muted'
                              }`}
                            >
                              {item.note}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Project linkage footer bar */}
            <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                Used in →
              </span>
              {linkedProjects.length > 0 ? (
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {linkedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink border-b border-hairline hover:border-accent hover:text-accent pb-0.5 transition-colors cursor-pointer"
                    >
                      <span>{project.name}</span>
                      <FiArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-ink-muted">
                  Used across coursework, problem solving, and internal prototypes.
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default StackSection;
