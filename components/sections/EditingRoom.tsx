'use client';

import { useEffect, useRef, useState } from 'react';
import { SceneHead, Meta } from '../ui';
import type { ScreenItem } from '../Screen';
import { videoProjects, type VideoProject } from '@/lib/content';

function Reel({ v, i, onOpen }: { v: VideoProject; i: number; onOpen: (s: ScreenItem) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  // Only pull the (large) video files when a reel is near the viewport,
  // and pause them when they leave.
  useEffect(() => {
    const video = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!video.src) video.src = v.videoUrl;
          video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, [v.videoUrl]);

  // Original behaviour: hovering a reel turns its sound on.
  const onEnter = () => {
    setHover(true);
    const video = ref.current;
    if (video) {
      video.muted = false;
      video.play().catch(() => {});
    }
  };
  const onLeave = () => {
    setHover(false);
    if (ref.current) ref.current.muted = true;
  };

  return (
    <div
      ref={wrap}
      className={`reel reel-${i + 1} ${hover ? 'is-hover' : ''}`}
      data-speed={[0.05, 0.22, -0.06, 0.12][i]}
    >
      <div className="reel-meta-top">
        <Meta>REEL 0{v.id}</Meta>
        <Meta>{v.aspectRatio.replace('/', ':')}</Meta>
      </div>
      <button
        className="reel-frame"
        style={{ aspectRatio: v.aspectRatio }}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onClick={() => onOpen({ kind: 'video', src: v.videoUrl, title: v.title, caption: v.description, aspect: v.aspectRatio })}
        aria-label={`Play ${v.title}`}
        data-reveal="wipe"
      >
        <video ref={ref} muted loop playsInline preload="none" />
        <span className="reel-play">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <path d="M7 4l13 8-13 8z" fill="currentColor" />
          </svg>
        </span>
        <span className="reel-sound meta">{hover ? 'SOUND ON' : 'HOVER FOR SOUND'}</span>
      </button>
      <div className="reel-meta">
        <h3>{v.title}</h3>
        <Meta>{v.description}</Meta>
      </div>
    </div>
  );
}

export default function EditingRoom({ onOpen }: { onOpen: (s: ScreenItem) => void }) {
  return (
    <section id="editing-room" className="scene editing" data-blob="-0.55 -0.2 0.18 0.75">
      <SceneHead scene="02" title="THE EDITING ROOM" aside="FOUR CUTS / PACE / TONE / COLOR" />
      <div className="reels">
        {videoProjects.map((v, i) => (
          <Reel key={v.id} v={v} i={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
