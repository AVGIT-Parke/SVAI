'use client';
/* Breadcrumb trail for the principal area (DESIGN.md "Breadcrumbs"). Starts with the role's dashboard
   ("Principal dashboard" or "Administrator dashboard", William 12-12) so it's clear who is logged in.
   On the dashboard itself it shows just that first step. Draft only: a small page-number tag (e.g. PRIN-27)
   at the end, so pages can be matched to their specs; remove it for the real site. */
import { usePathname } from 'next/navigation';
import Crumbs from './Crumbs';
import { useRole } from '@/lib/useRole';
const NUM: Record<string, string> = {
  '/principal': 'PRIN-20', '/principal/test-dates': 'PRIN-21', '/principal/students': 'PRIN-22', '/principal/teachers': 'PRIN-23',
  '/principal/submit': 'PRIN-24', '/principal/invoice': 'PRIN-25', '/principal/computers': 'PRIN-26', '/principal/results': 'PRIN-27', '/principal/message': 'PRIN-28',
};
export default function PrinCrumbs({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname() || '';
  const [role] = useRole();
  const page = items.find(i => i.href === path);
  if (!page) return null;
  const dash = role === 'admin' ? 'Administrator dashboard' : 'Principal dashboard';
  const trail = path === '/principal' ? [{ label: dash }] : [{ label: dash, href: '/principal' }, { label: page.label }];
  return <>{<Crumbs items={trail} />}<span className="pgtag" title="Page number (draft only)">{NUM[path]}</span></>;
}
