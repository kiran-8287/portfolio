import { useMemo, useState } from 'react';
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi';
import type { Project } from '../data/projects';

type OrbitKey = 'inner' | 'middle' | 'outer';

interface Skill {
  name: string;
  logo: string;
  color: string;
  note: string;
  matchTerms: string[];
  hasRing?: boolean;
  darkLogo?: boolean;
  orbit: OrbitKey;
}

const ORBIT_DEFS: {
  key: OrbitKey;
  label: string;
  radiusPct: number;
  duration: number;
  reverse: boolean;
  planetSize: number;
  ringAccent: string;
  auLabel: string;
}[] = [
  {
    key: 'outer',
    label: 'Tools & DB',
    radiusPct: 8,
    duration: 58,
    reverse: false,
    planetSize: 44,
    ringAccent: '#0284C7',
    auLabel: '3.0 AU',
  },
  {
    key: 'middle',
    label: 'Frameworks',
    radiusPct: 21,
    duration: 40,
    reverse: true,
    planetSize: 48,
    ringAccent: '#0E7490',
    auLabel: '1.8 AU',
  },
  {
    key: 'inner',
    label: 'Languages',
    radiusPct: 33,
    duration: 28,
    reverse: false,
    planetSize: 52,
    ringAccent: '#38BDF8',
    auLabel: '1.0 AU',
  },
];

const SKILLS: Record<OrbitKey, Skill[]> = {
  inner: [
    {
      name: 'C++',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
      color: '#00599C',
      note: '270+ LeetCode',
      matchTerms: ['c++', 'c11'],
      orbit: 'inner',
    },
    {
      name: 'Python',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      color: '#3776AB',
      note: 'ML, CV & FastAPI',
      matchTerms: ['python'],
      orbit: 'inner',
    },
    {
      name: 'JavaScript',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      color: '#E5B80B',
      note: 'ES2023+ & Workers',
      matchTerms: ['javascript'],
      orbit: 'inner',
    },
    {
      name: 'TypeScript',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      color: '#3178C6',
      note: 'Type-safe apps',
      matchTerms: ['typescript'],
      hasRing: true,
      orbit: 'inner',
    },
  ],
  middle: [
    {
      name: 'React',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      color: '#38BDF8',
      note: 'v18 & v19 UIs',
      matchTerms: ['react'],
      hasRing: true,
      orbit: 'middle',
    },
    {
      name: 'Node.js',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      color: '#339933',
      note: 'APIs & proxies',
      matchTerms: ['node.js'],
      orbit: 'middle',
    },
    {
      name: 'Tailwind',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      color: '#06B6D4',
      note: 'Design tokens',
      matchTerms: ['tailwind'],
      orbit: 'middle',
    },
    {
      name: 'Vite',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
      color: '#646CFF',
      note: 'Build tool',
      matchTerms: ['vite'],
      orbit: 'middle',
    },
    {
      name: 'Express',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      color: '#64748B',
      note: 'REST APIs',
      matchTerms: ['express'],
      darkLogo: true,
      orbit: 'middle',
    },
  ],
  outer: [
    {
      name: 'PostgreSQL',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      color: '#336791',
      note: 'Triggers + SQL',
      matchTerms: ['postgresql', 'sqlite'],
      hasRing: true,
      orbit: 'outer',
    },
    {
      name: 'Supabase',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
      color: '#3ECF8E',
      note: 'Realtime + Auth',
      matchTerms: ['supabase', 'postgresql'],
      orbit: 'outer',
    },
    {
      name: 'Git',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      color: '#F05032',
      note: 'Version control',
      matchTerms: ['git'],
      orbit: 'outer',
    },
    {
      name: 'GitHub',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      color: '#475569',
      note: 'CI/CD + PRs',
      matchTerms: ['github'],
      darkLogo: true,
      orbit: 'outer',
    },
    {
      name: 'Vercel',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
      color: '#475569',
      note: 'Deployments',
      matchTerms: ['vercel'],
      darkLogo: true,
      orbit: 'outer',
    },
    {
      name: 'Docker',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      color: '#2496ED',
      note: 'Containers',
      matchTerms: ['docker'],
      hasRing: true,
      orbit: 'outer',
    },
    {
      name: 'HTML5',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      color: '#E34F26',
      note: 'Semantic HTML',
      matchTerms: ['html', 'svg'],
      orbit: 'outer',
    },
    {
      name: 'CSS3',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      color: '#1572B6',
      note: 'Responsive UI',
      matchTerms: ['css', 'tailwind'],
      orbit: 'outer',
    },
  ],
};

