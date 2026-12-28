import { useRef, type MouseEvent, type PointerEvent } from 'react';

// Let the browser handle scrolling and pinch zoom. Only deliberate horizontal
// gestures turn a page, and the click following a swipe must not open it.
export function useNotebookSwipe(turn: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  return {
    onPointerDown(event: PointerEvent) {
      moved.current = false;
      start.current = event.isPrimary && event.button === 0
        ? { x: event.clientX, y: event.clientY } : null;
    },
    onPointerCancel() { start.current = null; },
    onPointerUp(event: PointerEvent) {
      if (!start.current) return;
      const dx = start.current.x - event.clientX;
      const dy = start.current.y - event.clientY;
      start.current = null;
      moved.current = Math.hypot(dx, dy) > 12;
      if (Math.abs(dx) > 36 && Math.abs(dx) > 1.5 * Math.abs(dy)) turn(Math.sign(dx));
    },
    onClickCapture(event: MouseEvent) {
      if (event.detail && moved.current) event.stopPropagation();
      moved.current = false;
    },
  };
}
