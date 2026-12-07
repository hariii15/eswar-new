'use client';

import { useState } from 'react';
import { nav, profile } from '@/lib/content';
import { scrollToId } from '@/lib/scroll';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <button className="nav-logo" onClick={() => go('landing')} aria-label="Back to top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.logo} alt="ESWAR" />
      </button>

      <nav className="nav-links" aria-label="Sections">
        {nav.map((n) => (
          <button key={n.id} onClick={() => go(n.id)} className="nav-link">
            <span className="nav-idx">{n.scene}</span>
            <span className="nav-txt" data-text={n.label}>
              {n.label}
            </span>
          </button>
        ))}
      </nav>

      <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle navigation menu">
        <span />
        <span />
      </button>
    </header>
  );
}
