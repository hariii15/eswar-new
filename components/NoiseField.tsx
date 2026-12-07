'use client';

// One continuous WebGL layer fixed behind the whole page.
// A dithered, domain-warped "morphic" mesh blob drifts between keyframes that each
// section declares with data-blob="x y radius intensity", so the graphic travels
// across section boundaries instead of every section owning its own background.

import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';
import { fullscreenVertex, noise3 } from '@/lib/glsl';
import { scrollState, prefersReducedMotion } from '@/lib/scroll';

const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec4 uBlob;
uniform float uVel;
uniform float uScroll;
uniform vec3 uAcid;
uniform vec3 uFlare;
uniform vec3 uInk;
uniform vec3 uPaper;
varying vec2 vUv;
${noise3}

vec2 voronoi(vec2 x, float t){
  vec2 n=floor(x); vec2 f=fract(x);
  float f1=8.0; float f2=8.0;
  for(int j=-1;j<=1;j++){
    for(int i=-1;i<=1;i++){
      vec2 g=vec2(float(i),float(j));
      vec2 o=hash2(n+g);
      o=0.5+0.42*sin(t+6.2831*o);
      float d=length(g+o-f);
      if(d<f1){ f2=f1; f1=d; } else if(d<f2){ f2=d; }
    }
  }
  return vec2(f1,f2);
}

