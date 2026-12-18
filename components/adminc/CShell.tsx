'use client';
/* Version C frame: like AreaShell, but the sidebar holds the CURRENT section's screens under its name
   (e.g. "Action Dashboard": Invitation ... Responding). On the Master dashboard the sidebar shows the four dashboards (as in Version B). */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { MASTER, SECTIONS, whereC } from '@/lib/adminNavC';
export default function CShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || '';
  const { sec, item } = whereC(path);
  useEffect(() => {
    const flash = (e: MouseEvent) => { const f = (e.target as HTMLElement).closest('.btn,nav a,.corner a'); if (f) { f.classList.remove('flash'); void (f as HTMLElement).offsetWidth; f.classList.add('flash'); } };
    document.addEventListener('click', flash); return () => document.removeEventListener('click', flash);
  }, []);
  const items = sec ? sec.items.map(i => ({ href: i.href, label: i.label === 'Progress monitoring' ? 'Progress' : i.label, on: i === item, pre: i.stage && i.stage !== 'Misc' ? i.stage.replace('Stage ', '') : '', group: i.group }))
    : [{ href: MASTER.href, label: 'Master dashboard', on: true, pre: '', group: undefined as string | undefined }, ...SECTIONS.map(s => ({ href: s.href, label: s.label.replace(' dashboard', ''), on: false, pre: '', group: undefined as string | undefined }))];
  return (
    <>
      <aside className="side area cside">
        <div className="slot-badge" id="slotBadge"><img src="/img/badge.webp" alt="Silicon Valley AI veena logo" /></div>
        <div className="slot-banner" id="slotBanner"><img src="/img/banner.webp" alt="Silicon Valley AI" /></div>
        {sec && <Link href={sec.href} className={'cshead' + (!item ? ' on' : '')}>{sec.label.replace('dashboard', 'Dashboard')}</Link>}
        <nav id="menu" aria-label="Section menu">
          {items.map((m, n) => [m.group && m.group !== items[n - 1]?.group ? <span key={'g' + m.group} className="cgroup">{m.group}</span> : null, <Link key={m.href} href={m.href} className={m.on ? 'on' : undefined} aria-current={m.on ? 'page' : undefined}>{m.pre && <b className="cpre">{m.pre}</b>}{m.label}</Link>])}
        </nav>
      </aside>
      <div className="corner whobar">
        <span className="who">W. Parke Cole<small>SVAI admin · Version C</small></span>
        <Link className="btn gold small" href="/">Log out</Link>
      </div>
      <main className="cmain">{children}</main>
      <div className="note anote">Draft for review &middot; sample data</div>
    </>
  );
}
