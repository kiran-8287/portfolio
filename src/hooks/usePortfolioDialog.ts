import { useLayoutEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

export function usePortfolioDialog(open: boolean, modal = true) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    if (!modal) {
      el.show();
      return () => el.close();
    }
    const previous = document.documentElement.style.overflow;
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      el.close();
      document.documentElement.style.overflow = previous;
    };
  }, [open, modal]);

  useLayoutEffect(() => {
    if (!open || !modal || !lenis) return;
    lenis.stop();
    return () => { lenis.start(); };
  }, [lenis, open, modal]);

  return dialog;
}
