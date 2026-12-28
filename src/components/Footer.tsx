import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { FooterStamp } from './FooterStamps';
import './Footer.css';

const chapters = [
  ['home', 'Home', 'Back to the desk where it all started.'],
  ['about', 'About', 'A few pages from my notebook.'],
  ['projects', 'Work', 'What came out of those late nights.'],
  ['experience', 'Experience', 'Next stop, the experience line.'],
  ['skills', 'Stack', 'A quick spin around my stack.'],
  ['contact', 'Contact', 'One last postcard before you go.'],
] as const;

const { personal } = portfolioData;
const links = [
  ['GitHub', personal.links.github],
  ['LinkedIn', personal.links.linkedin],
  ['Email', 'mailto:' + personal.email],
  ['Resume', personal.links.resume],
];

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <time dateTime={now.toISOString()}>{clock.format(now)} IST</time>;
}

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  paused: boolean;
  onToggleMotion: () => void;
}

export default function Footer({ theme, onToggleTheme, paused, onToggleMotion }: FooterProps) {
  const lenis = useLenis();
  const [hint, setHint] = useState('');

  function visit(id: string) {
    const home = id === 'home';
    const target = home ? document.querySelector('main') : document.getElementById(id);
    if (!target) return;
    const instant = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) {
      lenis.scrollTo(home ? 0 : target, { offset: home ? 0 : -72, duration: 1, immediate: instant });
    } else {
      window.scrollTo({
        top: home ? 0 : target.getBoundingClientRect().top + window.scrollY - 72,
        behavior: instant ? 'instant' : 'smooth',
      });
    }
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  return (
    <footer className="stamp-footer">
      <div className="stamp-album">
        <div className="stamp-signoff">
          <div>
            <h2>Thanks for <em>stopping by.</em></h2>
            <p><span key={hint}>{hint || 'Pick a stamp to revisit a chapter.'}</span></p>
          </div>
          <div className="stamp-controls">
            <button type="button" aria-label={paused ? 'Play animations' : 'Pause animations'} onClick={onToggleMotion}>
              {paused ? <FiPlay /> : <FiPause />}
            </button>
            <button type="button" aria-label="2 AM mode" aria-pressed={theme === 'dark'} onClick={onToggleTheme}>
              <span>Paper</span> / <span>2 AM</span>
            </button>
          </div>
        </div>

        <nav aria-label="Portfolio chapters" className="stamp-row">
          {chapters.map(([id, title, description], index) => (
            <button type="button" key={id} className={'chapter-stamp stamp-' + id}
              onClick={() => visit(id)}
              onPointerEnter={e => { if (e.pointerType === 'mouse') setHint(description); }}
              onPointerLeave={() => setHint('')}
              onFocus={() => setHint(description)} onBlur={() => setHint('')}>
              <span className="stamp-paper">
                <span className="stamp-picture" aria-hidden="true">
                  <FooterStamp chapter={id} />
                  <b>0{index + 1}</b>
                </span>
                <span className="stamp-caption">{title}</span>
              </span>
            </button>
          ))}
        </nav>

        <div className="stamp-credit">
          <span className="stamp-signature">{personal.name}</span>
          <div className="stamp-links">
            {links.map(([label, href]) => (
              <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">
                {label}<FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
          <button type="button" onClick={() => visit('home')}>
            Back to top
            <svg aria-hidden="true" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
              <path d="M2 14 32 2 22 32 14 21 2 14Z" />
              <path d="M14 21 32 2 10 18 9 28 15 23" fill="var(--stamp-red)" />
            </svg>
          </button>
        </div>
        <div className="stamp-bottom">
          <span>© {new Date().getFullYear()} {personal.name}</span>
          <span>Palakkad, India · <LocalTime /></span>
        </div>
      </div>
    </footer>
  );
}