// Deterministic star positions so renders stay completely pure
const STARS = [
  { x: 6, y: 11, s: 1.5, d: 3.1 },
  { x: 14, y: 24, s: 1.1, d: 4.2 },
  { x: 22, y: 8, s: 1.8, d: 2.8 },
  { x: 31, y: 15, s: 1.0, d: 3.7 },
  { x: 44, y: 6, s: 1.3, d: 4.6 },
  { x: 58, y: 9, s: 1.6, d: 2.9 },
  { x: 71, y: 14, s: 1.2, d: 3.8 },
  { x: 84, y: 8, s: 1.8, d: 3.3 },
  { x: 92, y: 21, s: 1.2, d: 4.1 },
  { x: 9, y: 46, s: 1.3, d: 3.5 },
  { x: 4, y: 74, s: 1.7, d: 2.6 },
  { x: 13, y: 88, s: 1.4, d: 4.4 },
  { x: 27, y: 91, s: 1.1, d: 3.2 },
  { x: 69, y: 89, s: 1.6, d: 3.9 },
  { x: 81, y: 83, s: 1.2, d: 2.7 },
  { x: 91, y: 72, s: 1.5, d: 4.5 },
  { x: 94, y: 48, s: 1.2, d: 3.0 },
  { x: 86, y: 31, s: 1.4, d: 4.0 },
  { x: 18, y: 66, s: 1.1, d: 3.6 },
  { x: 77, y: 61, s: 1.0, d: 4.3 },
];

interface CircularSkillsProps {
  embedded?: boolean;
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
}

