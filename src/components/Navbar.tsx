import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { portfolioData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { FiArrowUpRight, FiMenu, FiX, FiPause, FiPlay } from 'react-icons/fi';

interface NavbarProps {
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

const Navbar = ({ theme, onToggleTheme, paused, onToggleMotion }: NavbarProps) => {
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
      lenis.scrollTo(el, { offset: -72, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollTop = () => {
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
          className="font-display font-extrabold text-2xl tracking-[-0.065em] text-ink hover:text-accent transition-colors duration-150 cursor-pointer whitespace-nowrap"
          aria-label="Scroll to top"
        >
          SKV
        </button>

        {/* Desktop Nav */}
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
        <div className="flex md:hidden items-center gap-3">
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
        <div className="md:hidden border-t border-hairline bg-canvas px-5 py-5">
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
