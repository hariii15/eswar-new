# Eswar Anand — Portfolio (v2, Next.js)

A cinematic, dark portfolio built on **Next.js 16 (App Router) + React 19**, with
Lenis smooth scrolling, GSAP ScrollTrigger parallax and two custom WebGL shaders.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploys to Vercel as-is (no config needed).

## Design language — "Signal / Reel"

Swiss grid discipline × broadcast-signal noise × film grammar.

- **One continuous frame.** Sections have no backgrounds. A single fixed WebGL layer
  (`components/NoiseField.tsx`) renders a dithered, domain-warped mesh blob plus
  topographic noise contours. Each section declares where the blob should sit with
  `data-blob="x y radius intensity"`, and the blob glides between those keyframes as
  you scroll, so it crosses every section boundary with no visible seam. Fast scrolling
  tears the image like a VHS tracking error.
- **Seams.** `Seam` graphics (orbits, crosshairs, giant outline numerals, cut rules)
  sit exactly on the boundary between two scenes, half in each, at their own parallax depth.
- **Halftone portrait.** `components/HalftonePortrait.tsx` re-prints the portrait live as
  a rotated halftone screen that warps with noise around the cursor.
- **Film grammar.** A film-leader countdown intro (once per session, click to skip), a
  viewfinder HUD with running scroll timecode and scene slate, a pinned horizontal film
  strip for the gallery, splice-cut transitions in the workflow panel.
- **Type.** Archivo (variable width, 62–125%) for display, IBM Plex Mono for metadata,
  Instrument Serif for the human voice. One acid signal colour `#c8ff2e`, one flare `#ff4d1f`.

## Motion API

Any element can opt in, handled in `components/Motion.tsx`:

| attribute | effect |
| --- | --- |
| `data-speed="0.2"` | parallax depth (negative lags) |
| `data-reveal="split"` | characters rise from a mask (use `<Split/>`) |
| `data-reveal="fade"` | fade + rise |
| `data-reveal="wipe"` | clip-path exposure wipe |

`prefers-reduced-motion` turns off smooth scroll, parallax, the intro and shader animation.

## Content

All copy, links and media paths live in `lib/content.ts`. Media stays in `public/`
exactly as before (`/Videos`, `/Images`, `/ecti`, `/Workflow`, `/logos`, `/fonts`).
`public/Images/me-1400.jpg` is a downsized copy of `me.jpeg` used as the WebGL texture.

The previous Vite version is preserved in git history.
