import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import { FiArrowUp } from 'react-icons/fi';
import robotVideo from '../assets/robot.mp4';
import robotImg from '../assets/robot.png';

interface FloatingDockProps {
  onOpenChat: () => void;
}

const RADIUS = 19;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const FloatingDock = ({ onOpenChat }: FloatingDockProps) => {
  const [showTop, setShowTop] = useState(false);
  const [overContactOrFooter, setOverContactOrFooter] = useState(false);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setOverContactOrFooter(visible.size > 0);
    });
    document.querySelectorAll('#contact-postcard, .stamp-footer').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const lenis = useLenis(({ progress, scroll }) => {
    if (progressCircleRef.current) {
      const offset = CIRCUMFERENCE * (1 - progress);
      progressCircleRef.current.style.strokeDashoffset = String(offset);
    }
    const visible = scroll > 320;
    setShowTop((prev) => (prev === visible ? prev : visible));
  });

  useEffect(() => {
    const onScroll = () => {
      if (lenis) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
      }
      setShowTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lenis]);

  const scrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div hidden={!showTop} className={`fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5 transition-opacity duration-200 motion-reduce:transition-none ${
      overContactOrFooter ? 'max-[801px]:opacity-0 max-[801px]:invisible' : ''
    }`}>
      {/* Scroll progress BackToTop ring */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Back to top"
        className={`relative w-11 h-11 rounded-full bg-surface border border-hairline text-ink flex items-center justify-center cursor-pointer transition-[opacity,transform,border-color] duration-200 hover:border-ink active:scale-[0.95] ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 44 44"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r={RADIUS}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
            ref={progressCircleRef}
          />
        </svg>
        <FiArrowUp className="w-4 h-4 relative z-10" aria-hidden="true" />
      </button>

      {/* Kiran AI animated trigger */}
      <button
        type="button"
        onClick={onOpenChat}
        aria-label="Open chat with Kiran AI"
        className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full border-2 border-accent/70 bg-surface overflow-visible cursor-pointer shadow-sm kiran-orb-pulse transition-transform duration-150 hover:scale-[1.08] active:scale-[0.95]"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-ink">
          <video
            src={robotVideo}
            poster={robotImg}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-110"
          />
        </div>

        <span className="hidden sm:inline-block absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-ink text-canvas font-mono text-[11px] font-medium px-2.5 py-1 rounded-[4px] whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 shadow-sm">
          Ask Kiran AI
        </span>
      </button>
    </div>
  );
};

export default FloatingDock;
