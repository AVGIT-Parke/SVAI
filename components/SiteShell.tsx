'use client';
/* The frame every public page shares (DESIGN.md section 4):
   left menu with the 3D edge, free-floating links top right, splash SV-000, click flash. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import RegSideHelp from './RegSideHelp';
import SideNote from './SideNote';
import Crumbs, { publicTrail } from './Crumbs';
import { useCallback, useEffect, useRef, useState } from 'react';

const MENU = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/for-schools', label: 'For schools' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/testing', label: 'Testing' },
  { href: '/register-your-school', label: 'Register your school' },
];
const VISION = [
  { id: 'vision', label: 'A Vision' },
  { id: 'students', label: 'For Students' },
  { id: 'teachers', label: 'For Teachers' },
  { id: 'schools', label: 'For Schools' },
]; // SV-07 Student Vision 2027: its own side menu (William 26-12-10)
const FORM_PAGES = ['/register', '/certificate-check', '/privacy']; // SV-01, SV-04, SV-05, SV-06: the home menu does not apply; the sidebar shows instructions

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const onForm = FORM_PAGES.includes(path);
  const bare = ['/contact', '/login', '/forgot-password'].includes(path); // SV-02, SV-03: no side menu, logos centred, gold Home top left only
  const active = path === '/register' ? '/register-your-school' : path;
  const onVision = path === '/student-vision-2027';
  const [vh, setVh] = useState('vision');
  const [regStep, setRegStep] = useState(0);
  useEffect(() => { const on = (e: Event) => setRegStep((e as CustomEvent<number>).detail); addEventListener('svai-regstep', on); return () => removeEventListener('svai-regstep', on); }, []);
  useEffect(() => { const f = () => setVh((location.hash || '#vision').slice(1)); f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, [path]);
  const fb = useRef<HTMLImageElement>(null), fn = useRef<HTMLImageElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]), anims = useRef<Animation[]>([]);

  useEffect(() => { document.body.classList.toggle('onform', onForm); }, [onForm]);
  useEffect(() => { document.body.classList.toggle('oncontact', bare); }, [bare]);
  useEffect(() => { document.body.classList.toggle('onvision', onVision); }, [onVision]); // SV-07: gold Home top left, About + Contact far right, no Log in // SV-02: gold Home top left, no Contact / Vision / Log in

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout); anims.current.forEach(a => a.cancel()); timers.current = []; anims.current = [];
    const B = document.body; const wasSplashing = B.classList.contains('splashing');
    B.classList.remove('splashing', 'splash-side');
    if (fb.current) fb.current.style.opacity = '0'; if (fn.current) fn.current.style.opacity = '0';
    if (wasSplashing) { const p = document.querySelector<HTMLElement>('.panel.on .in'); if (p) { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; } }
  }, []);

  /* SV-000 Splash, about 5.7 s, no sound: Veena grows from the centre, flies to the menu; banner rises, then follows */
  const splash = useCallback(() => {
    finish(); const B = document.body; B.classList.add('splashing');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    const badge = fb.current!, banner = fn.current!;
    const W = innerWidth, H = innerHeight, big = Math.min(H, W) * 0.5, bw = Math.min(W * 0.62, 900), bh = (bw * 175) / 1000;
    const box = (id: string) => { const el = document.getElementById(id)!; return { left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth }; };
    const at = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
    at(1000, () => { badge.style.opacity = '1';
      anims.current.push(badge.animate([{ width: '4px', transform: `translate(${W / 2 - 2}px,${H / 2 - 2}px)` }, { width: big + 'px', transform: `translate(${(W - big) / 2}px,${(H - big) / 2}px)` }], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })); });
    at(2900, () => { B.classList.add('splash-side'); banner.style.opacity = '0'; const t = box('slotBadge');
      anims.current.push(badge.animate([{ width: big + 'px', transform: `translate(${(W - big) / 2}px,${(H - big) / 2}px)` }, { width: t.width + 'px', transform: `translate(${t.left}px,${t.top}px)` }], { duration: 1100, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' })); });
    at(3250, () => { banner.style.opacity = '1';
      anims.current.push(banner.animate([{ width: bw + 'px', opacity: 0, transform: `translate(${(W - bw) / 2}px,${H * 0.72}px)` }, { width: bw + 'px', opacity: 1, transform: `translate(${(W - bw) / 2}px,${(H - bh) / 2}px)` }], { duration: 1100, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })); });
    at(4600, () => { const t = box('slotBanner');
      anims.current.push(banner.animate([{ width: bw + 'px', transform: `translate(${(W - bw) / 2}px,${(H - bh) / 2}px)` }, { width: t.width + 'px', transform: `translate(${t.left}px,${t.top}px)` }], { duration: 1000, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' })); });
    at(5700, finish);
  }, [finish]);

  useEffect(() => {
    // once per visit: the first page of a visit only; anything that returns lands on Home without the splash
    try { sessionStorage.setItem('svaiSplash', '1'); } catch { /* private mode */ }
    if (document.body.classList.contains('splashing')) splash();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && document.body.classList.contains('splashing')) finish(); };
    const replay = () => splash();
    const flash = (e: MouseEvent) => { const f = (e.target as HTMLElement).closest('.btn,nav a,.corner a'); if (f) { f.classList.remove('flash'); void (f as HTMLElement).offsetWidth; f.classList.add('flash'); } };
    addEventListener('keydown', key); addEventListener('svai-replay', replay); document.addEventListener('click', flash);
    return () => { removeEventListener('keydown', key); removeEventListener('svai-replay', replay); document.removeEventListener('click', flash); finish(); };
  }, [splash, finish]);

  return (
    <>
      <aside className="side">
        <div className="slot-badge" id="slotBadge"><img src="/img/badge.webp" alt="Silicon Valley AI veena logo" /></div>
        <div className="slot-banner" id="slotBanner"><img src="/img/banner.webp" alt="Silicon Valley AI" /></div>
        <nav id="menu" aria-label="Main menu">
          {onVision ? VISION.map(v => (
            <a key={v.id} href={'#' + v.id} className={vh === v.id ? 'on' : undefined} aria-current={vh === v.id ? 'page' : undefined}>{v.label}</a>
          )) : MENU.map(m => (
            <Link key={m.href} href={m.href} className={active === m.href ? 'on' : undefined} data-p={m.href === '/register-your-school' ? 'register' : undefined} aria-current={active === m.href ? 'page' : undefined}>{m.label}</Link>
          ))}
        </nav>
        {path === '/register' && <RegSideHelp />}
        {onForm && path !== '/register' && <SideNote path={path} />}
        {!onForm && !bare && <Link className="sidelegal" href="/privacy">Privacy and Terms</Link>}
      </aside>

      <Link className="btn gold small tophome" href="/">Home</Link>
      <Crumbs items={publicTrail(path, vh, regStep)} />
      <div className="corner">
        {!onForm && !bare && <Link href="/about">About</Link>}
        {!bare && <Link href="/contact">Contact</Link>}
        {!onForm && !bare && !onVision && <Link href="/student-vision-2027" className="vision">Student Vision 2027</Link>}
        {((!onForm && !bare && !onVision && !path.startsWith('/about')) || path === '/privacy') && <Link className="btn gold small" href="/login">Log in</Link>}
      </div>

      <main>{children}</main>

      <button className="skip" onClick={finish}>Skip</button>
      <img className="fly" ref={fb} src="/img/badge.webp" alt="" />
      <img className="fly" ref={fn} src="/img/banner.webp" alt="" />
    </>
  );
}
