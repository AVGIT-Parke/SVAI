'use client';
/* Shared frame for the student test pages (STUD-30..33): no menu, no links out, no breadcrumbs (Safe Exam Browser). */
import { useEffect, useState } from 'react';
import { STUD } from '@/lib/studSample';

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

export function StudTop({ middle, right }: { middle?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <header className="stud-top">
      <img src="/img/banner.webp" alt="Silicon Valley AI" />
      {middle && <div className="smid">{middle}</div>}
      {right ?? <div className="where">{STUD.school}<small>{STUD.lab} &middot; Computer {STUD.computer} &middot; {STUD.when}</small></div>}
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