const CircularSkills = ({
  embedded = false,
  projects = [],
  onSelectProject,
}: CircularSkillsProps) => {
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [lockedSkill, setLockedSkill] = useState<Skill>(SKILLS.outer[0]); // PostgreSQL default
  const [activeOrbit, setActiveOrbit] = useState<OrbitKey | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const displaySkill = hoveredSkill ?? lockedSkill;
  const effectivePaused = isPaused || hoveredSkill !== null;

  const displayOrbitMeta = useMemo(
    () => ORBIT_DEFS.find((o) => o.key === displaySkill.orbit),
    [displaySkill]
  );

  const linkedProjects = useMemo(() => {
    if (!projects.length) return [];
    return projects.filter((p) => {
      const techs = p.technologies.map((t) => t.toLowerCase());
      return displaySkill.matchTerms.some((term) =>
        techs.some((tech) => tech.includes(term))
      );
    });
  }, [projects, displaySkill]);

  return (
    <section
      id={embedded ? undefined : 'skills'}
      className={`${
        embedded ? 'py-2' : 'min-h-[100svh] py-16 scroll-mt-20'
      } bg-transparent flex items-center justify-center flex-col w-full`}
    >
      {!embedded && (
        <div className="text-center mb-10">
          <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold text-ink tracking-tight">
            Stack Observatory
          </h2>
        </div>
      )}

      {/* Desktop Solar-System Orrery */}
      <div className="hidden md:flex flex-col items-center w-full">
        <div
          className="relative w-full max-w-[680px] aspect-square rounded-[8px] border border-hairline overflow-hidden flex items-center justify-center select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, color-mix(in oklch, var(--accent) 13%, var(--surface)) 0%, var(--surface) 44%, var(--bg) 100%)',
          }}
        >
          {/* Ambient starfield / chart points */}
          {STARS.map((star, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="absolute rounded-full bg-accent/60 dark:bg-sky-200 pointer-events-none"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.s}px`,
                height: `${star.s}px`,
                animation: `orreryTwinkle ${star.d}s ease-in-out infinite`,
                animationDelay: `${idx * 0.17}s`,
              }}
            />
          ))}

          {/* Celestial crosshair & compass degree marks */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            viewBox="0 0 600 600"
          >
            <line x1="300" y1="16" x2="300" y2="584" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="16" y1="300" x2="584" y2="300" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5" />
            <text x="306" y="26" fill="var(--ink-muted)" fontSize="9" fontFamily="IBM Plex Mono, monospace">0°</text>
            <text x="566" y="294" fill="var(--ink-muted)" fontSize="9" fontFamily="IBM Plex Mono, monospace">90°</text>
            <text x="306" y="582" fill="var(--ink-muted)" fontSize="9" fontFamily="IBM Plex Mono, monospace">180°</text>
            <text x="22" y="294" fill="var(--ink-muted)" fontSize="9" fontFamily="IBM Plex Mono, monospace">270°</text>
          </svg>

          {/* Orbit system stage */}
          <div className="relative w-[88%] h-[88%]">
            {/* Orbit Track Rings */}
            {ORBIT_DEFS.map((orbit) => {
              const dimmed = activeOrbit !== null && activeOrbit !== orbit.key;
              return (
                <div
                  key={orbit.key}
                  aria-hidden="true"
                  className="absolute rounded-full pointer-events-none transition-opacity duration-200"
                  style={{
                    inset: `${orbit.radiusPct}%`,
                    border: `1.25px solid color-mix(in oklch, ${orbit.ringAccent} ${dimmed ? 16 : 45}%, transparent)`,
                    boxShadow: dimmed
                      ? 'none'
                      : `0 0 24px color-mix(in oklch, ${orbit.ringAccent} 8%, transparent) inset`,
                    opacity: dimmed ? 0.35 : 1,
                  }}
                >
                  <span
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 font-mono text-[9px] tracking-wider bg-canvas/85 rounded-[2px] text-ink-muted"
                  >
                    {orbit.auLabel}
                  </span>
                </div>
              );
            })}

            {/* Central Luminous Star / Sun Core */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
              {/* Outer corona pulse */}
              <div
                className="w-40 h-40 rounded-full flex items-center justify-center"
                style={{
                  background:
                    'radial-gradient(circle, color-mix(in oklch, var(--accent) 26%, transparent) 0%, color-mix(in oklch, var(--accent) 8%, transparent) 52%, transparent 72%)',
                  animation: 'orreryCorona 4.6s ease-in-out infinite',
                }}
              />
              {/* Inner glowing hub displaying active planet telemetry */}
              <div
                className="absolute inset-0 m-auto w-[118px] h-[118px] rounded-full flex flex-col items-center justify-center text-center px-2.5 border transition-colors duration-200"
                style={{
                  borderColor: hoveredSkill
                    ? `${displaySkill.color}99`
                    : 'color-mix(in oklch, var(--accent) 55%, var(--border))',
                  background:
                    'radial-gradient(circle at 35% 30%, color-mix(in oklch, var(--surface) 92%, var(--accent)) 0%, var(--surface) 70%, color-mix(in oklch, var(--accent) 18%, var(--surface)) 100%)',
                  boxShadow:
                    '0 0 32px color-mix(in oklch, var(--accent) 28%, transparent), inset 0 2px 10px rgba(255,255,255,0.45)',
                }}
              >
                <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-semibold">
                  {displayOrbitMeta?.label}
                </span>
                <span className="font-display text-sm font-bold text-ink leading-tight mt-0.5 truncate max-w-full">
                  {displaySkill.name}
                </span>
                <span className="font-mono text-[9px] text-ink-muted leading-tight mt-1">
                  {displaySkill.note}
                </span>
              </div>
            </div>

            {/* Orbiting Planets */}
            {ORBIT_DEFS.map((orbit) => {
              const skills = SKILLS[orbit.key];
              const dir = orbit.reverse ? 'reverse' : 'normal';
              const counterDir = orbit.reverse ? 'normal' : 'reverse';
              const dimmed = activeOrbit !== null && activeOrbit !== orbit.key;

              return skills.map((skill, i) => {
                const angleDeg = (360 / skills.length) * i;
                const isActive = displaySkill.name === skill.name;
                const isHovered = hoveredSkill?.name === skill.name;

                return (
                  <div
                    key={skill.name}
                    className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                    style={{
                      transform: `rotate(${angleDeg}deg)`,
                      opacity: dimmed ? 0.25 : 1,
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        animation: `orbitSpin ${orbit.duration}s linear infinite`,
                        animationDirection: dir,
                        animationPlayState: effectivePaused ? 'paused' : 'running',
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`${skill.name} — ${skill.note}`}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        onFocus={() => setHoveredSkill(skill)}
                        onBlur={() => setHoveredSkill(null)}
                        onClick={() => setLockedSkill(skill)}
                        className="absolute pointer-events-auto cursor-pointer focus:outline-none"
                        style={{
                          left: '50%',
                          top: `${orbit.radiusPct}%`,
                          width: orbit.planetSize,
                          height: orbit.planetSize,
                          marginLeft: -orbit.planetSize / 2,
                          marginTop: -orbit.planetSize / 2,
                          animation: `orbitSpin ${orbit.duration}s linear infinite`,
                          animationDirection: counterDir,
                          animationPlayState: effectivePaused ? 'paused' : 'running',
                          zIndex: isHovered ? 40 : isActive ? 25 : 10,
                        }}
                      >
                        <div
                          className="relative w-full h-full flex items-center justify-center"
                          style={{
                            transform: `rotate(${-angleDeg}deg) scale(${isHovered ? 1.24 : isActive ? 1.12 : 1})`,
                            transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                          }}
                        >
                          {/* Optional tilted planetary ring (Saturn style) */}
                          {skill.hasRing && (
                            <span
                              aria-hidden="true"
                              className="absolute pointer-events-none rounded-full"
                              style={{
                                width: orbit.planetSize * 1.48,
                                height: orbit.planetSize * 0.5,
                                border: `1.5px solid ${skill.color}88`,
                                transform: 'rotate(-18deg)',
                                boxShadow: `0 0 8px ${skill.color}30`,
                              }}
                            />
                          )}

                          {/* Spherical planet body with specular lighting */}
                          <span
                            className="relative w-full h-full rounded-full flex items-center justify-center"
                            style={{
                              background: skill.darkLogo
                                ? `radial-gradient(circle at 30% 28%, #FFFFFF 0%, #EFF6FC 62%, ${skill.color}55 100%)`
                                : `radial-gradient(circle at 30% 28%, #FFFFFF 0%, color-mix(in oklch, ${skill.color} 18%, #FFFFFF) 58%, color-mix(in oklch, ${skill.color} 42%, #0F172A) 100%)`,
                              border: `1.5px solid ${
                                isActive ? skill.color : 'rgba(255,255,255,0.75)'
                              }`,
                              boxShadow: isHovered
                                ? `0 0 0 4px ${skill.color}2E, 0 0 24px ${skill.color}55, inset -4px -5px 10px rgba(10,16,24,0.28)`
                                : `0 4px 14px rgba(10,16,24,0.22), 0 0 10px ${skill.color}25, inset -3px -4px 8px rgba(10,16,24,0.22)`,
                            }}
                          >
                            <img
                              src={skill.logo}
                              alt={skill.name}
                              className="relative z-10 object-contain pointer-events-none"
                              style={{
                                width: orbit.planetSize * 0.5,
                                height: orbit.planetSize * 0.5,
                              }}
                            />
                            {/* Crisp top-left specular gleam */}
                            <span
                              aria-hidden="true"
                              className="absolute top-1 left-2 w-2.5 h-1.5 rounded-full bg-white/75 blur-[0.6px] pointer-events-none"
                              style={{ transform: 'rotate(-24deg)' }}
                            />
                          </span>

                          {/* Tiny moon dot on active planet */}
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute -top-1 -right-1 w-2 h-2 rounded-full border border-surface"
                              style={{ backgroundColor: skill.color }}
                            />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                );
              });
            })}
          </div>
        </div>

        {/* Observatory Control Bar & Linked Projects */}
        <div className="w-full max-w-[680px] mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {ORBIT_DEFS.map((orbit) => {
              const selected = activeOrbit === orbit.key;
              return (
                <button
                  key={orbit.key}
                  type="button"
                  onClick={() =>
                    setActiveOrbit((prev) => (prev === orbit.key ? null : orbit.key))
                  }
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] border font-mono text-[11px] transition-colors cursor-pointer ${
                    selected
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-hairline bg-surface text-ink-muted hover:text-ink hover:border-ink'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: selected ? 'currentColor' : orbit.ringAccent }}
                  />
                  <span>{orbit.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-hairline bg-surface font-mono text-[11px] text-ink hover:border-ink transition-colors cursor-pointer active:scale-[0.97]"
          >
            {isPaused ? (
              <>
                <FiPlay className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>Resume Orbits</span>
              </>
            ) : (
              <>
                <FiPause className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>Pause Orbits</span>
              </>
            )}
          </button>
        </div>

        {/* Selected Planet Linked Projects Strip */}
        {projects.length > 0 && (
          <div className="w-full max-w-[680px] mt-4 pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
              {displaySkill.name} used in →
            </span>
            {linkedProjects.length > 0 ? (
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {linkedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject?.(project)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-ink border-b border-hairline hover:border-accent hover:text-accent pb-0.5 transition-colors cursor-pointer"
                  >
                    <span>{project.name}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                  </button>
                ))}
              </div>
            ) : (
              <span className="text-xs text-ink-muted">
                Used across daily workflows, tooling, and deployments.
              </span>
            )}
          </div>
        )}
      </div>

      {/* Mobile Adaptive Skills Grid */}
      <div className="md:hidden w-full max-w-md mx-auto space-y-6">
        {ORBIT_DEFS.map((orbit) => (
          <div key={orbit.key} className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: orbit.ringAccent }}
              />
              {orbit.label}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {SKILLS[orbit.key].map((skill) => (
                <div
                  key={skill.name}
                  className="p-3 rounded-[4px] bg-surface border border-hairline flex items-center gap-2.5"
                >
                  <div className="w-8 h-8 rounded-full bg-white border border-hairline flex items-center justify-center p-1.5 shrink-0 shadow-sm">
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink truncate">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted truncate">
                      {skill.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CircularSkills;
