'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Meta, Split } from '../ui';
import type { ScreenItem } from '../Screen';
import { achievements, contact } from '@/lib/content';

export default function Contact({ onOpen }: { onOpen: (s: ScreenItem) => void }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((p) => (p + 1) % achievements.length), 2500);
    return () => clearInterval(id);
  }, [paused]);

  const a = achievements[idx];

  return (
    <footer id="contact" className="scene contact" data-blob="-0.2 0.3 0.4 0.65">
      <div className="ct-head">
        <div className="scene-head-meta" data-reveal="fade">
          <Meta>SC.08</Meta>
          <span className="scene-head-rule" />
          <Meta>FINAL SCENE / CONTACT</Meta>
        </div>
        <h2 className="ct-title">
          <Split text={contact.heading} />
        </h2>
      </div>

      <div className="ct-grid">
        <div className="ct-reel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} data-reveal="wipe">
          <button
            className="ct-reel-frame"
            onClick={() => onOpen({ kind: 'image', src: a.src, title: a.title, caption: 'PORTFOLIO' })}
            aria-label={`Open ${a.title}`}
          >
            {achievements.map((x, i) => (
              <Image
                key={x.src}
                src={x.src}
                alt={`Slide ${i + 1}`}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                className={i === idx ? 'on' : ''}
                quality={75}
              />
            ))}
          </button>
          <div className="ct-reel-meta">
            <Meta>{a.title.toUpperCase()}</Meta>
            <div className="ct-reel-ticks">
              {achievements.map((x, i) => (
                <button key={x.src} className={i === idx ? 'on' : ''} onClick={() => setIdx(i)} aria-label={`Show slide ${i + 1}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="ct-text">
          <p data-reveal="fade">{contact.text}</p>
          <ul className="ct-links" data-reveal="fade">
            <li>
              <Meta>EMAIL</Meta>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <Meta>PHONE</Meta>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <Meta>INSTAGRAM</Meta>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                @{contact.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ct-end">
        <span className="ct-end-word" data-speed="-0.1">
          FIN.
        </span>
        <div className="ct-end-meta">
          <Meta>© {new Date().getFullYear()} ESWAR ANAND</Meta>
          <Meta>END OF REEL — THANK YOU FOR WATCHING</Meta>
        </div>
      </div>
    </footer>
  );
}
