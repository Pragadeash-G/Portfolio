import { useEffect, useRef } from 'react';

/**
 * Tracks normalized page scroll [0..1] in a mutable ref with zero React re-renders.
 */
export function useScrollProgressRef() {
  const progressRef = useRef(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressRef.current =
        docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return progressRef;
}
