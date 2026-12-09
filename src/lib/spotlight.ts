import { useEffect, useRef } from 'react';

/** A soft golden light that follows the pointer across a dark panel (sets --mx / --my). */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const on = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', on, { passive: true });
    return () => el.removeEventListener('pointermove', on);
  }, []);
  return ref;
}
