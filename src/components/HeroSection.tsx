import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import type { ThemeMode } from '../hooks/useTheme';
import { portfolioData } from '../data/portfolio';
import paper from '../assets/studio-paper.webp';
import night from '../assets/studio-night.webp';
import StudioRobot from './StudioRobot';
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
        <text x="39" y="3" fill="#bad3eb">studio.ts</text>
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
      <g className="studio-stars" stroke="#fff5d3">
        <path d="M730 64v14m-7-7h14M1065 303v10m-5-5h10M481 148v8m-4-4h8" />
      </g>
      <g className="studio-meteor">
        <circle cx="832" cy="146" r="2.4" fill="#fff7ec" />
        <path d="M832 146l120-48" stroke="url(#meteor)" strokeWidth="2"/>
      </g>
    </svg>
  );
}

export default function HeroSection({ theme, onOpenChat }: HeroProps) {
  const lenis = useLenis();
  const robot = useRef<HTMLButtonElement>(null);
  const [lit, setLit] = useState(false);

  function lookAtPointer(event: PointerEvent<HTMLElement>) {
    const bot = robot.current;
    if (!bot || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = bot.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / window.innerWidth;
    const y = (event.clientY - rect.top - rect.height / 2) / window.innerHeight;
    bot.style.setProperty('--look-x', Math.tanh(x * 4) * 8 + 'px');
    bot.style.setProperty('--look-y', Math.tanh(y * 4) * 5 + 'px');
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
        <h1 id="studio-name">Sai Kiran<br />Vullengala</h1>
        <p>I build full-stack apps, X-ray pipelines,<br className="studio-break" /> and the ideas that keep me up at 2 AM.</p>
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
        <img src={theme === 'dark' ? night : paper} width="1672" height="941" fetchPriority="high"
          alt="Sai Kiran working at his laptop above a campus in the hills of Palakkad" />
        <DeskDetails theme={theme} />
        <button type="button" className="studio-lamp" aria-label="Boost desk light"
          aria-pressed={lit} title="Boost desk light" onClick={() => setLit(!lit)} />
        <button ref={robot} className="studio-robot" type="button" aria-label="Open chat with Kiran AI"
          onClick={onOpenChat} title="Ask Kiran AI">
          <StudioRobot />
        </button>
      </div>
    </section>
  );
}
