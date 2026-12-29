import { useState } from 'react';
import { FiArrowUpRight, FiRepeat } from 'react-icons/fi';
import type { Project } from '../data/projects';
import type { ThemeMode } from '../hooks/useTheme';
import CircularSkills from './CircularSkills';
import { orbits, type Skill } from './skills';
import './StackSection.css';

interface StackSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

function uses(project: Project, skill: Skill) {
  const tech = project.technologies;
  switch (skill.name) {
    case 'SQL': return tech.some(t => ['SQLite', 'PostgreSQL'].includes(t));
    case 'Git':
    case 'GitHub': return Boolean(project.links.github || project.links.githubLinks?.length);
    case 'Vercel': return project.links.demo?.includes('.vercel.app');
    default: return tech.includes(skill.technology ?? skill.name);
  }
}

export default function StackSection({ theme, onToggleTheme, projects, onSelectProject }: StackSectionProps) {
  const [matrix, setMatrix] = useState(false);
  const [selected, select] = useState(orbits[1].skills[0]);
  const [all, showAll] = useState(false);
  const linked = projects.filter(project => uses(project, selected));
  const SelectedIcon = selected.icon;
  function choose(skill: Skill) {
    select(skill);
    showAll(false);
  }

  const note = (
    <aside className="tool-note" key={selected.name} aria-label="Skill notes">
      <div aria-live="polite">
        <SelectedIcon aria-hidden="true" />
        <h3>{selected.name}</h3>
        <p>{selected.note}</p>
      </div>
      {linked.length > 0 ? <>
        <small>Used in {linked.length} {linked.length === 1 ? 'project' : 'projects'}</small>
        {linked.slice(0, all ? linked.length : 3).map(project => (
          <button key={project.id} type="button" aria-haspopup="dialog" onClick={() => onSelectProject(project)}>
            {project.name} <FiArrowUpRight />
          </button>
        ))}
        {linked.length > 3 && <button type="button" aria-expanded={all} onClick={() => showAll(!all)}>
          {all ? 'Show fewer' : 'Show ' + (linked.length - 3) + ' more'}
        </button>}
      </> : <small>{selected.name === 'C++' ? 'Practice · LeetCode' : 'Coursework & prototypes'}</small>}
    </aside>
  );

  return (
    <section id="skills" aria-labelledby="stack-heading" className="stack-sky">
      <div className="stack-title">
        <div>
          <h2 id="stack-heading">Stack</h2>
          <p>Pick a tool to see where I use it.{!matrix && ' Tap the sun or moon to change the sky.'}</p>
        </div>
        <button type="button" onClick={() => setMatrix(!matrix)} aria-label={matrix ? 'Swap to circular orbit view' : 'Swap to matrix view'}>
          <FiRepeat /> {matrix ? 'Orbit' : 'Matrix'} view
        </button>
      </div>
      <div className="stack-layout">
        {matrix ? (
          <div className="tool-matrix">
            {orbits.map(group => (
              <section key={group.label}>
                <h3>{group.label}</h3>
                {group.skills.map(skill => (
                  <div key={skill.name}>
                    <button type="button" aria-pressed={skill === selected} onClick={() => choose(skill)}>
                      <skill.icon aria-hidden="true" />{skill.name}
                    </button>
                    {skill === selected && <div className="inline-note">{note}</div>}
                  </div>
                ))}
              </section>
            ))}
          </div>
        ) : <CircularSkills theme={theme} onToggleTheme={onToggleTheme} skill={selected} setSkill={choose} />}
        {note}
      </div>
    </section>
  );
}
