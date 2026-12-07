'use client';

// The portrait, re-printed live as a rotated halftone screen. Noise warps the
// image around the cursor, tracking slices glitch through it, and a scan bar
// prints it onto the screen on first view.

import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl';
import { fullscreenVertex, noise3 } from '@/lib/glsl';
import { prefersReducedMotion } from '@/lib/scroll';

const fragment = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uReveal;
uniform float uCell;
uniform vec3 uAcid;
uniform vec3 uInk;
uniform vec3 uPaper;
varying vec2 vUv;
${noise3}

vec2 toImg(vec2 frag){
  vec2 s=uRes/uImg; float sc=max(s.x,s.y);
  vec2 size=uImg*sc; vec2 off=(uRes-size)*vec2(0.5,0.35);
  return (frag-off)/size; // texture is flipY, so v=1 is the top
}

float tone(vec2 iuv){
  vec3 c=texture2D(uTex,clamp(iuv,0.001,0.999)).rgb;
  float r=clamp((c.r-0.02)/0.62,0.0,1.0);       // red channel reads the face best
  return pow(r,0.85)*0.9;
}

void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 uv=frag/uRes;
  float t=uTime;

  float m=smoothstep(0.32,0.0,distance(uv*vec2(uRes.x/uRes.y,1.0),uMouse*vec2(uRes.x/uRes.y,1.0)))*uHover;

  // halftone screen rotated 30deg
  float a=0.5236; mat2 rot=mat2(cos(a),-sin(a),sin(a),cos(a));
  mat2 inv=mat2(cos(a),sin(a),-sin(a),cos(a));
  float cell=uCell*(1.0+m*0.9);
  vec2 rp=rot*frag;
  vec2 cid=floor(rp/cell);
  vec2 cc=(cid+0.5)*cell;
  vec2 sampleFrag=inv*cc;

  vec2 iuv=toImg(sampleFrag);
  float n=snoise(vec3(iuv*3.5,t*0.25));
  iuv+=vec2(n,-n)*(0.004+0.05*m);

  // tracking-error slices
  float row=floor(uv.y*46.0);
  float rnd=hash1(row+floor(t*7.0)*13.0);
  float slice=step(0.965,rnd);
  iuv.x+=slice*(rnd-0.5)*0.5*0.12;

  float l=tone(iuv);
  float radius=sqrt(l)*cell*0.68;
  float dotv=smoothstep(radius+0.8,radius-0.8,length(rp-cc));

  // reveal: printed from the bottom up behind a scan bar
  float edge=uReveal*1.15-0.08;
  float shown=step(1.0-uv.y,edge);
  float bar=smoothstep(0.035,0.0,abs((1.0-uv.y)-edge));

  vec3 ink=mix(uPaper,uAcid,clamp(m*1.4+slice,0.0,1.0));
  vec3 col=mix(uInk,ink,dotv*shown);
  col=mix(col,uAcid,bar*(1.0-step(1.0,uReveal)));
  // moving scan line
  float scan=smoothstep(0.004,0.0,abs(fract(uv.y-t*0.06)-0.5));
  col=mix(col,uAcid,scan*0.35*shown);
  gl_FragColor=vec4(col,1.0);
}
`;

export default function HalftonePortrait({ src, alt }: { src: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: Renderer;
    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 2), alpha: false });
    } catch {
      el.classList.add('no-gl');
      return;
    }
    const gl = renderer.gl;
    el.appendChild(gl.canvas);

    const texture = new Texture(gl, { generateMipmaps: false });
    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    const hex = (h: string) => {
      const n = parseInt(h.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const program = new Program(gl, {
      vertex: fullscreenVertex,
      fragment,
      uniforms: {
        uTex: { value: texture },
        uRes: { value: [1, 1] },
        uImg: { value: [1120, 1400] },
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uHover: { value: 0 },
        uReveal: { value: 0 },
        uCell: { value: 7 },
        uAcid: { value: hex('#c8ff2e') },
        uInk: { value: hex('#0b0b0a') },
        uPaper: { value: hex('#e9e6df') },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let loaded = false;
    img.onload = () => {
      texture.image = img;
      program.uniforms.uImg.value = [img.naturalWidth, img.naturalHeight];
      loaded = true;
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      renderer.setSize(r.width, r.height);
      program.uniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
      program.uniforms.uCell.value = Math.max(5, r.width / 70) * renderer.dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const mouse = [0.5, 0.5];
    const target = [0.5, 0.5];
    let hover = 0, hoverT = 0, reveal = 0, revealStart = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target[0] = (e.clientX - r.left) / r.width;
      target[1] = 1 - (e.clientY - r.top) / r.height;
      hoverT = 1;
    };
    const onLeave = () => (hoverT = 0);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    let inView = true;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(el);

    const reduced = prefersReducedMotion();
    const start = performance.now();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!loaded || !inView) return;
      if (!revealStart) revealStart = performance.now();
      reveal = reduced ? 1 : Math.min(1, (performance.now() - revealStart) / 1600);
      hover += (hoverT - hover) * 0.08;
      mouse[0] += (target[0] - mouse[0]) * 0.12;
      mouse[1] += (target[1] - mouse[1]) * 0.12;
      const u = program.uniforms;
      u.uTime.value = reduced ? 0 : (performance.now() - start) / 1000;
      u.uMouse.value = mouse;
      u.uHover.value = hover;
      u.uReveal.value = reveal;
      renderer.render({ scene: mesh });
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl.canvas.remove();
    };
  }, [src]);

  return (
    <div ref={host} className="halftone" role="img" aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="halftone-fallback" />
    </div>
  );
}
