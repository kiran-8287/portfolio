import { useEffect, useMemo, useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import type { Project } from '../data/projects';
import type { ThemeMode } from '../hooks/useTheme';

type OrbitKey = 'inner' | 'middle' | 'outer';

interface Skill {
  name: string;
  logo: string;
  color: string;
  note: string;
  matchTerms: string[];
  darkLogo?: boolean;
  orbit: OrbitKey;
}

const ORBIT_DEFS: {
  key: OrbitKey;
  label: string;
  radiusPct: number;
  duration: number;
  reverse: boolean;
  iconSize: number;
}[] = [
  { key: 'outer', label: 'Tools & DB', radiusPct: 7, duration: 54, reverse: false, iconSize: 44 },
  { key: 'middle', label: 'Frameworks', radiusPct: 21, duration: 38, reverse: true, iconSize: 46 },
  { key: 'inner', label: 'Languages', radiusPct: 34, duration: 26, reverse: false, iconSize: 48 },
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
      color: '#D9A700',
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
      orbit: 'inner',
    },
  ],
  middle: [
    {
      name: 'React',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      color: '#0891B2',
      note: 'v18 & v19 UIs',
      matchTerms: ['react'],
      orbit: 'middle',
    },
    {
      name: 'Node.js',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      color: '#2F855A',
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
      color: '#475569',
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
      orbit: 'outer',
    },
    {
      name: 'Supabase',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
      color: '#2EB872',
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

/**
 * Full-bleed atmospheric sky canvas behind the orbit stage.
 * Day mode: warm sunlit dust motes + gentle radial light shimmer.
 * Night mode: deep starfield with twinkling stars, subtle nebula drift, and occasional shooting stars.
 * Pointer gently shifts the sky parallax like the Hero section.
 */
function OrbitSkyCanvas({ theme }: { theme: ThemeMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = theme === 'dark';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      mouse.tx = 0;
      mouse.ty = 0;
    };

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Seeded pseudo-random helper so layout is consistent
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Stars (night) / sunlit motes (day)
    const particles = Array.from({ length: isDark ? 85 : 36 }, () => ({
      x: rand(),
      y: rand(),
      r: isDark ? 0.6 + rand() * 1.45 : 1.1 + rand() * 2.2,
      speed: 0.4 + rand() * 1.2,
      phase: rand() * Math.PI * 2,
      depth: 0.3 + rand() * 0.9,
      driftX: (rand() - 0.5) * 0.00018,
      driftY: isDark ? (rand() - 0.5) * 0.00008 : -0.00012 - rand() * 0.00014,
      warm: rand() > 0.45,
    }));

    // Subtle soft wisps / clouds (day)
    const wisps = Array.from({ length: 5 }, (_, i) => ({
      x: (i / 5) + rand() * 0.15,
      y: 0.14 + rand() * 0.72,
      rx: 0.14 + rand() * 0.1,
      ry: 0.045 + rand() * 0.03,
      speed: 0.00004 + rand() * 0.00005,
    }));

    let shootingStar: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    } | null = null;
    let nextShootTime = 3.5;

    const draw = (t: number) => {
      const width = parent.offsetWidth;
      const height = parent.offsetHeight;
      if (width === 0 || height === 0) return;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      if (isDark) {
        // Deep night sky radial wash
        const bg = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          width * 0.05,
          width * 0.5,
          height * 0.5,
          width * 0.72
        );
        bg.addColorStop(0, '#132238');
        bg.addColorStop(0.45, '#0B1321');
        bg.addColorStop(1, '#060A12');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        // Soft moonlit atmospheric glow
        const halo = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          20,
          width * 0.5,
          height * 0.5,
          width * 0.34
        );
        halo.addColorStop(0, 'rgba(203, 213, 225, 0.22)');
        halo.addColorStop(0.35, 'rgba(148, 163, 184, 0.08)');
        halo.addColorStop(1, 'rgba(148, 163, 184, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);

        // Stars
        for (const p of particles) {
          p.x = (p.x + p.driftX + 1) % 1;
          p.y = (p.y + p.driftY + 1) % 1;

          const px = p.x * width - mouse.x * 10 * p.depth;
          const py = p.y * height - mouse.y * 10 * p.depth;
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));

          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(241, 245, 249, ${twinkle.toFixed(3)})`
            : `rgba(186, 230, 253, ${(twinkle * 0.9).toFixed(3)})`;
          ctx.fill();
        }

        // Occasional subtle shooting star
        if (!prefersReduced) {
          if (!shootingStar && t > nextShootTime) {
            shootingStar = {
              x: width * (0.12 + Math.random() * 0.5),
              y: height * (0.06 + Math.random() * 0.28),
              vx: 5.5 + Math.random() * 2.5,
              vy: 2.2 + Math.random() * 1.4,
              life: 0,
              maxLife: 48,
            };
            nextShootTime = t + 5.5 + Math.random() * 4.5;
          }

          if (shootingStar) {
            shootingStar.life += 1;
            shootingStar.x += shootingStar.vx;
            shootingStar.y += shootingStar.vy;
            const progress = shootingStar.life / shootingStar.maxLife;
            const alpha = Math.sin(progress * Math.PI) * 0.75;
            const tailX = shootingStar.x - shootingStar.vx * 11;
            const tailY = shootingStar.y - shootingStar.vy * 11;

            const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
            grad.addColorStop(0, `rgba(240, 249, 255, ${alpha.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(240, 249, 255, 0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            if (shootingStar.life >= shootingStar.maxLife) {
              shootingStar = null;
            }
          }
        }
      } else {
        // Warm bright daylight sky wash
        const bg = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          width * 0.04,
          width * 0.5,
          height * 0.5,
          width * 0.72
        );
        bg.addColorStop(0, '#FFF8E1');
        bg.addColorStop(0.28, '#EBF5FC');
        bg.addColorStop(0.7, '#DFEFFB');
        bg.addColorStop(1, '#CFE5F6');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        // Soft drifting sunlit cloud wisps
        for (const w of wisps) {
          w.x = (w.x + w.speed) % 1.3;
          const cx = (w.x - 0.15) * width - mouse.x * 6;
          const cy = w.y * height - mouse.y * 4;
          const rx = w.rx * width;
          const ry = w.ry * height;

          const grad = ctx.createRadialGradient(cx, cy, ry * 0.1, cx, cy, rx);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Gently rotating warm sunbeams
        ctx.save();
        ctx.translate(width * 0.5, height * 0.5);
        ctx.rotate(t * 0.035);
        const rayCount = 12;
        const maxR = Math.min(width, height) * 0.44;
        for (let i = 0; i < rayCount; i++) {
          const angle = (i / rayCount) * Math.PI * 2;
          ctx.save();
          ctx.rotate(angle);
          const rayGrad = ctx.createLinearGradient(0, 0, maxR, 0);
          rayGrad.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
          rayGrad.addColorStop(0.5, 'rgba(253, 224, 71, 0.07)');
          rayGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(0, -4);
          ctx.lineTo(maxR, -22);
          ctx.lineTo(maxR, 22);
          ctx.lineTo(0, 4);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();

        // Warm drifting golden dust motes
        for (const p of particles) {
          p.x = (p.x + p.driftX + 1) % 1;
          p.y = (p.y + p.driftY + 1) % 1;

          const px = p.x * width - mouse.x * 8 * p.depth;
          const py = p.y * height - mouse.y * 8 * p.depth;
          const glow = 0.25 + 0.38 * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));

          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(245, 158, 11, ${(glow * 0.7).toFixed(3)})`
            : `rgba(255, 255, 255, ${(glow * 1.1).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (prefersReduced) {
      draw(0);
      const onResize = () => draw(0);
      window.addEventListener('resize', onResize);
      return () => {
        window.removeEventListener('resize', onResize);
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    let rafId = 0;
    let time = 0;
    const tick = () => {
      time += 0.016;
      draw(time);
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => draw(time);
    window.addEventListener('resize', onResize);
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

/** Realistic handcrafted Sun SVG for day mode */
function SunBody() {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center pointer-events-none">
      {/* Breathing outer corona glow */}
      <div
        className="absolute -inset-9 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251,191,36,0.48) 0%, rgba(251,146,60,0.20) 45%, rgba(251,191,36,0) 72%)',
          animation: 'orreryCorona 4.8s ease-in-out infinite',
        }}
      />
      <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-[0_0_24px_rgba(245,158,11,0.55)]">
        <defs>
          <radialGradient id="sunCore" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="28%" stopColor="#FDE047" />
            <stop offset="65%" stopColor="#F59E0B" />
            <stop offset="90%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#C2410C" />
          </radialGradient>
          <radialGradient id="sunSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <clipPath id="sunClip">
            <circle cx="60" cy="60" r="46" />
          </clipPath>
        </defs>

        {/* Soft inner rim glow */}
        <circle cx="60" cy="60" r="48" fill="rgba(253,224,71,0.38)" />
        {/* Main solar disc */}
        <circle cx="60" cy="60" r="46" fill="url(#sunCore)" />

        {/* Subtle organic solar granulation / surface warmth */}
        <g clipPath="url(#sunClip)">
          <ellipse cx="44" cy="48" rx="18" ry="12" fill="url(#sunSpot)" />
          <ellipse cx="76" cy="70" rx="22" ry="14" fill="url(#sunSpot)" />
          <ellipse cx="66" cy="36" rx="14" ry="8" fill="rgba(255,251,235,0.28)" />
          <ellipse cx="38" cy="76" rx="16" ry="10" fill="rgba(234,88,12,0.24)" />
          {/* Delicate warm limb highlight */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="rgba(255,251,235,0.45)"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    </div>
  );
}

/** Realistic handcrafted Moon SVG with lunar maria & craters for night mode */
function MoonBody() {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center pointer-events-none">
      {/* Pale silver moonlight halo */}
      <div
        className="absolute -inset-9 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(226,232,240,0.34) 0%, rgba(148,163,184,0.12) 48%, rgba(148,163,184,0) 74%)',
          animation: 'orreryCorona 6s ease-in-out infinite',
        }}
      />
      <svg viewBox="0 0 120 120" className="relative w-full h-full drop-shadow-[0_0_26px_rgba(226,232,240,0.38)]">
        <defs>
          <radialGradient id="moonDisc" cx="34%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="48%" stopColor="#E2E8F0" />
            <stop offset="78%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>
          <radialGradient id="moonShadow" cx="78%" cy="74%" r="65%">
            <stop offset="0%" stopColor="rgba(15,23,42,0.52)" />
            <stop offset="65%" stopColor="rgba(15,23,42,0.12)" />
            <stop offset="100%" stopColor="rgba(15,23,42,0)" />
          </radialGradient>
          <clipPath id="moonClip">
            <circle cx="60" cy="60" r="46" />
          </clipPath>
        </defs>

        <circle cx="60" cy="60" r="46" fill="url(#moonDisc)" />

        <g clipPath="url(#moonClip)">
          {/* Soft lunar maria (darker basalt plains) */}
          <ellipse cx="44" cy="46" rx="18" ry="14" fill="rgba(100,116,139,0.28)" transform="rotate(-18 44 46)" />
          <ellipse cx="69" cy="42" rx="13" ry="11" fill="rgba(100,116,139,0.24)" transform="rotate(14 69 42)" />
          <ellipse cx="72" cy="70" rx="19" ry="15" fill="rgba(71,85,105,0.28)" transform="rotate(-24 72 70)" />
          <ellipse cx="41" cy="74" rx="11" ry="8" fill="rgba(100,116,139,0.22)" />

          {/* Subtle craters with inner rim shadow */}
          <g>
            <circle cx="52" cy="66" r="5.5" fill="rgba(71,85,105,0.20)" stroke="rgba(248,250,252,0.35)" strokeWidth="0.9" />
            <circle cx="67" cy="54" r="3.8" fill="rgba(71,85,105,0.18)" stroke="rgba(248,250,252,0.3)" strokeWidth="0.7" />
            <circle cx="42" cy="57" r="2.8" fill="rgba(71,85,105,0.16)" stroke="rgba(248,250,252,0.28)" strokeWidth="0.6" />
            <circle cx="59" cy="34" r="2.4" fill="rgba(71,85,105,0.15)" stroke="rgba(248,250,252,0.25)" strokeWidth="0.6" />
            <circle cx="79" cy="61" r="2.2" fill="rgba(71,85,105,0.22)" />
          </g>

          {/* Soft crescent-like terminator depth shadow */}
          <circle cx="60" cy="60" r="46" fill="url(#moonShadow)" />

          {/* Crisp sunlit edge */}
          <circle
            cx="60"
            cy="60"
            r="45.2"
            fill="none"
            stroke="rgba(248,250,252,0.38)"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}

interface CircularSkillsProps {
  embedded?: boolean;
  theme?: ThemeMode;
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
}

const CircularSkills = ({
  embedded = false,
  theme = 'light',
  projects = [],
  onSelectProject,
}: CircularSkillsProps) => {
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill>(SKILLS.outer[0]);
  const [activeOrbit, setActiveOrbit] = useState<OrbitKey | null>(null);

  const isDark = theme === 'dark';
  const focusSkill = hoveredSkill ?? selectedSkill;

  const linkedProjects = useMemo(() => {
    if (!projects.length) return [];
    return projects.filter((p) => {
      const techs = p.technologies.map((t) => t.toLowerCase());
      return focusSkill.matchTerms.some((term) =>
        techs.some((tech) => tech.includes(term))
      );
    });
  }, [projects, focusSkill]);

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
            My Tech Stack
          </h2>
        </div>
      )}

      {/* Desktop Animated Solar/Lunar Orbit Stage */}
      <div className="hidden md:flex flex-col items-center w-full">
        <div className="relative w-full max-w-[680px] aspect-square rounded-[8px] border border-hairline overflow-hidden flex items-center justify-center select-none">
          {/* Full animated sky canvas */}
          <OrbitSkyCanvas theme={theme} />

          {/* Orbit stage */}
          <div className="relative z-10 w-[90%] h-[90%]">
            {/* Clean fine orbital rings (no compass numbers / no fake AU labels) */}
            {ORBIT_DEFS.map((orbit) => {
              const dimmed = activeOrbit !== null && activeOrbit !== orbit.key;
              return (
                <div
                  key={orbit.key}
                  aria-hidden="true"
                  className="absolute rounded-full pointer-events-none transition-opacity duration-300"
                  style={{
                    inset: `${orbit.radiusPct}%`,
                    border: isDark
                      ? '1px solid rgba(186, 230, 253, 0.22)'
                      : '1px solid rgba(2, 132, 199, 0.24)',
                    boxShadow: isDark
                      ? '0 0 18px rgba(56, 189, 248, 0.05) inset'
                      : '0 0 18px rgba(255, 255, 255, 0.35) inset',
                    opacity: dimmed ? 0.22 : 1,
                  }}
                />
              );
            })}

            {/* Center: Sun (Day mode) or Moon (Night mode) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              {isDark ? <MoonBody /> : <SunBody />}
            </div>

            {/* Continuously orbiting skill icons (never pause on hover) */}
            {ORBIT_DEFS.map((orbit) => {
              const skills = SKILLS[orbit.key];
              const dir = orbit.reverse ? 'reverse' : 'normal';
              const counterDir = orbit.reverse ? 'normal' : 'reverse';
              const dimmed = activeOrbit !== null && activeOrbit !== orbit.key;

              return skills.map((skill, i) => {
                const angleDeg = (360 / skills.length) * i;
                const isHovered = hoveredSkill?.name === skill.name;
                const isSelected = selectedSkill.name === skill.name;

                return (
                  <div
                    key={skill.name}
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                    style={{
                      transform: `rotate(${angleDeg}deg)`,
                      opacity: dimmed ? 0.24 : 1,
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        animation: `orbitSpin ${orbit.duration}s linear infinite`,
                        animationDirection: dir,
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`${skill.name} — ${skill.note}`}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        onFocus={() => setHoveredSkill(skill)}
                        onBlur={() => setHoveredSkill(null)}
                        onClick={() => setSelectedSkill(skill)}
                        className="absolute pointer-events-auto cursor-pointer focus:outline-none"
                        style={{
                          left: '50%',
                          top: `${orbit.radiusPct}%`,
                          width: orbit.iconSize,
                          height: orbit.iconSize,
                          marginLeft: -orbit.iconSize / 2,
                          marginTop: -orbit.iconSize / 2,
                          animation: `orbitSpin ${orbit.duration}s linear infinite`,
                          animationDirection: counterDir,
                          zIndex: isHovered ? 40 : isSelected ? 25 : 15,
                        }}
                      >
                        <div
                          className="relative w-full h-full flex items-center justify-center"
                          style={{
                            transform: `rotate(${-angleDeg}deg) scale(${isHovered ? 1.24 : isSelected ? 1.1 : 1})`,
                            transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                          }}
                        >
                          <span
                            className="relative w-full h-full rounded-full flex items-center justify-center transition-[box-shadow,border-color] duration-200"
                            style={{
                              background: isDark
                                ? skill.darkLogo
                                  ? 'rgba(241, 245, 249, 0.94)'
                                  : 'rgba(15, 23, 42, 0.88)'
                                : 'rgba(255, 255, 255, 0.96)',
                              border: `1.5px solid ${
                                isHovered || isSelected
                                  ? skill.color
                                  : isDark
                                  ? 'rgba(203, 213, 225, 0.35)'
                                  : 'rgba(148, 163, 184, 0.4)'
                              }`,
                              boxShadow: isHovered
                                ? `0 0 0 4px ${skill.color}28, 0 8px 22px rgba(10,16,24,0.28)`
                                : isDark
                                ? '0 4px 14px rgba(0,0,0,0.45)'
                                : '0 4px 14px rgba(15,23,42,0.12)',
                            }}
                          >
                            <img
                              src={skill.logo}
                              alt={skill.name}
                              className="object-contain pointer-events-none"
                              style={{
                                width: orbit.iconSize * 0.54,
                                height: orbit.iconSize * 0.54,
                              }}
                            />
                          </span>

                          {/* Lightweight tooltip floating cleanly beneath hovered icon */}
                          {isHovered && (
                            <span
                              className="pointer-events-none absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-[4px] bg-ink text-canvas font-mono text-[10px] whitespace-nowrap shadow-md"
                            >
                              {skill.name}
                            </span>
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

        {/* Clean orbit filter strip */}
        <div className="w-full max-w-[680px] mt-5 flex flex-wrap items-center justify-between gap-3">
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
                  className={`px-3 py-1.5 rounded-[4px] border font-mono text-[11px] transition-colors cursor-pointer ${
                    selected
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-hairline bg-surface text-ink-muted hover:text-ink hover:border-ink'
                  }`}
                >
                  {orbit.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-ink-muted">
            <span className="text-ink font-medium">{focusSkill.name}</span> · {focusSkill.note}
          </span>
        </div>

        {/* Linked projects bar */}
        {projects.length > 0 && (
          <div className="w-full max-w-[680px] mt-4 pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
              Used in →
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
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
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
