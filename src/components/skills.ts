import {
  SiC, SiSqlite, SiFastapi, SiScikitlearn, SiNumpy, SiOpencv, SiCplusplus, SiPython, SiJavascript, SiTypescript, SiReact, SiNodedotjs,
  SiTailwindcss, SiVite, SiExpress, SiPostgresql, SiSupabase, SiGit,
  SiGithub, SiVercel, SiDocker, SiHtml5, SiCss,
} from 'react-icons/si';
import { FiDatabase } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import kiran from '../data/kiran.json';

export interface Skill {
  name: string;
  icon: IconType;
  note: string;
  color: string;
  nightColor?: string;
  technology?: string;
}

export interface Orbit {
  label: string;
  radius: number;
  period: number;
  start: number;
  skills: Skill[];
}

export const orbits: Orbit[] = [
  {
    label: 'Languages', radius: 17.5, period: 33, start: 42,
    skills: [
      { name: 'C11', icon: SiC, color: '#246ba8', nightColor: '#7fbbea', note: 'Numerical methods and a portable C library' },
      { name: 'SQL', icon: FiDatabase, color: '#276a8c', nightColor: '#9ed3ec', note: 'Relational queries and transactions' },
      { name: 'C++', icon: SiCplusplus, color: '#1263a6', nightColor: '#72bafa', note: `${kiran.leetcode} LeetCode problems` },
      { name: 'Python', icon: SiPython, color: '#3776ab', nightColor: '#85bce7', note: 'Machine learning, computer vision and APIs' },
      { name: 'JavaScript', icon: SiJavascript, color: '#ffdb27', note: 'ES2023 and Web Workers' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6', note: 'Type-safe applications' },
    ],
  },
  {
    label: 'Libraries & frameworks', radius: 29.65, period: -55, start: 182,
    skills: [
      { name: 'React', icon: SiReact, color: '#007da0', nightColor: '#61dafb', note: 'Interactive interfaces in React 18 and 19' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#25793c', nightColor: '#80cd67', note: 'APIs and reverse proxies' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#007a97', nightColor: '#3cd2f5', note: 'Design tokens' },
      { name: 'Vite', icon: SiVite, color: '#8645dd', note: 'Development and production builds' },
      { name: 'FastAPI', icon: SiFastapi, color: '#00856e', note: 'Python inference APIs' },
      { name: 'OpenCV', icon: SiOpencv, color: '#a74231', nightColor: '#ff897c', note: 'Segmentation and image processing' },
      { name: 'scikit-learn', icon: SiScikitlearn, color: '#c36416', note: 'Clustering and classification' },
      { name: 'NumPy', icon: SiNumpy, color: '#23688e', nightColor: '#80c4e8', note: 'Array processing' },
      { name: 'Express', icon: SiExpress, color: 'var(--ink)', note: 'REST APIs and middleware' },
    ],
  },
  {
    label: 'Tools & data', radius: 42, period: 84, start: -29,
    skills: [
      { name: 'SQLite', icon: SiSqlite, color: '#166791', nightColor: '#92dafb', note: 'Read-only snapshots' },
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

