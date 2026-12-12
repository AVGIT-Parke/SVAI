/* SVAI admin area map (SVAI-7B, 12-12 proposal): left-menu areas, each with its sub-screens (tabs, lettered a/b/c). */
export type Tab = { href: string; label: string; code: string };
export type Area = { href: string; label: string; code: string; tabs?: Tab[] };
export const AREAS: Area[] = [
  { href: '/svai', label: 'Dashboard', code: 'SVAI-10' },
  { href: '/svai/schools', label: 'Schools', code: 'SVAI-11', tabs: [
    { href: '/svai/schools', label: 'Invites', code: 'SVAI-11a' },
    { href: '/svai/schools/registrations', label: 'Registrations', code: 'SVAI-11b' },
    { href: '/svai/schools/payments', label: 'Invoices and payments', code: 'SVAI-11c' },
    { href: '/svai/schools/messages', label: 'Messages', code: 'SVAI-11d' }] },
  { href: '/svai/progress', label: 'School progress', code: 'SVAI-12', tabs: [
    { href: '/svai/progress', label: 'Six steps', code: 'SVAI-12a' },
    { href: '/svai/progress/students', label: 'All students', code: 'SVAI-12b' }] },
  { href: '/svai/principal-view', label: 'Principal view', code: 'SVAI-13' },
  { href: '/svai/tests', label: 'Tests', code: 'SVAI-14', tabs: [
    { href: '/svai/tests', label: 'Test versions', code: 'SVAI-14a' },
    { href: '/svai/tests/who-got-which', label: 'Who got which test', code: 'SVAI-14b' }] },
  { href: '/svai/test-lab', label: 'Test lab', code: 'SVAI-15', tabs: [
    { href: '/svai/test-lab', label: 'Be a mock user', code: 'SVAI-15a' },
    { href: '/svai/test-lab/system-check', label: 'System check', code: 'SVAI-15b' }] },
  { href: '/svai/live', label: 'Live monitor', code: 'SVAI-16' },
  { href: '/svai/results', label: 'Results', code: 'SVAI-17', tabs: [
    { href: '/svai/results', label: 'Check and release', code: 'SVAI-17a' },
    { href: '/svai/results/certificates', label: 'Certificates and emails', code: 'SVAI-17b' },
    { href: '/svai/results/retests', label: 'Retests', code: 'SVAI-17c' }] },
  { href: '/svai/settings', label: 'Settings', code: 'SVAI-18' },
];
export function where(path: string) {
  const area = AREAS.filter(a => path === a.href || (a.href !== '/svai' && path.startsWith(a.href + '/'))).sort((a, b) => b.href.length - a.href.length)[0];
  const tab = area?.tabs?.find(t => t.href === path);
  return { area, tab };
}
