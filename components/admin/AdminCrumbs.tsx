'use client';
/* Breadcrumb trail for the SVAI admin area (DESIGN.md "Breadcrumbs"): Dashboard > page. None on the dashboard itself. */
import { usePathname } from 'next/navigation';
import Crumbs from '@/components/Crumbs';
export default function AdminCrumbs({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname() || '';
  const page = items.find(i => i.href === path);
  if (!page || path === '/svai') return null;
  return <Crumbs items={[{ label: 'Dashboard', href: '/svai' }, { label: page.label }]} />;
}
