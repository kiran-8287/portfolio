import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { RobotDrawing } from './StudioRobot';
import { portfolioData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { setSound, soundEnabled } from './effects';
import { FiVolume2, FiVolumeX, FiArrowUpRight, FiMenu, FiX, FiPause, FiPlay } from 'react-icons/fi';

interface NavbarProps {
  onOpenChat: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  paused: boolean;
  onToggleMotion: () => void;
}

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Stack', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = ({ onOpenChat, theme, onToggleTheme, paused, onToggleMotion }: NavbarProps) => {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 0.9, immediate: paused });
    } else {
      el.scrollIntoView({ behavior: 'instant' });
    }
  };

  const scrollTop = () => {
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9, immediate: paused });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const [audible, setAudible] = useState(soundEnabled);
  const speaker = (
    <button type="button" className="site-sound grid size-8 place-items-center cursor-pointer text-ink"
      aria-label="Site sound effects" aria-pressed={audible} title={audible ? 'Mute sound effects' : 'Enable sound effects'}
      onClick={() => { setSound(!audible); setAudible(!audible); }}>
      {audible ? <FiVolume2 /> : <FiVolumeX />}
    </button>
  );

  const motionLabel = paused ? 'Play sky and orbits' : 'Pause sky and orbits';
  const motionButton = scrolled && (
    <button type="button" className="motion-safe:grid hidden size-8 place-items-center cursor-pointer text-ink-muted hover:text-ink"
      onClick={onToggleMotion} aria-label={motionLabel} title={motionLabel}>
      {paused ? <FiPlay /> : <FiPause />}
    </button>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-canvas/95 border-hairline'
          : 'border-transparent dark:[--color-ink:#fff0d7] dark:[--color-ink-muted:#e5dfd7] [--color-ink-muted:#243a50]'
      }`}
    >
      <div className="mx-auto w-[88%] h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <button
          type="button"
          onClick={scrollTop}
          className="skv-wordmark group grid h-11 shrink-0 cursor-pointer place-items-center text-ink"
          aria-label="SKV — Scroll to top"
        >
          <svg viewBox="0 0 106 48" fill="currentColor" aria-hidden="true" className="w-[62px] sm:w-[70px]">
            {/* The K and V share a serif, and the lower arm sweeps under the V. */}
            <path d="M26 5v11h-2C22 9 18 6 13 6 9 6 6 8 6 11c0 8 22 6 22 19 0 7-6 12-15 12-5 0-8-2-10-2l-2 1V28h2c2 8 6 12 12 12 4 0 7-2 7-6 0-8-21-7-21-19C1 8 7 4 14 4c5 0 8 2 10 2z" />
            <path d="M29 5h19v2c-4 0-5 1-5 4v24c0 3 1 4 5 4v2H29v-2c4 0 5-1 5-4V11c0-3-1-4-5-4z" />
            <path d="M42 25 56 11q4-4-3-4V5h15v2c-3 0-5 1-9 5L43 28z" />
            <path className="origin-[48%_44%] motion-safe:transition-transform duration-300 ease-out motion-safe:group-hover:scale-x-115 motion-safe:group-focus-visible:scale-x-115"
              d="m47 23 6-6 12 16c7 9 14 13 27 8l.7 1.4C80 50 65 48 57 37Z" />
            <path d="M64 5h19v2c-4 0-5 1-4 4l8 19 7-18c1-3 0-5-5-5V5h15v2c-4 0-5 2-7 6L85 41h-3L69 11c-1-3-2-4-5-4z" />
          </svg>
        </button>

        {/* Desktop Nav */}
        {scrolled && <button type="button" className="nav-robot" onClick={() => { setMobileOpen(false); onOpenChat(); }}
          aria-label="Open chat with Kiran AI"><RobotDrawing pose="ready" heart={false} /></button>}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-accent transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Utility controls */}
        <div className="hidden md:flex items-center gap-2 lg:gap-5 shrink-0">
          {speaker}
          {motionButton}
          <button
            type="button"
            onClick={onToggleTheme}
            className="font-mono text-xs tracking-wide cursor-pointer transition-colors duration-150 active:scale-[0.97] whitespace-nowrap"
            aria-label={`Switch to ${theme === 'light' ? '2 AM Studio dark' : 'Drafting Paper light'} mode`}
            title={`Switch to ${theme === 'light' ? '2 AM Studio' : 'Drafting Paper'} mode`}
          >
            <span className={theme === 'light' ? 'text-ink font-semibold' : 'text-ink-muted'}>
              Paper
            </span>
            <span className="mx-1.5 text-ink-muted/60">/</span>
            <span className={theme === 'dark' ? 'text-ink font-semibold' : 'text-ink-muted'}>
              2 AM
            </span>
          </button>

          <a
            href={portfolioData.personal.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors duration-150 whitespace-nowrap"
          >
            <span>Resume</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          {speaker}
          {motionButton}
          <button
            type="button"
            onClick={onToggleTheme}
            className="font-mono text-[11px] px-2.5 py-1.5 rounded-[4px] border border-hairline text-ink bg-surface active:scale-[0.97] transition-transform cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? '2 AM Studio dark' : 'Drafting Paper light'} mode`}
          >
            {theme === 'light' ? '2 AM' : 'Paper'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-[4px] border border-hairline text-ink bg-surface active:scale-[0.97] transition-transform cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div data-lenis-prevent className="max-h-[calc(100dvh-4.1rem)] overflow-y-auto overscroll-contain md:hidden border-t border-hairline bg-canvas px-5 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`py-3.5 text-left font-display text-xl font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                  activeId === item.id ? 'text-accent' : 'text-ink'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-ink-muted">→</span>
              </button>
            ))}
            <a
              href={portfolioData.personal.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-left font-display text-xl font-semibold text-ink hover:text-accent flex items-center justify-between"
            >
              <span>Resume</span>
              <FiArrowUpRight className="w-5 h-5 text-ink-muted" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
