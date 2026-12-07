'use client';

import { useEffect, useState } from 'react';
import HalftonePortrait from '../HalftonePortrait';
import { Cross, Meta, Split } from '../ui';
import { profile } from '@/lib/content';
import { scrollToId } from '@/lib/scroll';

export default function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="landing" className="scene hero" data-blob="-0.36 -0.12 0.30 0.95">
      <div className="hero-top" data-reveal="fade">
        <Meta>PORTFOLIO — REEL 2026</Meta>
        <Meta>VISUAL STORYTELLING / EDIT / DESIGN / AI</Meta>
        <Meta>FIG.01</Meta>
      </div>

      <h1 className="hero-name">
        <span className="hero-line" data-speed="0.12">
          <Split text={profile.first} />
        </span>
        <span className="hero-line hero-line-2" data-speed="-0.08">
          <Split text={profile.last} />
        </span>
      </h1>

      <div className="hero-portrait" data-speed="0.18">
        <div className="hero-portrait-frame" data-reveal="wipe">
          <HalftonePortrait src="/Images/me-1400.jpg" alt="Eswar Cinematic Portrait" />
        </div>
        <Meta className="hero-portrait-cap">SUBJECT — E.ANAND / HALFTONE 30°</Meta>
        <Cross className="hero-cross" size={26} />
      </div>

      <div className="hero-role" data-reveal="fade">
        <Meta>CURRENT ROLE</Meta>
        <div className="hero-role-window" aria-live="polite">
          <span key={role} className="hero-role-text">
            {profile.roles[role]}
          </span>
        </div>
        <div className="hero-role-index">
          {profile.roles.map((_, i) => (
            <i key={i} className={i === role ? 'on' : ''} />
          ))}
        </div>
      </div>

      <p className="hero-bio" data-reveal="fade">
        {profile.bio[0]}
        <br />
        <em>{profile.bio[1]}</em>
      </p>

      <button className="hero-cue" onClick={() => scrollToId('editing-room')} data-reveal="fade">
        <Meta>SCROLL TO ROLL FILM</Meta>
        <span className="hero-cue-line" />
      </button>
    </section>
  );
}
