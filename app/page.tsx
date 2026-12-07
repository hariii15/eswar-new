'use client';

import { useCallback, useState } from 'react';
import NoiseField from '@/components/NoiseField';
import Motion from '@/components/Motion';
import Hud from '@/components/Hud';
import Nav from '@/components/Nav';
import Intro from '@/components/Intro';
import Screen, { type ScreenItem } from '@/components/Screen';
import { Seam } from '@/components/ui';
import Hero from '@/components/sections/Hero';
import EditingRoom from '@/components/sections/EditingRoom';
import Gallery from '@/components/sections/Gallery';
import Workflow from '@/components/sections/Workflow';
import { Tools, Experience, Ventures } from '@/components/sections/Credits';
import Contact from '@/components/sections/Contact';

export default function Page() {
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState<ScreenItem | null>(null);
  const close = useCallback(() => setScreen(null), []);
  const done = useCallback(() => setReady(true), []);

  return (
    <>
      <NoiseField />
      <div className="grid-lines" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="grain" aria-hidden />
      <Motion ready={ready} />
      <Intro onDone={done} />
      <Hud />
      <Nav />

      <main className={`film ${ready ? 'is-ready' : ''}`}>
        <Hero />
        <Seam variant="orbit" label="CUT TO — EDITING ROOM" />
        <EditingRoom onOpen={setScreen} />
        <Seam variant="numeral" label="03" />
        <Gallery onOpen={setScreen} ready={ready} />
        <Seam variant="rule" label="DISSOLVE — WORKFLOW / TOP 10 OF 6,000+" />
        <Workflow />
        <Seam variant="target" />
        <Tools />
        <Seam variant="numeral" label="06" />
        <Experience />
        <Seam variant="orbit" label="MATCH CUT — VENTURES" />
        <Ventures />
        <Seam variant="rule" label="FADE TO — FINAL SCENE" />
        <Contact onOpen={setScreen} />
      </main>

      <Screen item={screen} onClose={close} />
    </>
  );
}
