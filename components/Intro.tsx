'use client';

// Film-leader countdown: a sweeping radial wipe, 3-2-1 and a title slate.
// Plays once per browser session; click or any key skips it.

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '@/lib/scroll';

export default function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(3);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem('intro-seen');
    if (seen || prefersReducedMotion()) {
      setShow(false);
      onDone();
      return;
    }
    sessionStorage.setItem('intro-seen', '1');
    const el = root.current!;
    const sweep = el.querySelector('.leader-sweep') as HTMLElement;
    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false);
        onDone();
      },
    });
    [3, 2, 1].forEach((num, i) => {
      tl.call(() => setN(num), [], i * 0.62);
      tl.fromTo(sweep, { '--a': '0deg' }, { '--a': '360deg', duration: 0.62, ease: 'none' }, i * 0.62);
    });
    tl.to('.leader-dial', { autoAlpha: 0, scale: 1.4, duration: 0.25, ease: 'power2.in' }, 1.86);
    tl.set('.leader-slate', { autoAlpha: 1 }, 1.98);
    tl.fromTo('.leader-slate b', { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out' }, 2.0);
    tl.to('.leader-slate', { autoAlpha: 0, duration: 0.3 }, 2.85);
    tl.to(el, { clipPath: 'inset(50% 0% 50% 0%)', duration: 0.9, ease: 'expo.inOut' }, 2.95);

    const skip = () => tl.progress(1);
    window.addEventListener('keydown', skip);
    el.addEventListener('click', skip);
    return () => {
      tl.kill();
      window.removeEventListener('keydown', skip);
      el.removeEventListener('click', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!show) return null;
  return (
    <div ref={root} className="leader" role="presentation">
      <div className="leader-grain" />
      <div className="leader-dial">
        <div className="leader-sweep" />
        <svg viewBox="0 0 400 400" aria-hidden>
          <circle cx="200" cy="200" r="190" />
          <circle cx="200" cy="200" r="150" />
          <path d="M200 0v400M0 200h400" />
        </svg>
        <span className="leader-num">{n}</span>
      </div>
      <div className="leader-slate">
        <span><b>A FILM BY</b></span>
        <span><b>ESWAR ANAND</b></span>
      </div>
      <span className="meta leader-skip">CLICK TO SKIP</span>
    </div>
  );
}
