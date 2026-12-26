# Lenis + GSAP v3.15+ Integration Patterns (React 19)

Reference patterns drawn from `darkroomengineering/lenis` (`lenis/react`) and `greensock/GSAP` (`@gsap/react`, `ScrollTrigger`, `SplitText`, `Flip`, `Observer`, `DrawSVGPlugin`).

> **Note:** Under GSAP 3.13+, `SplitText`, `Flip`, `DrawSVGPlugin`, `MorphSVGPlugin`, `Observer`, and `ScrambleTextPlugin` are included free in the `gsap` package.

---

## 1. Single-Loop Lenis + GSAP Sync (`SmoothScrollProvider`)

```tsx
import { useEffect, useRef, useState } from 'react';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerBridge() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [reducedMotion]);

  if (reducedMotion) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.085,
        smoothWheel: true,
        anchors: { offset: -80 },
      }}
    >
      <ScrollTriggerBridge />
      {children}
    </ReactLenis>
  );
}
```

### Modal & Drawer Scroll Isolation
- Add `data-lenis-prevent` to any scrollable container inside modals or side drawers (`ProjectModal`, `AIChatAssistant`).
- Pause/resume root scroll via `const lenis = useLenis();` → `lenis?.stop()` when a modal opens and `lenis?.start()` on close.

---

## 2. Masked Editorial Typography (`SplitText` + `autoSplit`)

Wait for `document.fonts.ready` so line breaks match loaded web fonts:

```tsx
useGSAP(() => {
  let split: SplitText | undefined;
  const mm = gsap.matchMedia();

  document.fonts.ready.then(() => {
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      split = SplitText.create(headingRef.current, {
        type: 'lines,words',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 105,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power4.out',
          });
        },
      });
    });
  });

  return () => {
    split?.revert();
    mm.revert();
  };
}, { scope: containerRef });
```

---

## 3. Pinned Horizontal Showcase (`lenis.dev` Pattern)

Only pin on desktop with reduced-motion disabled; collapse cleanly to vertical cards on mobile:

```tsx
mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  const track = trackRef.current;
  if (!track) return;
  const getDistance = () => -(track.scrollWidth - window.innerWidth + 96);

  gsap.to(track, {
    x: getDistance,
    ease: 'none',
    scrollTrigger: {
      trigger: sectionRef.current,
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      end: () => `+=${Math.abs(getDistance())}`,
    },
  });
});
```

---

## 4. Fluid Category Filtering (`Flip`)

Capture layout state before React updates the filtered list, then animate in `useLayoutEffect` / `useGSAP`:

```tsx
const flipStateRef = useRef<Flip.FlipState | null>(null);

const handleFilterChange = (nextCategory: string) => {
  flipStateRef.current = Flip.getState('.project-index-row');
  setActiveCategory(nextCategory);
};

useGSAP(() => {
  if (!flipStateRef.current) return;
  Flip.from(flipStateRef.current, {
    duration: 0.5,
    ease: 'power3.inOut',
    stagger: 0.03,
    absolute: true,
    onComplete: () => ScrollTrigger.refresh(),
  });
  flipStateRef.current = null;
}, { dependencies: [activeCategory], scope: projectsRef });
```

---

## 5. Velocity-Reactive Ribbon & Cursor Preview (`lenis.velocity` + `gsap.quickTo`)

- **Scroll Velocity Marquee:** Update a GSAP infinite loop's `timeScale` inside `useLenis(({ velocity }) => ...)` clamped to `[-3, 3]` so fast scrolling subtly accelerates the tech ribbon and reverses direction on scroll-up.
- **Cursor-Tracking Row Preview (`gsap.com` / ToyFight):**
  ```tsx
  const xTo = gsap.quickTo(previewRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
  const yTo = gsap.quickTo(previewRef.current, 'y', { duration: 0.35, ease: 'power3.out' });
  ```
- **Scroll Progress Ring (`BackToTop`):** Mutate `circleRef.current.style.strokeDashoffset` directly inside `useLenis(({ progress }) => ...)` — zero React state re-renders per frame.
