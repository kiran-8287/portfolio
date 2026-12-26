import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { useLenis } from 'lenis/react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import HeroFlowField from './HeroFlowField';

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger, ScrambleTextPlugin);

interface HeroSectionProps {
  theme: ThemeMode;
  onOpenChat: () => void;
}

const SCRAMBLE_WORDS = ['systems', 'pipelines', 'AI tools', '2 AM ideas'];

const HeroSection = ({ theme, onOpenChat }: HeroSectionProps) => {
  const { personal } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scrambleRef = useRef<HTMLSpanElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      let split: SplitText | undefined;
      let cycleTl: gsap.core.Timeline | undefined;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        document.fonts.ready.then(() => {
          if (!headlineRef.current) return;
          split = SplitText.create(headlineRef.current, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 108,
                opacity: 0,
                duration: 0.85,
                stagger: 0.085,
                ease: 'power4.out',
                clearProps: 'transform',
              });
            },
          });
        });

        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        // Subtle scramble word rotation (systems -> pipelines -> AI tools -> 2 AM ideas)
        if (scrambleRef.current) {
          cycleTl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, delay: 1.8 });
          SCRAMBLE_WORDS.slice(1)
            .concat(SCRAMBLE_WORDS[0])
            .forEach((word) => {
              cycleTl!.to(scrambleRef.current!, {
                duration: 0.75,
                scrambleText: {
                  text: word,
                  chars: '01_/<>{}[]',
                  speed: 0.55,
                  revealDelay: 0.12,
                },
                ease: 'none',
              });
              cycleTl!.to({}, { duration: 2.2 });
            });
        }

        // Scroll parallax on portrait wrapper
        if (portraitWrapRef.current && sectionRef.current) {
          gsap.to(portraitWrapRef.current, {
            y: 34,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }
      });

      return () => {
        cycleTl?.kill();
        split?.revert();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  // Lightweight 3D tilt on portrait hover
  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = portraitCardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: px * 8,
      rotateX: -py * 8,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handlePortraitLeave = () => {
    const card = portraitCardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  const scrollToWork = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-24 border-b border-hairline overflow-x-clip"
    >
      <HeroFlowField theme={theme} />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7 space-y-7">
            <h1
              ref={headlineRef}
              className="font-display font-bold text-[clamp(2.55rem,5.8vw,4.5rem)] leading-[1.04] tracking-[-0.035em] text-ink"
            >
              I build{' '}
              <span className="relative inline-block">
                <span ref={scrambleRef}>systems</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-[0.06em] h-[3px] md:h-[4px] bg-accent"
                />
              </span>
              <br />
              that don&apos;t stay
              <br />
              in my head.
            </h1>

            <p className="hero-stagger text-base md:text-lg text-ink-muted leading-relaxed max-w-[54ch]">
              I&apos;m Sai Kiran Vullengala. Energetic on the inside, slightly sleep-deprived
              on the outside. I build full-stack apps, X-ray pipelines, and whatever
              &ldquo;what if...&rdquo; won&apos;t leave me alone at 2 AM.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-accent text-accent-ink font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] duration-150 cursor-pointer"
              >
                <span>Explore Work</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenChat}
                className="text-sm font-medium text-ink border-b border-ink pb-0.5 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer active:scale-[0.97]"
              >
                Ask Kiran AI
              </button>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-hairline/70 max-w-md font-mono text-xs text-ink-muted">
              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors duration-150"
              >
                GitHub <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors duration-150"
              >
                LinkedIn <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={personal.links.email}
                className="inline-flex items-center gap-1 hover:text-ink transition-colors duration-150"
              >
                Email <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right editorial portrait with face properly framed */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div
              ref={portraitWrapRef}
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              className="hero-stagger w-full max-w-[340px] md:max-w-[380px]"
            >
              <div
                ref={portraitCardRef}
                className="border border-hairline bg-surface p-2 rounded-[4px] will-change-transform"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface-muted rounded-[2px]">
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-full h-full object-cover object-[55%_82%]"
                    loading="eager"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 pb-1 px-1 font-mono text-[11px] text-ink-muted tabular-nums">
                  <span>Occasional bug whisperer</span>
                  <span>:)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
