import { useState, type CSSProperties } from 'react';
import { orbits, type Skill, type Orbit } from './skills';
import type { ThemeMode } from '../hooks/useTheme';
import './CircularSkills.css';

interface CircularSkillsProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  skill: Skill;
  setSkill: (skill: Skill) => void;
}

export default function CircularSkills({ theme, onToggleTheme, skill, setSkill }: CircularSkillsProps) {
  const [active, setActive] = useState<Orbit | null>(null);
  const [hover, setHover] = useState<Skill | null>(null);
  const [meteor, setMeteor] = useState(0);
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
        <button type="button" className="orbit-center" onClick={() => { if (night) setMeteor(n => n + 1); onToggleTheme(); }}
          aria-label={toggleLabel} title={toggleLabel}>
          <span className="orbit-sun" />
          <span className="orbit-moon" />
        </button>
        {meteor > 0 && <i key={meteor} className="orbit-meteor" aria-hidden="true" onAnimationEnd={() => setMeteor(0)} />}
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
    </div>
  );
}
