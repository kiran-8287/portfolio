import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import type { ThemeMode } from '../hooks/useTheme';
import { portfolioData } from '../data/portfolio';
import paper from '../assets/studio-paper-background.webp';
import night from '../assets/studio-night-background.webp';
import StudioRobot from './StudioRobot';
import StudioMotion from './StudioMotion';
import './HeroSection.css';

interface HeroProps {
  theme: ThemeMode;
  onOpenChat: () => void;
}

const links = portfolioData.personal.links;
const socials = [
  ['GitHub', links.github],
  ['LinkedIn', links.linkedin],
  ['Email', links.email],
];

// Registration coordinates follow the two matching 1672 x 941 illustrations.
function DeskDetails({ theme }: { theme: ThemeMode }) {
  return (
    <svg className="desk-details" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="meteor">
          <stop stopColor="#e3f6ff" />
          <stop offset="1" stopColor="#6ccefc" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="steam" x2="0" y2="1">
          <stop stopColor="#fee4bc" stopOpacity="0" />
          <stop offset="1" stopColor="#fee4bc" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <g transform="translate(907 579) rotate(-1.5) skewX(12)" fontFamily="monospace" fontSize="11">
        <g fill="#ff846d">
          <circle r="2.5"/><circle cx="9" r="2.5" fill="#ffcc73"/><circle cx="18" r="2.5" fill="#51dabc"/>
        </g>
        <text x="39" y="3" fill="#bad3eb"><tspan className="studio-type-hint">Click to type</tspan><tspan className="studio-file">studio.ts</tspan></text>
        <text x="159" y="3" fill="#ffcf85">{theme === 'dark' ? '02:07' : '08:07'}</text>
        <path d="M-4 10h211" stroke="#819fcb" strokeOpacity=".35"/>
        <g fill="#d3e0fc" className="studio-code">
          <text y="28"><tspan fill="#f8aaec">const</tspan> ideas = [</text>
          <text x="14" y="44" fill="#ffd19c">'TechSearch',</text>
          <text x="14" y="60" fill="#ffd19c">'CrimeScope',</text>
          <text x="14" y="76" fill="#ffd19c">'NUMERIX'</text>
          <text y="92">]</text>
          <text y="117">ideas.<tspan fill="#7bdffc">forEach</tspan>(idea =&gt;</text>
          <text x="14" y="133"><tspan fill="#7bdffc">console</tspan>.log(idea)</text>
          <text y="149">)</text>
          <rect x="10" y="140" width="5" height="10" fill="#72f7de" />
        </g>
      </g>
      <g fill="none" stroke="url(#steam)" strokeWidth="3" strokeLinecap="round">
        <path className="cup-steam" d="M897 754c14-23-23-25-4-49s-12-26-8-44"/>
        <path className="cup-steam" d="M908 751c-14-24 24-28 9-48s2-25 12-38"/>
      </g>
      {theme === 'dark' ? (
        <g className="studio-meteor">
          <circle cx="832" cy="146" r="1.7" fill="#fff7ec" />
          <path d="M832 146l85-34" stroke="url(#meteor)" strokeWidth="1.4"/>
        </g>
      ) : (
        <g className="studio-flight" fill="#26425b">
          {['translate(0 0)', 'translate(41 17) scale(.76)', 'translate(86 -9) scale(.57)'].map(pose => (
            <g key={pose} transform={pose}>
              <path d="M-4 0Q-2-2 2 0L6 0L3 1L5 2Q0 2-4 0" />
              <path className="studio-wings" d="M0 1Q-3-6-14-7Q-5-7 0-2Q5-9 14-10Q5-7 1 1Z" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export default function HeroSection({ theme, onOpenChat }: HeroProps) {
  const lenis = useLenis();
  const robot = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  const [heart, setHeart] = useState(false);
  const [lit, setLit] = useState(false);
  const background = theme === 'dark' ? night : paper;

  function lookAtPointer(event: PointerEvent<HTMLElement>) {
    const bot = robot.current;
    if (!bot || paused || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = bot.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / window.innerWidth;
    const y = (event.clientY - rect.top - rect.height / 2) / window.innerHeight;
    bot.style.setProperty('--look-x', Math.tanh(x * 4) * 5 + 'px');
    bot.style.setProperty('--look-y', Math.tanh(y * 4) * 3 + 'px');
  }

  function explore() {
    const work = document.getElementById('projects');
    if (!work) return;
    if (lenis) lenis.scrollTo(work, { offset: -72, duration: 1 });
    else work.scrollIntoView({ behavior: 'instant' });
  }

  return (
    <section className="studio" aria-labelledby="studio-name" onPointerMove={lookAtPointer}
      onPointerLeave={() => {
        robot.current?.style.removeProperty('--look-x');
        robot.current?.style.removeProperty('--look-y');
      }}>
      <div className="studio-copy">
        <h1 id="studio-name">{portfolioData.personal.name}</h1>
        <p>I turn late-night “what ifs” into working software.</p>
        <div className="studio-actions">
          <button type="button" onClick={explore}>Explore work <FiArrowDown /></button>
          <button type="button" onClick={onOpenChat}>Ask Kiran AI <FiArrowUpRight /></button>
        </div>
      </div>
      <div className="studio-social">
        {socials.map(([label, href]) => (
          <a key={label} href={href} target={href.startsWith('https') ? '_blank' : undefined} rel="noreferrer">
            {label} <FiArrowUpRight />
          </a>
        ))}
      </div>
      <div className="studio-scene">
        <img src={background} width="1672" height="941" fetchPriority="high"
          alt="A laptop on a desk overlooking a campus in the hills of Palakkad" />
        <StudioMotion background={background} night={theme === 'dark'}
          paused={paused} onToggle={() => setPaused(value => !value)} />
        <DeskDetails theme={theme} />
        <label className="studio-laptop" htmlFor="studio-editor" title="Type on the laptop">
          <span className="sr-only">Type on the laptop</span>
        </label>
        <textarea
          id="studio-editor"
          className="studio-editor"
          placeholder=" "
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          data-lenis-prevent
          onChange={event => setHeart(/<3|❤|💗/.test(event.currentTarget.value))}
          onKeyDown={event => {
            if (event.key === 'Escape') event.currentTarget.blur();
          }}
        />
        <button type="button" className="studio-lamp" aria-label="Boost desk light"
          aria-pressed={lit} title="Boost desk light" onClick={() => setLit(!lit)} />
        <StudioRobot ref={robot} heart={heart} paused={paused} />
      </div>
    </section>
  );
}