void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 uv=(frag-0.5*uRes)/uRes.y;
  float t=uTime;

  // scroll-velocity tear: horizontal slices jump sideways like a bad VHS tracking line
  float row=floor(frag.y/(uRes.y*0.028));
  float rnd=hash1(row*7.31+floor(t*14.0));
  float tear=step(1.0-clamp((abs(uVel)-1.5)*0.012,0.0,0.3),rnd);
  uv.x+=tear*sign(uVel)*(rnd-0.5)*0.22;

  vec2 c=uBlob.xy*vec2(0.5*uRes.x/uRes.y,0.5);
  vec2 p=uv-c;
  p-=(uMouse-0.5)*vec2(0.06,-0.06);
  float R=max(uBlob.z,0.02);

  // morphing silhouette
  vec3 q=vec3(p/R*0.85,t*0.11+uScroll*1.7);
  float w=fbm(q+vec3(fbm(q*1.3+4.0),fbm(q*1.3+9.0),0.0)*0.9);
  float ang=atan(p.y,p.x);
  float rad=R*(1.0+0.30*w+0.05*sin(ang*3.0+t*0.5));
  float len=length(p);
  float d=len-rad;
  float inside=smoothstep(0.003,-0.003,d);

  // dome shading
  float h=clamp(1.0-len/rad,0.0,1.0);
  float z=sqrt(h*(2.0-h));
  vec3 nrm=normalize(vec3(p/rad*(1.0+0.5*w),z+0.05));
  float light=clamp(dot(nrm,normalize(vec3(-0.55,0.55,0.65))),0.0,1.0);

  // organic lattice: voronoi cells as holes in a living mesh
  vec2 lp=(p/rad)*2.6+nrm.xy*0.9+vec2(w*0.5,uScroll*2.0);
  vec2 v=voronoi(lp,t*0.35);
  float edge=v.y-v.x;
  float holes=smoothstep(0.06,0.20,edge);
  float tone=inside*(1.0-0.92*holes)*(0.12+1.05*light);
  tone+=inside*smoothstep(0.012,0.0,-d)*0.7;      // rim light
  tone*=uBlob.w;

  // topographic noise contours around everything else
  float field=fbm(vec3(uv*1.25,t*0.04+uScroll*0.8));
  float k=fract(field*5.0+d*2.0);
  float contour=smoothstep(0.045,0.0,min(k,1.0-k))*(1.0-inside);
  // concentric orbit rings radiating from the blob
  float ring=smoothstep(0.0025,0.0,abs(fract(d*6.0-t*0.05)-0.5)-0.497)*(1.0-inside)*smoothstep(0.9,0.0,d);

  // 1-bit ordered dither: the print-like grain of the whole thing
  float th=bayer8(frag);
  float on=step(th+0.02,tone);

  vec3 col=uInk;
  col=mix(col,uPaper,contour*0.05+ring*0.09);
  vec3 blobCol=mix(uAcid,uFlare,tear*0.85);
  col=mix(col,blobCol,on);

  // vignette + flicker
  float vig=smoothstep(1.25,0.35,length((frag/uRes-0.5)*vec2(1.2,1.0)));
  col*=mix(0.55,1.0,vig);
  col*=0.97+0.03*hash1(floor(t*24.0));
  gl_FragColor=vec4(col,1.0);
}
`;

type Key = [number, number, number, number];

function readKeys(): { center: number; key: Key }[] {
  const out: { center: number; key: Key }[] = [];
  document.querySelectorAll<HTMLElement>('[data-blob]').forEach((el) => {
    const parts = (el.dataset.blob || '').split(/\s+/).map(Number);
    if (parts.length !== 4 || parts.some(Number.isNaN)) return;
    const r = el.getBoundingClientRect();
    out.push({ center: r.top + window.scrollY + r.height / 2, key: parts as Key });
  });
  return out.sort((a, b) => a.center - b.center);
}

const ease = (x: number) => x * x * (3 - 2 * x);

export default function NoiseField() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // Render at half resolution and upscale with crisp pixels: cheaper, and the
    // dither reads as chunky print grain.
    const scale = 0.5;
    let renderer: Renderer;
    try {
      renderer = new Renderer({ dpr: scale, alpha: false, antialias: false, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL: CSS fallback background stays
    }
    const gl = renderer.gl;
    el.appendChild(gl.canvas);

    const hex = (h: string) => {
      const n = parseInt(h.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const program = new Program(gl, {
      vertex: fullscreenVertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: [1, 1] },
        uMouse: { value: [0.5, 0.5] },
        uBlob: { value: [0.35, 0.1, 0.3, 1] },
        uVel: { value: 0 },
        uScroll: { value: 0 },
        uAcid: { value: hex('#c8ff2e') },
        uFlare: { value: hex('#ff4d1f') },
        uInk: { value: hex('#0b0b0a') },
        uPaper: { value: hex('#e9e6df') },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let keys = readKeys();
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      program.uniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
      keys = readKeys();
    };
    resize();
    window.addEventListener('resize', resize);
    const ro = new ResizeObserver(() => (keys = readKeys()));
    ro.observe(document.body);

    const blob: Key = [...(keys[0]?.key ?? [0.4, 0, 0.3, 1])] as Key;
    const mouse = [0.5, 0.5];
    let vel = 0;
    const reduced = prefersReducedMotion();
    let raf = 0;
    let visible = true;
    const onVis = () => (visible = !document.hidden);
    document.addEventListener('visibilitychange', onVis);

    const target = (): Key => {
      if (!keys.length) return blob;
      const mid = scrollState.y + window.innerHeight / 2;
      if (mid <= keys[0].center) return keys[0].key;
      for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i], b = keys[i + 1];
        if (mid <= b.center) {
          const t = ease((mid - a.center) / Math.max(1, b.center - a.center));
          return a.key.map((v, j) => v + (b.key[j] - v) * t) as Key;
        }
      }
      return keys[keys.length - 1].key;
    };

    const start = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const tg = target();
      for (let i = 0; i < 4; i++) blob[i] += (tg[i] - blob[i]) * 0.08;
      mouse[0] += (scrollState.mouse.x - mouse[0]) * 0.05;
      mouse[1] += (scrollState.mouse.y - mouse[1]) * 0.05;
      vel += (scrollState.velocity - vel) * 0.15;
      const u = program.uniforms;
      u.uTime.value = reduced ? 0 : (performance.now() - start) / 1000;
      // keep the blob in proportion on tall phone screens
      const fit = Math.min(1, window.innerWidth / window.innerHeight / 1.4);
      u.uBlob.value = [blob[0], blob[1], blob[2] * (0.45 + 0.55 * fit), blob[3]];
      u.uMouse.value = mouse;
      u.uVel.value = reduced ? 0 : vel;
      u.uScroll.value = scrollState.progress;
      renderer.render({ scene: mesh });
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      ro.disconnect();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl.canvas.remove();
    };
  }, []);

  return <div ref={host} className="noise-field" aria-hidden />;
}
