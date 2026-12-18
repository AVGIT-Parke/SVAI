'use client';
/* Frame for the private areas (Principal, Teacher, SVAI). Same Navy and Gold look as the public site:
   the left menu holds the area's own pages; top right shows who is logged in and Log out. Draft: no real log in yet. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export type AreaItem = { href: string; label: string };

export default function AreaShell({ items, who, where, children, extra }: { items: AreaItem[]; who: string; where: string; children: React.ReactNode; extra?: React.ReactNode }) {
  const path = usePathname();
  const active = items.filter(i => path === i.href || path.startsWith(i.href + '/')).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  useEffect(() => {
    const flash = (e: MouseEvent) => { const f = (e.target as HTMLElement).closest('.btn,nav a,.corner a'); if (f) { f.classList.remove('flash'); void (f as HTMLElement).offsetWidth; f.classList.add('flash'); } };
    document.addEventListener('click', flash); return () => document.removeEventListener('click', flash);
  }, []);
  return (
    <>
      <aside className="side area">
        <div className="slot-badge" id="slotBadge"><img src="/img/badge.webp" alt="Silicon Valley AI veena logo" /></div>
        <div className="slot-banner" id="slotBanner"><img src="/img/banner.webp" alt="Silicon Valley AI" /></div>
        <nav id="menu" aria-label="Area menu">
          {items.map(m => <Link key={m.href} href={m.href} className={active === m.href ? 'on' : undefined} aria-current={active === m.href ? 'page' : undefined}>{m.label}</Link>)}
        </nav>
        {extra}
      </aside>
      <div className="corner whobar">
        <span className="who">{who}<small>{where}</small></span>
        <Link className="btn gold small" href="/">Log out</Link>
      </div>
      <main>{children}</main>
      <div className="note anote">Draft for review &middot; sample data</div>
    </>
  );
}
