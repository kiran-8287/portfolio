import { useLayoutEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

export function usePortfolioDialog(open: boolean) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const previous = document.documentElement.style.overflow;
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      el.close();
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !lenis) return;
    lenis.stop();
    return () => { lenis.start(); };
  }, [lenis, open]);

  return dialog;
}
