import { playSound } from './effects';
import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUp, FiArrowUpRight,
  FiMaximize, FiMinimize,
} from 'react-icons/fi';
import type { Project } from '../data/projects';
import laptop from '../assets/work-laptop.webp';
import { CafeDemo, CrimeDemo, GrainDemo, NumerixDemo, SearchDemo } from './ProjectDemos';
import ProjectIcon from './ProjectIcon';
import './ProjectsSection.css';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const projectDemos = [
  {
    id: 'nescafe-iitpkd', label: 'Nescafé', Demo: CafeDemo,
    title: <>Nescafé <em>IITPKD</em></>,
    story: 'I built our campus café’s ordering system for 1,500+ users. Order from your phone and the kitchen sees it in under half a second.',
  },
  {
    id: 'techsearch', label: 'TechSearch', Demo: SearchDemo,
    story: 'One coding question, two open tabs. I built a search engine that checks MDN and Stack Overflow together and compares how algorithms rank the answers.',
  },
  {
    id: 'grain-quality-analyzer', label: <>Grain<span className="hidden sm:inline"> Quality</span></>, Demo: GrainDemo,
    title: <>Grain Quality <em>Analyzer</em></>,
    story: 'How much of a handful of rice is broken? I built a tool that counts grains from a photo and lets you check each one it flagged.',
  },
  {
    id: 'crimescope', label: 'CrimeScope', Demo: CrimeDemo,
    story: 'I turned district crime reports into an interactive map of India. Here’s how Pune Rural and Jaipur Rural compare in the 2024 data.',
  },
  {
    id: 'numerix', label: 'NUMERIX', Demo: NumerixDemo,
    story: 'I worked on three root-finding methods in our C library. Try bisection here and watch the interval shrink around the answer.',
  },
];

const filters = ['All', 'AI & data', 'Full-stack', 'Systems'] as const;
type Filter = typeof filters[number];

function classifyProject(id: string): Filter {
  if (['techsearch', 'grain-quality-analyzer', 'crimescope', 'termsguard', 'fin-voice'].includes(id)) {
    return 'AI & data';
  }
  if (['numerix', 'vehant-xray', 'rubiks'].includes(id)) return 'Systems';
  return 'Full-stack';
}

const number = (index: number) => String(index + 1).padStart(2, '0');

function Showcase({ projects, onSelectProject }: ProjectsSectionProps) {
  const [index, select] = useState(0);
  function setIndex(next: number) {
    if (next !== index) playSound('key');
    select(next);
  }
  const [expanded, setExpanded] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const features = projectDemos.flatMap(demo => {
    const project = projects.find(p => p.id === demo.id);
    return project ? [{ ...demo, project }] : [];
  });
  if (!features.length) return null;
  const active = index % features.length;
  const { Demo, project } = features[active];
  const wrap = (i: number) => (i + features.length) % features.length;

  return (
    <>
      <div className={expanded ? 'work-stage-row expanded' : 'work-stage-row'}
        onTouchStart={event => {
          const finger = event.touches[0];
          touch.current = event.touches.length === 1 && !(event.target as Element).closest('button, input, a')
            ? { x: finger.clientX, y: finger.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const finger = event.changedTouches[0];
          const dx = touch.current.x - finger.clientX;
          const dy = touch.current.y - finger.clientY;
          touch.current = null;
          if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) setIndex(wrap(active + Math.sign(dx)));
        }}
      >
        {/* Stacking the copy reserves the tallest story's height, even on small screens. */}
        <div className="work-stories" aria-live="polite">
          {features.map(({ id, title, story, project: item }, i) => (
            <div className="work-story" key={id} inert={i !== active} aria-hidden={i !== active}>
              <div className="work-category">{item.category}</div>
              <h3>{title ?? item.name}</h3>
              <p>{story}</p>
              <div className="work-tools">{item.technologies.slice(0, 3).join('  ·  ')}</div>
              <div className="work-actions">
                <button onClick={() => onSelectProject(item)} aria-haspopup="dialog">
                  View project <FiArrowRight />
                </button>
                {item.links.github && (
                  <a className="work-link" href={item.links.github} target="_blank" rel="noopener noreferrer">
                    <span>Source code</span> <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="work-stage">
          <img src={laptop} alt="" loading="lazy" decoding="async" width="1536" height="1024" />
          <div className="work-screen" id="work-demo" role="group" aria-label={project.name + ' interactive demo'}>
            <Demo />
          </div>
        </div>
        <button className="work-expand" aria-expanded={expanded} aria-controls="work-demo"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? <><FiMinimize /> Return to laptop</> : <><FiMaximize /> Enlarge demo</>}
        </button>
        <div className="work-note" aria-hidden="true">
          Try it here
          <svg viewBox="0 0 70 48" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.65">
            <path d="M2 5Q45 1 60 38M47 33L61 40L62 26" />
          </svg>
        </div>
      </div>
      <div className="work-shelf">
        <div className="work-tabs" role="group" aria-label="Featured projects"
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const buttons = Array.from(event.currentTarget.querySelectorAll('button'));
            const current = buttons.indexOf(event.target as HTMLButtonElement);
            const keys: Record<string, number> = {
              ArrowLeft: wrap(current - 1), ArrowRight: wrap(current + 1), Home: 0, End: features.length - 1,
            };
            if (!Object.hasOwn(keys, event.key)) return;
            event.preventDefault();
            setIndex(keys[event.key]);
            buttons[keys[event.key]].focus({ preventScroll: true });
          }}
        >
          {features.map(({ id, label, project: item }, i) => (
            <button key={id} aria-pressed={active === i} aria-label={item.name} onClick={() => setIndex(i)}>
              <ProjectIcon id={id} />
              <span><small>{number(i)}</small>{label}</span>
            </button>
          ))}
        </div>
        <div className="work-pager">
          <button aria-label="Previous project" onClick={() => setIndex(wrap(active - 1))}><FiArrowLeft /></button>
          <button aria-label="Next project" onClick={() => setIndex(wrap(active + 1))}><FiArrowRight /></button>
        </div>
      </div>
    </>
  );
}

export default function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const section = useRef<HTMLElement>(null);
  const featuredIds = projectDemos.map(demo => demo.id);
  const ordered = [
    ...featuredIds.flatMap(id => projects.filter(project => project.id === id)),
    ...projects.filter(project => !featuredIds.includes(project.id)),
  ];

  useEffect(() => {
    // Filtering the index and enlarging the demo move the scroll triggers below Work.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh(true));
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={section} className="selected-work" aria-labelledby="work-title">
      <div className="work-feature">
        <div className="work-heading">
          <h2 id="work-title">Selected work</h2>
          <a className="work-link" href="#project-index" onClick={() => setFilter('All')}>
            All {projects.length} projects <FiArrowDown />
          </a>
        </div>
        <Showcase projects={projects} onSelectProject={onSelectProject} />
      </div>
      <div className="work-index" id="project-index">
        <div className="work-heading">
          <h3>Project archive</h3>
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map(label => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="work-list" key={filter}>
          {ordered.map((item, i) => filter === 'All' || classifyProject(item.id) === filter ? (
            <button key={item.id} onClick={() => onSelectProject(item)} aria-haspopup="dialog">
              <small>{number(i)}</small>
              <ProjectIcon id={item.id} />
              <span>{item.name}</span>
              <small>{item.category}</small>
              <FiArrowUpRight />
            </button>
          ) : null)}
        </div>
        <a className="work-link" href="#projects">Back to selected work <FiArrowUp /></a>
      </div>
    </section>
  );
}
