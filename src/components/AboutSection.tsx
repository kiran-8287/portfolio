import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from 'lenis/react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { notebookSpreads } from './notebookSpreads';
import './AboutSection.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function AboutSection({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [rested, setRested] = useState(false);
  const book = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const focusAfter = useRef<'next' | 'back' | null>(null);
  const lenis = useLenis();
  const spreads = notebookSpreads(rested, () => setRested(value => !value));
  const backward = target !== null && target < index;

  // Keep the two exposed pages still. Only the double-sided sheet rotates.
  useGSAP(() => {
    if (target === null) return;
    const start = backward ? -180 : 0;
    const timeline = gsap.timeline({
      onComplete: () => {
        setIndex(target);
        setTarget(null);
      },
    });
    timeline.fromTo('.leaf', { rotationY: start }, {
      rotationY: -180 - start, duration: 0.82, ease: 'sine.inOut',
    });
    timeline.fromTo('.leaf-shade', { opacity: 0 }, {
      opacity: 0.8, duration: 0.41, repeat: 1, yoyo: true, ease: 'sine.inOut',
    }, 0);
    timeline.fromTo('.cast-shadow', { opacity: 0, scaleX: 1, xPercent: backward ? 0 : 100 }, {
      opacity: 0.6, scaleX: 0.34, xPercent: 50, duration: 0.41, ease: 'sine.in',
    }, 0).to('.cast-shadow', {
      opacity: 0, scaleX: 1, xPercent: backward ? 100 : 0, duration: 0.41, ease: 'sine.out',
    }, 0.41);
  }, { scope: book, dependencies: [target, backward], revertOnUpdate: true });

  useLayoutEffect(() => {
    if (!focusAfter.current || target !== null) return;
    // Stacked spreads have different heights, changing the sections below.
    if (window.matchMedia('(max-width: 840px)').matches) ScrollTrigger.refresh(true);
    const root = book.current;
    const button = root?.querySelector<HTMLButtonElement>('.' + focusAfter.current)
      ?? root?.querySelector<HTMLButtonElement>('.next');
    if (document.activeElement === document.body || root?.contains(document.activeElement)) {
      button?.focus({ preventScroll: true });
    }
    focusAfter.current = null;
  }, [index, target]);

  function show(to: number) {
    if (target !== null || index === to || !spreads[to]) return;
    focusAfter.current = to < index ? 'back' : 'next';
    const mobile = window.matchMedia('(max-width: 840px)').matches;
    const instant = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mobile && section.current) {
      // On narrow screens both pages are stacked, with navigation at the bottom.
      if (lenis) lenis.scrollTo(section.current, { offset: -68, immediate: true });
      else section.current.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    if (instant || mobile) setIndex(to);
    else setTarget(to);
  }

  function handleKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const keys: Record<string, number> = {
      ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: spreads.length - 1,
    };
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      show(keys[event.key]);
    }
  }

  function page(i: number, side: 'left' | 'right', moving = false) {
    const spread = spreads[i];
    const left = side === 'left';
    const style = left ? spread.leftStyle : spread.rightStyle;
    return (
      <div className={`page ${side} ${style}`} key={side + i}>
        {left && i === 0 ? spread.left : (
          <div className="content">
            {spread[side]}
            {!left && (
              <div className="row">
                {i > 0 && (
                  <button type="button" className="action back" onClick={() => show(i - 1)}>
                    <FiArrowLeft aria-hidden /><span>Back</span>
                  </button>
                )}
                <button type="button" className="action next" onClick={() => show((i + 1) % spreads.length)}>
                  <span>{spread.next}</span><FiArrowRight aria-hidden />
                </button>
                <span className="num">{i + 1} / {spreads.length}</span>
              </div>
            )}
          </div>
        )}
        {moving && <div className="leaf-shade" />}
      </div>
    );
  }

  return (
    <section id="about" ref={section} aria-label="About" className="about-notebook border-b border-hairline motion-reduce:scroll-mt-16 motion-safe:-scroll-mt-2">
      <div className={rested ? 'notebook rested' : 'notebook'} ref={book} onKeyDown={handleKey}>
        <div className="cover" aria-hidden />
        <div className="spread" inert={target !== null}>
          {page(backward ? target : index, 'left')}
          {page(backward ? index : target ?? index, 'right')}
        </div>
        {target !== null && (
          <>
            <div className="cast-shadow" aria-hidden />
            <div className="leaf" inert aria-hidden>
              {page(backward ? target : index, 'right', true)}
              {page(backward ? index : target, 'left', true)}
            </div>
          </>
        )}
        <div className="paper" aria-hidden />
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {spreads[index].title}, spread {index + 1} of {spreads.length}
        </span>
      </div>
    </section>
  );
}

export default AboutSection;
