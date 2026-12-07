// Tiny shared scroll state, written by <SmoothScroll/> and read inside rAF loops
// (WebGL, HUD) so nothing re-renders React on scroll.

import type Lenis from 'lenis';

export const scrollState = {
  y: 0,
  velocity: 0,
  progress: 0,
  lenis: null as Lenis | null,
  mouse: { x: 0.5, y: 0.5 },
};

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scrollState.lenis) scrollState.lenis.scrollTo(el, { duration: 1.8 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
