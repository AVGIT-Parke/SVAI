'use client';
/* Breadcrumb trail for the teacher area (DESIGN.md "Breadcrumbs"): starts at the teacher dashboard, none on the
   dashboard or the log-in pages. Draft only: small page-number tag so pages match their specs.
   Page order (12-18): T40 Log In, T40b Generate Your Password, T41 Dashboard, T42 Test Room, T43 Session Report, T44 Message SVAI, T45a Set up computers (7F 12-18). */
import { usePathname } from 'next/navigation';
import Crumbs from './Crumbs';
const NUM: Record<string, string> = { '/teacher/login': 'TEACH-40a', '/teacher/password': 'TEACH-40b', '/teacher': 'TEACH-41', '/teacher/room': 'TEACH-42', '/teacher/report': 'TEACH-43', '/teacher/message': 'TEACH-44', '/teacher/stations': 'TEACH-45a' };
const NAME: Record<string, string> = { '/teacher/room': 'Test Room', '/teacher/report': 'Session Report', '/teacher/message': 'Message SVAI', '/teacher/stations': 'Set up computers' };
export default function TeachCrumbs() {
  const path = usePathname() || '';
  const trail = NAME[path] ? [{ label: 'Teacher dashboard', href: '/teacher' }, { label: NAME[path] }] : [];
  return <><Crumbs items={trail} />{NUM[path] && <span className="pgtag" title="Page number (draft only)">{NUM[path]}</span>}</>;
}
