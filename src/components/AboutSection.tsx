import { playSound } from './effects';
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { NotebookReader, type PageSide } from './NotebookReader';
import { useNotebookSwipe } from '../hooks/useNotebookSwipe';
import { notebookSpreads } from './notebookSpreads';
import './AboutSection.css';

gsap.registerPlugin(useGSAP);

const mobileQuery = '(max-width: 840px)';

function AboutSection({ paused }: { paused: boolean }) {
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [rested, setRested] = useState(false);
  const book = useRef<HTMLDivElement>(null);
  const focusAfter = useRef<'next' | 'back' | null>(null);
  const [mobile, setMobile] = useState(() => matchMedia(mobileQuery).matches);
  const [reading, setReading] = useState<PageSide | null>(null);
  const toggleRest = () => setRested(value => !value);
  const spreads = notebookSpreads(rested, toggleRest, mobile);
  const fullSpread = reading && notebookSpreads(rested, toggleRest)[index];
  const backward = target !== null && target < index;
  const swipe = useNotebookSwipe(direction => show(index + direction));

  useLayoutEffect(() => {
    const query = matchMedia(mobileQuery);
    function resize() {
      setMobile(query.matches);
      if (!query.matches) setReading(null);
    }
    query.addEventListener('change', resize);
    return () => query.removeEventListener('change', resize);
  }, []);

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
    if (mobile) timeline.timeScale(1.32);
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
  }, { scope: book, dependencies: [target, backward, mobile], revertOnUpdate: true });

  useLayoutEffect(() => {
    if (!focusAfter.current || target !== null) return;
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
    playSound(index === 0 && to === 1 ? 'book' : 'page');
    if (!mobile) focusAfter.current = to < index ? 'back' : 'next';
    const instant = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (instant) setIndex(to);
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

  function page(i: number, side: PageSide, moving = false, enlarged = false) {
    const spread = enlarged && fullSpread ? fullSpread : spreads[i];
    const left = side === 'left';
    const style = left ? spread.leftStyle : spread.rightStyle;
    return (
      <div className={`page ${side} ${style}`} key={side + i}>
        {left && i === 0 ? spread.left : (
          <div className="content">
            {spread[side]}
            {!mobile && !left && (
              <div className="row">
                {i > 0 && (
                  <button type="button" className="action back" onClick={() => show(i - 1)}>
                    <FiArrowLeft aria-hidden /><span>Back</span>
                  </button>
                )}
                <button type="button" className={i === 0 ? 'action next sketchbook-link' : 'action next'} onClick={() => show((i + 1) % spreads.length)}>
                  <span>{spread.next}</span>
                  {i === 0 ? (
                    <svg viewBox="0 0 64 30" fill="none" stroke="currentColor" strokeWidth="2.8"
                      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 9Q26 29 59 9M45 5Q54 6 60 9L50 22" />
                    </svg>
                  ) : <FiArrowRight aria-hidden />}
                </button>
                <span className="num">{i + 1} / {spreads.length}</span>
              </div>
            )}
          </div>
        )}
        {mobile && !moving && !enlarged && (
          <button className="open-page" aria-label={'Enlarge ' + side + ' page of ' + spread.title}
            aria-haspopup="dialog" onClick={() => { playSound('book'); setReading(side); }} />
        )}
        {moving && <div className="leaf-shade" />}
      </div>
    );
  }

  return (
    <section id="about" aria-label="About" className="about-notebook border-b border-hairline motion-reduce:scroll-mt-16 motion-safe:-scroll-mt-2">
      <div className={rested ? 'notebook rested' : 'notebook'} ref={book} onKeyDown={handleKey}
        {...(mobile ? swipe : {})}>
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
      {mobile && (
        <nav className="notebook-nav" aria-label="Notebook spreads" onKeyDown={handleKey}>
          <button aria-label="Previous spread" disabled={!index} onClick={() => show(index - 1)}><FiArrowLeft /></button>
          <div>
            <span>Spread {index + 1} / {spreads.length}</span>
            <p><strong>Tap to enlarge</strong> · Swipe to turn</p>
          </div>
          <button aria-label={spreads[index].next} onClick={() => show((index + 1) % spreads.length)}><FiArrowRight /></button>
        </nav>
      )}
      {reading && (
        <NotebookReader book={book} side={reading} paused={paused} rested={rested}
          current={index * 2 + Number(reading === 'right')} count={spreads.length * 2}
          onTurn={direction => {
            playSound('page');
            const next = index * 2 + Number(reading === 'right') + direction;
            setIndex(Math.floor(next / 2));
            setReading(next % 2 ? 'right' : 'left');
          }}
          onClose={() => setReading(null)}>
          {page(index, reading, false, true)}
        </NotebookReader>
      )}
    </section>
  );
}

export default AboutSection;
