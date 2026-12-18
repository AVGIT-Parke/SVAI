'use client';
/* Shared frame for the student test pages (STUD-30..33): no menu, no links out, no breadcrumbs (Safe Exam Browser). */
import { useEffect, useState } from 'react';
import { STUD } from '@/lib/studSample';
import { useStation } from '@/lib/useStation';

export function useOnline() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const up = () => setOn(navigator.onLine); up(); addEventListener('online', up); addEventListener('offline', up);
    return () => { removeEventListener('online', up); removeEventListener('offline', up); };
  }, []);
  return on;
}
export function useStudBody(extra?: string) {
  useEffect(() => {
    document.body.classList.add('stud'); if (extra) document.body.classList.add(extra);
    return () => { document.body.classList.remove('stud'); if (extra) document.body.classList.remove(extra); };
  }, [extra]);
}

export function MyNo() { const s = useStation(); return <>{s.mine || STUD.computer}</>; }
export function StudTop({ middle, right }: { middle?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <header className="stud-top">
      <span className="sleft"><img src="/img/banner.webp" alt="Silicon Valley AI" />{middle && <span className="smid">{middle}</span>}</span>
      {right ?? <div className="where">{STUD.school}<small>{STUD.lab} &middot; Computer <MyNo /> &middot; {STUD.when}</small></div>}
    </header>
  );
}

export function StudBase({ online, offText, left }: { online: boolean; offText: string; left?: React.ReactNode }) {
  const [help, setHelp] = useState(false);
  return (
    <footer className="stud-base">
      <span className="sbl"><span className={'dot' + (online ? '' : ' off')}><i />{online ? 'Online' : offText}</span>{left}</span>
      <button className={'helpbtn' + (help ? ' on' : '')} onClick={() => setHelp(true)}>{help ? 'Your teacher is coming' : 'Help'}</button>
    </footer>
  );
}

/* Draft-only review strip (top centre, like the other areas): page tag + a list that reaches every student screen.
   Sub-screens are opened with ?s=b, ?s=c ... so each one can be checked on its own. */
export const SCREENS: [string, string, string][] = [
  ['STUD-33a', 'Computer ready (green)', '/student-computer'],
  ['STUD-33b', 'Computer not ready (red)', '/student-computer?s=b'],
  ['STUD-33c', 'Computer not set up yet (grey)', '/student-computer?s=c'],
  ['TEACH-45b', 'Teacher sets up: type setup code', '/station-setup'],
  ['TEACH-45c', 'Teacher sets up: pick the number', '/station-setup?s=c'],
  ['STUD-30a', 'Student log in', '/student-login'],
  ['STUD-30b', 'Hello: test getting ready, waiting for teacher', '/student-login?s=b'],
  ['STUD-30c', 'Type the test code', '/student-login?s=c'],
  ['STUD-31a', 'Test question', '/student-test'],
  ['STUD-31b', '10 minutes left', '/student-test?s=b'],
  ['STUD-31c', 'Left the test window', '/student-test?s=c'],
  ['STUD-32a', 'Finished: sending answers', '/student-finished?s=a'],
  ['STUD-32b', 'Finished: answers safe', '/student-finished?s=b'],
  ['STUD-32c', 'Finished: no internet yet', '/student-finished?s=c'],
];
export function screenParam(): string {
  if (typeof window === 'undefined') return '';
  const q = location.hash.includes('?') ? location.hash.split('?')[1] : location.search.slice(1);
  return new URLSearchParams(q).get('s') || '';
}
export function goScreen(href: string) {
  if (document.getElementById('root')?.dataset.onefile) location.hash = href; else location.href = href;
}
export function Draft({ tag }: { tag: string }) {
  return (
    <div className="sdraft">
      <span>Draft for review &middot; sample data</span>
      <span className="sdtag">{tag}</span>
      <select aria-label="Go to a student screen" value="" onChange={e => e.target.value && goScreen(e.target.value)}>
        <option value="">All student screens</option>
        {SCREENS.map(([t, n, h]) => <option key={t} value={h}>{t}  {n}</option>)}
      </select>
    </div>
  );
}
