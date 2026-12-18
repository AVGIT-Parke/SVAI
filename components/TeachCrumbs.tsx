'use client';
/* Breadcrumb trail for the teacher area (DESIGN.md "Breadcrumbs"): starts at the teacher dashboard, none on the
   dashboard or the log-in pages. Draft only: small page-number tag so pages match their specs, plus a list that jumps
   to any teacher screen (William 12-18: "click from screen to screen, really fast"), like the student area's list.
   Page order (12-18): T40a Log In, T40b Generate Your Password, T41 Dashboard, T42 Test Room, T43 Session Report, T44 Message SVAI, T45a Set up computers (7F 12-18). */
import { usePathname, useRouter } from 'next/navigation';
import Crumbs from './Crumbs';
const NUM: Record<string, string> = { '/teacher/login': 'TEACH-40a', '/teacher/password': 'TEACH-40b', '/teacher': 'TEACH-41', '/teacher/room': 'TEACH-42', '/teacher/report': 'TEACH-43', '/teacher/message': 'TEACH-44', '/teacher/stations': 'TEACH-45a' };
const NAME: Record<string, string> = { '/teacher/room': 'Test Room', '/teacher/report': 'Session Report', '/teacher/message': 'Message SVAI', '/teacher/stations': 'Set up computers' };
export const TEACH_SCREENS: [string, string, string][] = [
  ['TEACH-40a', 'Teacher log in', '/teacher/login'],
  ['TEACH-40b', 'Generate your password', '/teacher/password'],
  ['TEACH-41', 'Dashboard', '/teacher'],
  ['TEACH-45a', 'Set up computers', '/teacher/stations'],
  ['TEACH-45b', 'On a student computer: type setup code', '/station-setup'],
  ['TEACH-45c', 'On a student computer: pick the number', '/station-setup?s=c'],
  ['TEACH-42', 'Test Room', '/teacher/room'],
  ['TEACH-43', 'Session Report', '/teacher/report'],
  ['TEACH-44', 'Message SVAI', '/teacher/message'],
];
export default function TeachCrumbs() {
  const path = usePathname() || ''; const router = useRouter();
  const trail = NAME[path] ? [{ label: 'Today\u2019s tests', href: '/teacher' }, { label: NAME[path] }] : [];
  const go = (h: string) => { if (document.getElementById('root')?.dataset.onefile) location.hash = h; else router.push(h); };
  return <><Crumbs items={trail} />{NUM[path] && (
    <span className="pgtag pgjump" title="Page number (draft only)">{NUM[path]}
      <select aria-label="Go to a teacher screen" value="" onChange={e => e.target.value && go(e.target.value)}>
        <option value="">All teacher screens</option>
        {TEACH_SCREENS.map(([t, n, h]) => <option key={t} value={h}>{t}  {n}</option>)}
      </select>
    </span>)}</>;
}
