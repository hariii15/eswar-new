'use client';

// The camera rig: Lenis smooth scroll driving GSAP ScrollTrigger, plus three
// declarative behaviours any element can opt into:
//   data-speed="0.3"        parallax depth (positive = drifts up faster, negative = lags)
//   data-reveal="split"     characters rise out of a mask (use <Split/>)
//   data-reveal="fade"      fade + rise
//   data-reveal="wipe"      clip-path wipe like a frame being exposed

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState, prefersReducedMotion } from '@/lib/scroll';

gsap.registerPlugin(ScrollTrigger);

export default function Motion({ ready }: { ready: boolean }) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      wheelMultiplier: 0.9,
    });
    scrollState.lenis = lenis;
    lenis.on('scroll', (l: Lenis) => {
      scrollState.y = l.scroll;
      scrollState.velocity = l.velocity;
      scrollState.progress = l.progress || 0;
      ScrollTrigger.update();
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMove = (e: PointerEvent) => {
      scrollState.mouse.x = e.clientX / window.innerWidth;
      scrollState.mouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scrollState.lenis = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  // Hold the scroll while the intro plays.
  useEffect(() => {
    const l = scrollState.lenis;
    if (!l) return;
    if (ready) l.start();
    else l.stop();
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
          const speed = parseFloat(el.dataset.speed || '0');
          gsap.fromTo(
            el,
            { y: () => speed * window.innerHeight * 0.5 },
            {
              y: () => -speed * window.innerHeight * 0.5,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
            },
          );
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-reveal="split"]').forEach((el) => {
        const chars = el.querySelectorAll('.ch > span');
        gsap.fromTo(
          chars,
          { yPercent: reduced ? 0 : 115, rotate: reduced ? 0 : 6 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.025,
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: reduced ? 0 : 40 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="wipe"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        );
      });
    });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [ready]);

  return null;
}
