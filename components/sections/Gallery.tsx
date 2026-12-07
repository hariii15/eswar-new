'use client';

// A strip of film pulled sideways through the gate while the page scrolls.

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneHead, Meta } from '../ui';
import type { ScreenItem } from '../Screen';
import { gallery } from '@/lib/content';

gsap.registerPlugin(ScrollTrigger);

export default function Gallery({ onOpen, ready }: { onOpen: (s: ScreenItem) => void; ready: boolean }) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!;
      const distance = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      // each frame counter-drifts inside its gate for depth
      t.querySelectorAll<HTMLElement>('.frame-img').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });
    });
    return () => mm.revert();
  }, [ready]);

  return (
    <section id="storytelling" className="scene gallery" data-blob="0.0 0.0 0.42 0.55">
      <SceneHead scene="03" title="ART GALLERY" aside="POSTERS / KEY ART / COMPOSITES" />
      <div className="strip-pin" ref={pin}>
        <div className="strip" ref={track}>
          <div className="strip-intro">
            <Meta>SEVEN FRAMES</Meta>
            <p>
              Posters and key art, <em>made the way I would light a scene.</em>
            </p>
            <Meta>DRAG YOUR SCROLL →</Meta>
          </div>
          {gallery.map((g, i) => {
            const landscape = g.w > g.h;
            return (
              <figure key={g.src} className={`frame ${landscape ? 'is-wide' : ''}`}>
                <div className="frame-sprockets" aria-hidden />
                <button
                  className="frame-gate"
                  onClick={() => onOpen({ kind: 'image', src: g.src, title: g.alt, caption: 'ART GALLERY' })}
                  aria-label={`Open ${g.alt}`}
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={g.w}
                    height={g.h}
                    className="frame-img"
                    sizes={landscape ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 28vw, 80vw'}
                    quality={75}
                  />
                </button>
                <div className="frame-sprockets" aria-hidden />
                <figcaption>
                  <Meta>FR.{String(i + 1).padStart(3, '0')}</Meta>
                  <Meta>{landscape ? '16:9' : '9:16'}</Meta>
                </figcaption>
              </figure>
            );
          })}
          <div className="strip-end" aria-hidden>
            <span>END OF ROLL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
