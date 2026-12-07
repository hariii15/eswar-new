'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { SceneHead, Meta } from '../ui';
import { workflow } from '@/lib/content';

export default function Workflow() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    if (i === active) return;
    const el = panel.current;
    if (!el) return setActive(i);
    // a hard cut with a short exposure flash, like a splice
    gsap
      .timeline()
      .to(el, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.35, ease: 'expo.in' })
      .call(() => setActive(i))
      .fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'expo.out' });
  };

  return (
    <section id="ai-workflow" className="scene workflow" data-blob="0.62 0.32 0.16 0.8">
      <SceneHead
        scene="04"
        title="AI WORKFLOW"
        aside={
          <span className="badge">
            <i /> {workflow.badge}
          </span>
        }
      />

      <div className="wf">
        <ol className="wf-tabs" data-reveal="fade">
          {workflow.tabs.map((t, i) => (
            <li key={t}>
              <button className={`wf-tab ${i === active ? 'on' : ''}`} onClick={() => select(i)}>
                <span className="wf-idx">0{i + 1}</span>
                <span className="wf-marker" />
                <span className="wf-label">{t}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="wf-panel" data-reveal="fade">
          <div className="wf-panel-head">
            <h3>{workflow.tabs[active]}</h3>
            <Meta>
              STEP 0{active + 1} / 0{workflow.tabs.length}
            </Meta>
          </div>
          <div className="wf-body" ref={panel}>
            {active === 0 && (
              <div className="wf-brief">
                <div className="wf-brief-meta">
                  <Meta>{workflow.brief.for}</Meta>
                  <Meta>{workflow.brief.label}</Meta>
                </div>
                <p>{workflow.brief.text}</p>
              </div>
            )}

            {active === 1 && (
              <div className="wf-approach">
                {workflow.approach.map((s) => (
                  <div key={s.n} className={`wf-step ${s.n === '04' ? 'wide' : ''}`}>
                    <Meta>
                      {s.n} // {s.title}
                    </Meta>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            )}

            {active === 2 && (
              <div className="wf-media">
                <Image src={workflow.storyboard} alt="Storyboard" width={1280} height={720} sizes="(min-width: 900px) 65vw, 100vw" />
              </div>
            )}

            {active === 3 && (
              <div className="wf-media">
                <Image src={workflow.moodboard} alt="Moodboard" width={1280} height={720} sizes="(min-width: 900px) 65vw, 100vw" />
              </div>
            )}

            {active === 4 && (
              <div className="wf-media">
                <video src={workflow.output} autoPlay loop muted playsInline controls preload="metadata" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
