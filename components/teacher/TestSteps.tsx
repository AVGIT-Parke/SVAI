'use client';
/* The 4 test-day steps (step 4 Session report added 12-18), shown two ways (William 12-18, "they need to know this is a three-step process"):
   side = always in the teacher sidebar (steps not reachable yet are grey); strip = across the top of T41, T42, T43. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { STEPS, getStep } from '@/lib/teachStep';

export function useStep() {
  const [s, set] = useState(0);
  useEffect(() => { const up = () => set(getStep()); up(); addEventListener('teachstep', up); return () => removeEventListener('teachstep', up); }, []);
  return s;
}
// which step is "now": open room = 1, running = 2, over = 3, report = 4
const nowOf = (s: number) => (s <= 1 ? 1 : Math.min(s, 4));
const doneOf = (n: number, s: number) => s > n;
const hrefOf = (n: number, s: number) => (n === 1 ? (s <= 3 ? '/teacher/room' : '') : n === 2 ? (s === 2 ? '/teacher/room' : '') : n === 3 ? (s === 3 ? '/teacher/room' : '') : s >= 4 ? '/teacher/report' : '');
const LOCK = ['', 'Opens 9:00, 30 minutes before the test', 'After you press Start clock', 'When the test ends', 'After you close the room'];

export function SideSteps() {
  const s = useStep(); const path = usePathname() || '';
  const onPage = path === '/teacher/room' || path === '/teacher/report';
  return (
    <div className="tsteps sidebox">
      <div className="tshead">Today&rsquo;s test <small>9:30 &middot; Lab 1 &middot; 4 steps</small></div>
      {STEPS.map(st => {
        const done = doneOf(st.n, s), now = onPage && nowOf(s) === st.n && !done, href = hrefOf(st.n, s);
        const cls = 'tstep' + (done ? ' t-done' : '') + (now ? ' t-now' : '') + (!href && !done ? ' t-locked' : '');
        const body = <><i>{done ? '✓' : st.n}</i><span>{st.name}<small>{href || done ? st.sub : LOCK[st.n]}</small></span></>;
        return href ? <Link key={st.n} href={href} className={cls}>{body}</Link> : <div key={st.n} className={cls}>{body}</div>;
      })}
      <nav className="navafter" aria-label="More"><Link href="/teacher/message" className={path === '/teacher/message' ? 'on' : undefined}>Message SVAI</Link></nav>
    </div>
  );
}

export function StepStrip({ at, note, compact }: { at?: number; note?: React.ReactNode; compact?: boolean }) {
  const s = useStep(); const a = at ?? (s >= 5 ? 0 : nowOf(s));
  return (
    <div className={'tsteps strip' + (compact ? ' compact' : '')}>
      {STEPS.map((st, i) => {
        const done = doneOf(st.n, s), now = st.n === a && !done;
        return (
          <div key={st.n} className={'tstep' + (done ? ' t-done' : '') + (now ? ' t-now' : '')}>
            {i > 0 && <b className="arr">&rsaquo;</b>}
            <i>{done ? '✓' : st.n}</i><span>Step {st.n}: {st.name}<small>{st.sub}</small></span>
          </div>
        );
      })}
      {note && <p className="tsnote">{note}</p>}
    </div>
  );
}
