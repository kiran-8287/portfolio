import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import type { ThemeMode } from '../hooks/useTheme';
import { portfolioData } from '../data/portfolio';
import paper from '../assets/studio-paper-desk.webp';
import night from '../assets/studio-night-desk.webp';
import BirdFlock from './BirdFlock';
import { usePortfolioDialog } from '../hooks/usePortfolioDialog';
import StudioRobot from './StudioRobot';
import StudioMotion from './StudioMotion';
import './HeroSection.css';

interface HeroProps {
  theme: ThemeMode;
  onOpenChat: () => void;
  paused: boolean;
  onToggleMotion: () => void;
}

const links = portfolioData.personal.links;
const socials = [
  ['GitHub', links.github],
  ['LinkedIn', links.linkedin],
  ['Email', links.email],
];

// Registration coordinates follow the two matching 1824 x 862 illustrations.
function DeskDetails({ theme, background }: { theme: ThemeMode; background: string }) {
  return (
    <svg className="desk-details" viewBox="0 0 1824 862" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="steam" x2="0" y2="1">
          <stop stopColor="#fee4bc" stopOpacity="0" />
          <stop offset="1" stopColor="#fee4bc" stopOpacity=".8" />
        </linearGradient>
        {/* Match the laptop's front lip to the desk slope, fading to the original at the hinge and shadow. */}
        <linearGradient id="keyboard-edge" x2="0" y2="1">
          <stop stopColor="white" stopOpacity="0"/>
          <stop offset=".37" stopColor="white"/>
          <stop offset=".81" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id="keyboard-base" maskUnits="userSpaceOnUse" x="735" y="706" width="355" height="83">
          <rect x="735" y="706" width="355" height="83" fill="url(#keyboard-edge)"/>
        </mask>
      </defs>
      <g mask="url(#keyboard-base)">
        <image href={background} width="1824" height="862" transform="matrix(1 -.014 0 1 0 15.26)"/>
      </g>
      <g fill="none" stroke="url(#steam)" strokeWidth="3" strokeLinecap="round">
        <path className="cup-steam" d="M1285 702c14-23-23-25-4-49s-12-26-8-44"/>
        <path className="cup-steam" d="M1296 699c-14-24 24-28 9-48s2-25 12-38"/>
      </g>
      {theme === 'light' && (
        <g className="studio-flight" fill="#26425b">
          <BirdFlock />
        </g>
      )}
    </svg>
  );
}

function DeskClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <text x="228" y="3" fill="#ffcf85">{now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
  })}</text>;
}

export default function HeroSection({ theme, onOpenChat, paused, onToggleMotion }: HeroProps) {
  const lenis = useLenis();
  const robot = useRef<HTMLButtonElement>(null);
  const [code, setCode] = useState('');
  const heart = /<3|❤|💗/.test(code);
  const [editing, setEditing] = useState(false);
  const editor = usePortfolioDialog(editing);
  const [lit, setLit] = useState(false);
  const background = theme === 'dark' ? night : paper;

  function lookAtPointer(event: PointerEvent<HTMLElement>) {
    const bot = robot.current;
    if (!bot || paused || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = bot.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / window.innerWidth;
    const y = (event.clientY - rect.top - rect.height / 2) / window.innerHeight;
    bot.style.setProperty('--look-x', Math.tanh(x * 4) * -5 + 'px');
    bot.style.setProperty('--look-y', Math.tanh(y * 4) * 3 + 'px');
  }

  function explore() {
    const work = document.getElementById('projects');
    if (!work) return;
    if (lenis) lenis.scrollTo(work, { offset: -72, duration: 1, immediate: paused });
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
        <img src={background} width="1824" height="862" fetchPriority="high"
          alt="A laptop on a desk overlooking a campus in the hills of Palakkad" />
        <StudioMotion background={background}
          paused={paused} onToggle={onToggleMotion} />
        {theme === 'dark' && <div aria-hidden="true" className="sky-meteor studio-meteor" />}
        <DeskDetails theme={theme} background={background} />
        <label className="studio-laptop" htmlFor="studio-editor" title="Type on the laptop">
          <span className="sr-only">Type on the laptop</span>
        </label>
        <div className="studio-display">
          <svg viewBox="0 0 321 186" preserveAspectRatio="none" aria-hidden="true">
            <g transform="translate(20 16)">
              <g fill="#ff846d">
                <circle r="2.5"/><circle cx="12" r="2.5" fill="#ffcc73"/><circle cx="24" r="2.5" fill="#51dabc"/>
              </g>
              <text x="51" y="3" fill="#bad3eb"><tspan className="studio-type-hint">Click to type</tspan><tspan className="studio-file">studio.ts</tspan></text>
              <DeskClock />
              <path d="M-4 10h289" stroke="#819fcb" strokeOpacity=".35"/>
              <g fill="#d3e0fc" className="studio-code">
                <text y="28"><tspan fill="#f8aaec">const</tspan> ideas = [</text>
                <text x="16" y="44" fill="#ffd19c">'TechSearch',</text>
                <text x="16" y="60" fill="#ffd19c">'CrimeScope',</text>
                <text x="16" y="76" fill="#ffd19c">'NUMERIX'</text>
                <text y="92">]</text>
                <text y="117">ideas.<tspan fill="#7bdffc">forEach</tspan>(idea =&gt;</text>
                <text x="16" y="133"><tspan fill="#7bdffc">console</tspan>.log(idea)</text>
                <text y="149">)</text>
                <rect x="11" y="139" width="6" height="11" fill="#72f7de" />
              </g>
            </g>
          </svg>
          <textarea
            id="studio-editor"
            className="studio-editor"
            placeholder=" "
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            data-lenis-prevent
            value={code}
            onChange={event => setCode(event.target.value)}
            onClick={() => { if (matchMedia('(max-width: 760px)').matches) setEditing(true); }}
            onKeyDown={event => {
              if (event.key === 'Escape') event.currentTarget.blur();
            }}
          />
        </div>
        <button type="button" className="studio-lamp" aria-label="Boost desk light"
          aria-pressed={lit} title="Boost desk light" onClick={() => setLit(!lit)} />
        <StudioRobot hello={!editing && /\bhello\b/i.test(code)} ref={robot} heart={heart} paused={paused} />
      </div>
      <dialog ref={editor} className="desk-editor" data-lenis-prevent aria-label="Laptop scratchpad"
        onCancel={() => setEditing(false)}>
        <textarea spellCheck={false} autoCapitalize="off" placeholder="Type here to write on my laptop…"
          aria-label="Write on the laptop" value={code} onChange={e => setCode(e.target.value)} />
        <button type="button" onClick={() => setEditing(false)}>Done</button>
      </dialog>
    </section>
  );
}
