'use client';
/* Version C top bar (where Version B's sub-bar was): the MAIN menu - Master, Action, Completion, Maintenance dashboards. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MASTER, SECTIONS, whereC } from '@/lib/adminNavC';
export default function CTabs() {
  const path = usePathname() || '';
  const { sec } = whereC(path);
  const all = [{ href: MASTER.href, label: 'Master dashboard', on: !sec }, ...SECTIONS.map(s => ({ href: s.href, label: s.label, on: s === sec }))];
  return <div className="atabs ctop" role="tablist">{all.map(t => <Link key={t.href} href={t.href} role="tab" aria-selected={t.on} className={[t.on ? 'on' : '', t.href === MASTER.href ? 'mdb' : ''].join(' ').trim() || undefined}>{t.label}</Link>)}</div>;
}
