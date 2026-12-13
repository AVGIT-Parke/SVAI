'use client';
/* Breadcrumb trail for the SVAI admin area (DESIGN.md "Breadcrumbs"), William 12-12:
   "SVAI admin dashboard > Schools > Invites" on every page (just the first step on the dashboard), so it's clear
   where you are. Draft only: a small page-number tag (e.g. SVAI-11a) beside the draft note, like the principal area;
   remove it for the real site. */
import { usePathname } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { where } from '@/lib/adminNav';
export default function AdminCrumbs() {
  const path = usePathname() || '';
  const { area, tab } = where(path);
  if (!area) return null;
  const dash = 'SVAI admin dashboard';
  const trail = path === '/svai' ? [{ label: dash }]
    : [{ label: dash, href: '/svai' }, tab ? { label: area.label, href: area.href } : { label: area.label }, ...(tab ? [{ label: tab.label }] : [])];
  return <>{<Crumbs items={trail} />}<span className="pgtag" title="Page number (draft only)">{tab?.code || area.code}</span></>;
}
