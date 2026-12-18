'use client';
/* Moving line background (DESIGN.md section 6): sparse, evenly spread, faint, very slow.
   Saffron drifts from the upper right, green from the lower left, both fading into gold. */
import { useEffect, useRef } from 'react';

function rng(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}
function makeNoise(R: () => number) {
  const p = new Uint8Array(512);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) { const j = (R() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const f = (t: number) => t * t * t * (t * (t * 6 - 15) + 10), L = (a: number, b: number, t: number) => a + t * (b - a);
  const g = (h: number, x: number, y: number, z: number) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return (h & 1 ? -u : u) + (h & 2 ? -v : v); };
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = f(x), v = f(y), w = f(z), A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, Bb = p[X + 1] + Y, BA = p[Bb] + Z, BB = p[Bb + 1] + Z;
    return L(L(L(g(p[AA], x, y, z), g(p[BA], x - 1, y, z), u), L(g(p[AB], x, y - 1, z), g(p[BB], x - 1, y - 1, z), u), v),
      L(L(g(p[AA + 1], x, y, z - 1), g(p[BA + 1], x - 1, y, z - 1), u), L(g(p[AB + 1], x, y - 1, z - 1), g(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  };
}

type Strand = { sf: number; x0: number; y0: number; w: number; a: number; len: number; j: number };

export default function LineField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const cx = cv.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const R = rng(2027), n = makeNoise(R);
    const SAF = '248,182,96', GRN = '88,196,116', GOLD = '242,216,140';
    let W = 0, H = 0, S: Strand[] = [], t = 0, last = 0, raf = 0, rt: ReturnType<typeof setTimeout> | undefined;
    function setup() {
      W = innerWidth; H = innerHeight; cv.width = W; cv.height = H; cx.lineCap = 'round'; cx.lineJoin = 'round';
      S = []; const k = Math.max(0.7, Math.min(1.3, (W * H) / 1e6));
      const nS = Math.round(70 * k), nG = Math.round(56 * k);
      for (let i = 0; i < nS; i++) { const u = (i + R() * 0.8) / nS; S.push({ sf: 1, x0: W * (0.28 + u * 0.8), y0: -8 + R() * H * 0.4, w: 0.5 + R() * 0.6, a: 0.135 + R() * 0.12, len: 70 + R() * 60, j: R() * 6 }); }
      for (let i = 0; i < nG; i++) { const u = (i + R() * 0.8) / nG; S.push({ sf: 0, x0: -8 + u * W * 0.62, y0: H * (0.6 + R() * 0.42), w: 0.5 + R() * 0.6, a: 0.135 + R() * 0.12, len: 70 + R() * 60, j: R() * 6 }); }
    }
    function frame() {
      cx.clearRect(0, 0, W, H);
      for (const s of S) {
        let x = s.x0 + Math.sin(t * 2 + s.j) * 10, y = s.y0 + Math.cos(t * 1.6 + s.j) * 8;
        const gr = cx.createLinearGradient(x, y, s.sf ? x - W * 0.45 : x + W * 0.45, s.sf ? y + H * 0.55 : y - H * 0.55);
        const c = s.sf ? SAF : GRN;
        gr.addColorStop(0, `rgba(${c},${s.a})`); gr.addColorStop(0.6, `rgba(${GOLD},${(s.a * 0.7).toFixed(3)})`); gr.addColorStop(1, `rgba(${GOLD},0)`);
        cx.strokeStyle = gr; cx.lineWidth = s.w; cx.beginPath(); cx.moveTo(x, y);
        for (let k = 0; k < s.len; k++) {
          const a = n(x * 0.0008, y * 0.0008, t) * Math.PI * 0.9 + (s.sf ? 2.45 : -0.75);
          x += Math.cos(a) * 6; y += Math.sin(a) * 6; cx.lineTo(x, y);
          if (x < -60 || x > W + 60 || y < -60 || y > H + 60) break;
        }
        cx.stroke();
      }
      t += 0.0005;
    }
    function loop(ts: number) { raf = requestAnimationFrame(loop); if (ts - last < 32) return; last = ts; frame(); }
    function start() { cancelAnimationFrame(raf); setup(); frame(); if (!still) raf = requestAnimationFrame(loop); }
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden && !still) raf = requestAnimationFrame(loop); };
    const rs = () => { clearTimeout(rt); rt = setTimeout(start, 250); };
    document.addEventListener('visibilitychange', vis); addEventListener('resize', rs);
    start();
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); removeEventListener('resize', rs); };
  }, []);
  return (<><canvas id="field" ref={ref} aria-hidden="true" /><div className="glow" /></>);
}
