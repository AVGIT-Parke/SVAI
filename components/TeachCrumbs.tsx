'use client';
/* Breadcrumb trail for the teacher area (DESIGN.md "Breadcrumbs"): starts at the teacher dashboard, none on the
   dashboard itself. Draft only: small page-number tag (TEACH-40..43) so pages match their specs. */
import { usePathname } from 'next/navigation';
import Crumbs from './Crumbs';
const NUM: Record<string, string> = { '/teacher': 'TEACH-40', '/teacher/message': 'TEACH-43' };
const NAME: Record<string, string> = { '/teacher/message': 'Message SVAI' };
export default function TeachCrumbs() {
  const path = usePathname() || '';
  const trail = NAME[path] ? [{ label: 'Teacher dashboard', href: '/teacher' }, { label: NAME[path] }] : [];
  return <><Crumbs items={trail} />{NUM[path] && <span className="pgtag" title="Page number (draft only)">{NUM[path]}</span>}</>;
}
