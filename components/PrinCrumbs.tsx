'use client';
/* Breadcrumb trail for the principal area (DESIGN.md "Breadcrumbs"): Dashboard > page. None on the dashboard itself. */
import { usePathname } from 'next/navigation';
import Crumbs from './Crumbs';
export default function PrinCrumbs({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname() || '';
  const page = items.find(i => i.href === path);
  if (!page || path === '/principal') return null;
  return <Crumbs items={[{ label: 'Dashboard', href: '/principal' }, { label: page.label }]} />;
}
