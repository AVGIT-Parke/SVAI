'use client';
/* Sub-screen tabs for an admin area (a, b, c ...). Sits above the page heading. */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { where } from '@/lib/adminNav';
export default function AdminTabs() {
  const path = usePathname() || '';
  const { area } = where(path);
  if (!area?.tabs) return null;
  return (
    <div className="atabs" role="tablist">
      {area.tabs.map(t => <Link key={t.href} href={t.href} role="tab" aria-selected={t.href === path} className={t.href === path ? 'on' : undefined}><b>{t.code.slice(-1)}</b>{t.label}</Link>)}
    </div>
  );
}
