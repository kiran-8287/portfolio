import { useEffectEvent, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi';
import { useNotebookSwipe } from '../hooks/useNotebookSwipe';

export type PageSide = 'left' | 'right';

interface ReaderProps {
  book: RefObject<HTMLDivElement | null>;
  side: PageSide;
  current: number;
  count: number;
  onTurn: (direction: number) => void;
  onClose: () => void;
  paused: boolean;
  rested: boolean;
  children: ReactNode;
}

export function NotebookReader({ book, side, current, count, onTurn, onClose, paused, rested, children }: ReaderProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const swipe = useNotebookSwipe(turn);

  function turn(direction: number) {
    if (!closing.current && current + direction >= 0 && current + direction < count) onTurn(direction);
  }

  // Animate from the actual tapped half, including when the notebook is
  // partially scrolled off screen. The same ratio keeps the artwork undistorted.
  function animate(opening: boolean) {
    const sheet = frame.current;
    const origin = book.current?.querySelector('.spread .' + side);
    if (!sheet || !origin || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const currentTransform = getComputedStyle(sheet).transform;
    sheet.getAnimations().forEach(animation => animation.cancel());
    const from = origin.getBoundingClientRect();
    const to = sheet.getBoundingClientRect();
    const scale = from.width / to.width;
    const small = 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + scale + ')';
    return sheet.animate([{ transform: small }, { transform: currentTransform }], {
      duration: opening ? 360 : 260,
      direction: opening ? 'normal' : 'reverse',
      easing: opening ? 'cubic-bezier(.2,.78,.24,1)' : 'ease-in-out',
      fill: opening ? 'backwards' : 'both',
    });
  }

  const open = useEffectEvent(() => animate(true));
  useLayoutEffect(() => {
    // Short landscape screens allow scrolling within the enlarged page.
    if (dialog.current) dialog.current.scrollTop = 0;
  }, [current]);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    const zoom = open();
    return () => {
      zoom?.cancel();
      modal.close();
    };
  }, []);

  function close() {
    if (closing.current) return;
    closing.current = true;
    dialog.current?.classList.add('closing');
    const zoom = animate(false);
    if (zoom) zoom.onfinish = onClose;
    else onClose();
  }

  return (
    <dialog ref={dialog} className="notebook-reader" data-lenis-prevent aria-label="Enlarged notebook page"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (!(event.target as Element).closest('button, nav')) close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') turn(-1);
        if (event.key === 'ArrowRight') turn(1);
      }}>
      <div className="reader-frame" ref={frame} {...swipe}>
        <div key={current} className={'notebook reading-' + side + (rested ? ' rested' : '')}>
          <div className="cover" aria-hidden />
          {children}
          <div className="paper" aria-hidden />
        </div>
      </div>
      <nav aria-label="Notebook pages">
        <button disabled={current === 0} onClick={() => turn(-1)} aria-label="Previous page"><FiArrowLeft /></button>
        <span aria-live="polite">Page {current + 1} / {count}</span>
        <button disabled={current === count - 1} onClick={() => turn(1)} aria-label="Next page"><FiArrowRight /></button>
        <button onClick={close} aria-label="Close enlarged page"><FiX /></button>
      </nav>
    </dialog>
  );
}
