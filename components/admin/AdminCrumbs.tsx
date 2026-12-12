'use client';
/* Breadcrumb trail for the SVAI admin area (DESIGN.md "Breadcrumbs"): Dashboard > area (> sub-screen). None on the dashboard itself. */
import { usePathname } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
import { where } from '@/lib/adminNav';
export default function AdminCrumbs() {
  const path = usePathname() || '';
  if (path === '/svai') return null;
  const { area, tab } = where(path);
  if (!area) return null;
  const first = !tab || tab === area.tabs?.[0];
  return <Crumbs items={[{ label: 'Dashboard', href: '/svai' }, first ? { label: area.label } : { label: area.label, href: area.href }, ...(first ? [] : [{ label: tab!.label }])]} />;
}
