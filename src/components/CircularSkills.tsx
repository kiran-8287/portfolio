import { useState, type CSSProperties } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import {
  SiCplusplus, SiPython, SiJavascript, SiTypescript, SiReact, SiNodedotjs,
  SiTailwindcss, SiVite, SiExpress, SiPostgresql, SiSupabase, SiGit,
  SiGithub, SiVercel, SiDocker, SiHtml5, SiCss,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import kiran from '../data/kiran.json';
import type { Project } from '../data/projects';
import type { ThemeMode } from '../hooks/useTheme';
import './CircularSkills.css';

interface Skill {
  name: string;
  icon: IconType;
  note: string;
  color: string;
  nightColor?: string;
  technology?: string;
}

interface Orbit {
  label: string;
  radius: number;
  period: number;
  start: number;
  skills: Skill[];
}

const orbits: Orbit[] = [
  {
    label: 'Languages', radius: 17.25, period: 33, start: 42,
    skills: [
      { name: 'C++', icon: SiCplusplus, color: '#1263a6', note: `${kiran.leetcode} LeetCode problems` },
      { name: 'Python', icon: SiPython, color: '#3776ab', note: 'Machine learning, computer vision and APIs' },
      { name: 'JavaScript', icon: SiJavascript, color: '#ffdb27', note: 'ES2023 and Web Workers' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6', note: 'Type-safe applications' },
    ],
  },
  {
    label: 'Frameworks', radius: 29.65, period: -55, start: 182,
    skills: [
      { name: 'React', icon: SiReact, color: '#007da0', nightColor: '#61dafb', note: 'Interactive interfaces in React 18 and 19' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#25793c', nightColor: '#80cd67', note: 'APIs and reverse proxies' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#007a97', nightColor: '#3cd2f5', note: 'Design tokens' },
      { name: 'Vite', icon: SiVite, color: '#8645dd', note: 'Development and production builds' },
      { name: 'Express', icon: SiExpress, color: 'var(--ink)', note: 'REST APIs and middleware' },
    ],
  },
  {
    label: 'Tools & data', radius: 42, period: 84, start: -29,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#225b89', nightColor: '#92c9fa', note: 'Triggers and transactions' },
      { name: 'Supabase', icon: SiSupabase, color: '#00855d', nightColor: '#46e5a0', note: 'Realtime updates and authentication' },
      { name: 'Git', icon: SiGit, color: '#ec4b2b', note: 'Version control' },
      { name: 'GitHub', icon: SiGithub, color: 'var(--ink)', note: 'Continuous integration and pull requests' },
      { name: 'Vercel', icon: SiVercel, color: 'var(--ink)', note: 'Deployments' },
      { name: 'Docker', icon: SiDocker, color: '#0066b6', nightColor: '#5bbcff', note: 'Containerized pipelines' },
      { name: 'HTML5', icon: SiHtml5, color: '#df451a', note: 'Semantic HTML', technology: 'HTML' },
      { name: 'CSS', icon: SiCss, color: '#6534b6', nightColor: '#bc8cff', note: 'Responsive layouts' },
    ],
  },
];

interface CircularSkillsProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export default function CircularSkills({ theme, onToggleTheme, projects, onSelectProject }: CircularSkillsProps) {
  const [active, setActive] = useState<Orbit | null>(null);
  const [skill, setSkill] = useState(orbits[1].skills[0]);
  const [hover, setHover] = useState<Skill | null>(null);
  const linked = projects.filter(project => project.technologies.includes(skill.technology ?? skill.name));
  const night = theme === 'dark';
  const toggleLabel = night ? 'Switch to Paper' : 'Switch to 2 AM';

  return (
    <div className="skill-orbits">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <linearGradient id="python-colors" x1=".25" y1=".3" x2=".75" y2=".7">
            <stop offset=".48" stopColor="#3776ab" />
            <stop offset=".5" stopColor="#ffd444" />
          </linearGradient>
          <linearGradient id="vite-colors" x2=".6" y2="1">
            <stop stopColor="#28c1ff" />
            <stop offset="1" stopColor="#9239ff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="orbit-stage">
        <button type="button" className="orbit-center" onClick={onToggleTheme}
          aria-label={toggleLabel} title={toggleLabel}>
          <span className="orbit-sun" />
          <span className="orbit-moon" />
        </button>
        {orbits.map(orbit => (
          <div key={orbit.label} className="orbit-ring"
            data-muted={!!active && active !== orbit}
            style={{
              '--radius': orbit.radius + 'cqw',
              '--period': Math.abs(orbit.period) + 's',
              '--direction': orbit.period > 0 ? 'normal' : 'reverse',
              '--counter': orbit.period > 0 ? 'reverse' : 'normal',
            } as CSSProperties}>
            {orbit.skills.map((item, i) => {
              const Icon = item.icon;
              const angle = orbit.start + i * 360 / orbit.skills.length;
              return (
                <div key={item.name} className="orbit-spoke" style={{ '--angle': angle + 'deg' } as CSSProperties}>
                  <div className="orbit-upright">
                    <button type="button" className="orbit-tool" aria-label={item.name}
                      aria-pressed={skill === item} data-skill={item.name}
                      onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(item); }}
                      onPointerLeave={() => setHover(null)}
                      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setHover(item); }}
                      onBlur={() => setHover(null)}
                      onClick={() => {
                        setSkill(item);
                        setHover(null);
                        if (active && active !== orbit) setActive(null);
                      }}>
                      <Icon aria-hidden="true" color={night && item.nightColor ? item.nightColor : item.color} />
                    </button>
                    {hover === item && <span className="orbit-tip">{item.name}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="orbit-groups" role="group" aria-label="Highlight an orbit">
        {orbits.map(orbit => (
          <button type="button" key={orbit.label} aria-pressed={orbit === active}
            onClick={() => {
              setActive(orbit === active ? null : orbit);
              if (orbit !== active) setSkill(orbit.skills[0]);
            }}>{orbit.label}</button>
        ))}
      </div>
      <div className="orbit-detail">
        <p aria-live="polite"><strong>{skill.name}</strong> <span>{skill.note}</span></p>
        {linked.length > 0 && (
          <div className="orbit-projects">
            <span>Used in</span>
            {linked.map(project => (
              <button key={project.id} type="button" onClick={() => onSelectProject(project)}>
                {project.name} <FiArrowUpRight aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
