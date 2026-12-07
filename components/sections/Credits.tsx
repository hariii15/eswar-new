'use client';

// Tools, Experience and Ventures: set like the end credits of a film, on a strict
// Swiss index grid.

import Image from 'next/image';
import { SceneHead, Meta } from '../ui';
import { toolCategories, experience, ventures } from '@/lib/content';

export function Tools() {
  return (
    <section id="tools-stack" className="scene tools" data-blob="0.72 0.42 0.17 0.75">
      <SceneHead scene="05" title="TOOLS I USE" aside="SIX DEPARTMENTS / TWELVE INSTRUMENTS" />
      <div className="tools-index">
        {toolCategories.map((cat, idx) => (
          <div key={cat.category} className="tools-row" data-reveal="fade">
            <Meta className="tools-num">// 0{idx + 1}</Meta>
            <div className="tools-cat">
              <h3>{cat.category}</h3>
              <Meta>{cat.tagline}</Meta>
            </div>
            <div className="tools-list">
              {cat.tools.map((tool) => (
                <div key={tool.name} className="tool">
                  <span className={`tool-logo ${'invert' in tool && tool.invert ? 'invert' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={tool.logo} alt={tool.name} loading="lazy" />
                  </span>
                  <span className="tool-text">
                    <strong>{tool.name}</strong>
                    <Meta>{tool.sub}</Meta>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scene experience" data-blob="-0.6 -0.25 0.24 0.6">
      <SceneHead scene="06" title="PROFESSIONAL PATHWAY" aside="THEN → NOW" />
      <div className="xp">
        {experience.map((exp, i) => (
          <article key={exp.company} className="xp-row" data-reveal="fade">
            <div className="xp-when">
              <Meta>{i === 0 ? 'CHAPTER I — FOUNDATION' : 'CHAPTER II — TODAY'}</Meta>
            </div>
            <div className="xp-logo" data-speed="0.08">
              <Image src={exp.logo} alt={exp.company} width={240} height={240} sizes="160px" />
            </div>
            <div className="xp-main">
              <Meta className="xp-company">{exp.company}</Meta>
              <h3>{exp.role}</h3>
              <p>{exp.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlatformIcon({ platform }: { platform: 'youtube' | 'instagram' }) {
  return platform === 'youtube' ? (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.483 20.455 12 20.455 12 20.455s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Ventures() {
  return (
    <section id="beyond-work" className="scene ventures" data-blob="0.6 -0.25 0.2 0.8">
      <SceneHead scene="07" title="BEYOND WORK" aside="SIDE PROJECTS / OWN CHANNELS" />
      <div className="vt">
        {ventures.map((v, i) => (
          <article key={v.title} className={`vt-card vt-${i + 1}`} data-speed={i === 0 ? '0.04' : '0.16'}>
            <a href={v.url} target="_blank" rel="noopener noreferrer" className="vt-poster" data-reveal="wipe" aria-label={`${v.title} channel`}>
              <Image src={v.logo} alt={v.title} width={2160} height={2700} sizes="(min-width: 900px) 40vw, 100vw" />
              <span className="vt-platform">
                <PlatformIcon platform={v.platform} />
              </span>
            </a>
            <div className="vt-meta">
              <Meta>
                0{i + 1} / {v.platform.toUpperCase()}
              </Meta>
              <h3>
                <a href={v.url} target="_blank" rel="noopener noreferrer">
                  {v.title}
                </a>
              </h3>
              <Meta className="vt-role">{v.role}</Meta>
              <p>{v.desc}</p>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn">
                <span>OPEN CHANNEL</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
