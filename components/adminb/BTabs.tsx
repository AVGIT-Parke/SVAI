'use client';
/* Version B screen tabs: the screens of the current section (stages on the Action side). */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { whereB } from '@/lib/adminNavB';
export default function BTabs() {
  const path = usePathname() || '';
  const { sec, item } = whereB(path);
  if (!sec) return null;
  return (
    <div className="atabs" role="tablist">
      {sec.items.map(t => <Link key={t.href} href={t.href} role="tab" aria-selected={t === item} className={t === item ? 'on' : undefined}><b>{t.stage ? t.stage.replace('Stage ', '') : t.code.slice(-1)}</b>{t.label}</Link>)}
    </div>
  );
}
