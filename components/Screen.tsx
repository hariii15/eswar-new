'use client';

// Fullscreen "projection" modal for videos and stills.

import { useEffect } from 'react';
import { scrollState } from '@/lib/scroll';

export type ScreenItem =
  | { kind: 'video'; src: string; title: string; caption?: string; aspect: string }
  | { kind: 'image'; src: string; title: string; caption?: string };

export default function Screen({ item, onClose }: { item: ScreenItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return;
    scrollState.lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      scrollState.lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div className="screen" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="screen-head">
        <span className="meta">{item.caption ?? 'PROJECTION'}</span>
        <span className="meta">{item.title}</span>
        <button className="screen-close" onClick={onClose} aria-label="Close">
          CLOSE ✕
        </button>
      </div>
      <div
        className={`screen-body ${item.kind}`}
        style={item.kind === 'video' ? { aspectRatio: item.aspect } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {item.kind === 'video' ? (
          <video src={item.src} autoPlay loop controls playsInline preload="auto" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.src} alt={item.title} />
        )}
      </div>
    </div>
  );
}
