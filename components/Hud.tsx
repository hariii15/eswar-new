'use client';

// The viewfinder that frames the whole film: crop marks, a running timecode tied
// to scroll position, the current scene slate and a reel progress bar.

import { useEffect, useRef } from 'react';
import { scrollState } from '@/lib/scroll';
import { nav } from '@/lib/content';

const scenes = [{ id: 'landing', label: 'OPENING', scene: '01' }, ...nav];

export default function Hud() {
  const tc = useRef<HTMLSpanElement>(null);
  const sc = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const coord = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = '';
    const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');
    const loop = () => {
      raf = requestAnimationFrame(loop);
      // 1 viewport of scroll = 4 seconds of film, 24 fps
      const secs = (scrollState.y / Math.max(1, window.innerHeight)) * 4;
      const f = (secs % 1) * 24;
      if (tc.current) tc.current.textContent = `${pad(secs / 3600)}:${pad((secs / 60) % 60)}:${pad(secs % 60)}:${pad(f)}`;
      if (bar.current) bar.current.style.transform = `scaleX(${scrollState.progress})`;
      if (coord.current)
        coord.current.textContent = `X ${(scrollState.mouse.x * 100).toFixed(1).padStart(5, '0')}  Y ${(scrollState.mouse.y * 100).toFixed(1).padStart(5, '0')}`;
      const mid = window.innerHeight * 0.5;
      let cur = scenes[0];
      for (const s of scenes) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = s;
      }
      const label = `SC.${cur.scene} — ${cur.label}`;
      if (label !== last && sc.current) {
        sc.current.textContent = label;
        last = label;
      }
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="hud" aria-hidden>
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />
      <div className="hud-rail left">
        <span className="meta">2.39:1 — 24 FPS</span>
        <span className="meta" ref={coord} />
      </div>
      <div className="hud-bottom">
        <span className="meta hud-rec">
          <i /> REC
        </span>
        <span className="meta" ref={sc}>
          SC.01 — OPENING
        </span>
        <div className="hud-reel">
          {scenes.map((s) => (
            <i key={s.id} />
          ))}
          <div className="hud-reel-fill" ref={bar} />
        </div>
        <span className="meta hud-tc" ref={tc}>
          00:00:00:00
        </span>
      </div>
    </div>
  );
}
