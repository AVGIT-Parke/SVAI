'use client';
/* Breadcrumb trail for the teacher area (DESIGN.md "Breadcrumbs"): starts at the teacher dashboard, none on the
   dashboard or log in. Draft only: small page-number tag (TEACH-40..44) so pages match their specs.
   Page order (12-17): TEACH-40 Log In, 41 Dashboard, 42 Test Room, 43 Session Report, 44 Message SVAI. */
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Crumbs from './Crumbs';
const NUM: Record<string, string> = { '/teacher/login': 'TEACH-40', '/teacher': 'TEACH-41', '/teacher/room': 'TEACH-42', '/teacher/report': 'TEACH-43', '/teacher/message': 'TEACH-44' };
const NAME: Record<string, string> = { '/teacher/room': 'Test Room', '/teacher/report': 'Session Report', '/teacher/message': 'Message SVAI' };
export default function TeachCrumbs() {
  const path = usePathname() || '';
  const [sub, setSub] = useState({ p: '', s: '' });
  const cur = useRef(path); cur.current = path;
  useEffect(() => { const f = (e: Event) => setSub({ p: cur.current, s: (e as CustomEvent).detail || '' }); addEventListener('teachsub', f); return () => removeEventListener('teachsub', f); }, []);
  const trail = NAME[path] ? [{ label: 'Teacher dashboard', href: '/teacher' }, { label: NAME[path] }] : [];
  return <><Crumbs items={trail} />{NUM[path] && <span className="pgtag" title="Page number (draft only)">{NUM[path]}{sub.p === path ? sub.s : ''}</span>}</>;
}
