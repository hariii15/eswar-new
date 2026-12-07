import type { CSSProperties, ReactNode } from 'react';

/** Text split into masked characters for the rise-out-of-the-gate reveal. */
export function Split({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <span className={className} data-reveal="split" aria-label={text}>
      {words.map((w, wi) => (
        <span className="wd" key={wi} aria-hidden>
          {Array.from(w).map((c, ci) => (
            <span className="ch" key={ci}>
              <span>{c}</span>
            </span>
          ))}
          {wi < words.length - 1 ? <span className="ch sp"> </span> : null}
        </span>
      ))}
    </span>
  );
}

/** Small mono caption, the Swiss-style metadata that annotates everything. */
export function Meta({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`meta ${className}`} style={style}>
      {children}
    </span>
  );
}

/** Registration / crosshair mark. */
export function Cross({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={`cross ${className}`} width={size} height={size} viewBox="0 0 20 20" aria-hidden>
      <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="1" />
      <circle cx="10" cy="10" r="4.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * A graphic that straddles the boundary between two scenes. It sits on the seam
 * itself, half in each section, and drifts at its own depth, so the eye reads one
 * continuous frame instead of stacked blocks.
 */
export function Seam({ variant, label }: { variant: 'orbit' | 'rule' | 'target' | 'numeral'; label?: string }) {
  if (variant === 'orbit')
    return (
      <div className="seam seam-orbit" aria-hidden>
        <svg viewBox="0 0 600 600" data-speed="0.25">
          <circle cx="300" cy="300" r="290" />
          <circle cx="300" cy="300" r="200" strokeDasharray="2 8" />
          <circle cx="300" cy="300" r="110" />
          <path d="M300 0v600M0 300h600" />
          <circle cx="490" cy="80" r="7" className="fill" />
        </svg>
        <Meta className="seam-tag" style={{ top: '46%', left: '62%' }}>
          {label}
        </Meta>
      </div>
    );
  if (variant === 'target')
    return (
      <div className="seam seam-target" aria-hidden>
        <svg viewBox="0 0 400 400" data-speed="-0.2">
          <circle cx="200" cy="200" r="120" />
          <circle cx="140" cy="200" r="120" />
          <circle cx="260" cy="200" r="120" />
          <path d="M200 40v320M40 200h320" />
        </svg>
      </div>
    );
  if (variant === 'numeral')
    return (
      <div className="seam seam-numeral" aria-hidden data-speed="0.35">
        <span>{label}</span>
      </div>
    );
  return (
    <div className="seam seam-rule" aria-hidden>
      <div className="seam-line" />
      <Meta className="seam-tag">{label}</Meta>
      <Cross className="seam-cross" />
    </div>
  );
}

export function SceneHead({ scene, title, aside }: { scene: string; title: string; aside?: ReactNode }) {
  return (
    <header className="scene-head">
      <div className="scene-head-meta" data-reveal="fade">
        <Meta>SC.{scene}</Meta>
        <span className="scene-head-rule" />
        <Meta>{aside}</Meta>
      </div>
      <h2 className="scene-title">
        <Split text={title} />
      </h2>
    </header>
  );
}
