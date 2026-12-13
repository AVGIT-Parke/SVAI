/* SVAI admin VERSION B (William 12-12 night): Master dashboard with three sections - Action, Completion, Maintenance.
   Each section has its own dashboard and lettered screens (tabs). Version A (/svai) is kept unchanged for comparison. */
export type BItem = { href: string; label: string; code: string; stage?: string; blurb: string };
export type BSection = { key: string; href: string; label: string; code: string; items: BItem[] };
export const MASTER = { href: '/svai-b', label: 'Master dashboard', code: 'SVAI-10' };
export const SECTIONS: BSection[] = [
  { key: 'action', href: '/svai-b/action', label: 'Action dashboard', code: 'SVAI-11', items: [
    { href: '/svai-b/action/invitation', label: 'Invitation', code: 'SVAI-11a', stage: 'Stage 1', blurb: 'Send each principal the registration link and PIN' },
    { href: '/svai-b/action/registration', label: 'Registration', code: 'SVAI-11b', stage: 'Stage 2', blurb: 'Check new schools, approve, welcome email' },
    { href: '/svai-b/action/progress', label: 'Progress monitoring', code: 'SVAI-11c', stage: 'Stage 3', blurb: 'Six boxes per school; open its principal view' },
    { href: '/svai-b/action/invoicing', label: 'Invoicing', code: 'SVAI-11d', stage: 'Stage 4', blurb: 'Set price, send invoice, mark paid' },
    { href: '/svai-b/action/thank-you', label: 'Thank you', code: 'SVAI-11e', stage: 'Stage 5', blurb: 'Thank each school after its tests' },
    { href: '/svai-b/action/responding', label: 'Responding', code: 'SVAI-11f', stage: 'Misc', blurb: 'Contact form and Message SVAI inbox' },
  ] },
  { key: 'completion', href: '/svai-b/completion', label: 'Completion dashboard', code: 'SVAI-12', items: [
    { href: '/svai-b/completion/by-school', label: 'Review by school', code: 'SVAI-12a', blurb: 'Check each session, release results' },
    { href: '/svai-b/completion/by-student', label: 'Review by student', code: 'SVAI-12b', blurb: 'Every student: tested, score, certificate' },
    { href: '/svai-b/completion/scores-sent', label: 'Scores sent', code: 'SVAI-12c', blurb: 'Results emailed to each principal' },
    { href: '/svai-b/completion/certificates-sent', label: 'Certificates sent', code: 'SVAI-12d', blurb: 'Certificates made and sent' },
    { href: '/svai-b/completion/retests', label: 'Retests', code: 'SVAI-12e', blurb: 'Absent or not passed: offer a retest' },
  ] },
  { key: 'maintenance', href: '/svai-b/maintenance', label: 'Maintenance dashboard', code: 'SVAI-13', items: [
    { href: '/svai-b/maintenance/load-tests', label: 'Load tests', code: 'SVAI-13a', blurb: 'Upload the five versions of each test' },
    { href: '/svai-b/maintenance/question-review', label: 'Test Q review', code: 'SVAI-13b', blurb: 'Read and approve every question' },
    { href: '/svai-b/maintenance/who-got-test', label: 'Who got test', code: 'SVAI-13c', blurb: 'Which version each student got' },
    { href: '/svai-b/maintenance/question-scores', label: 'Question scores', code: 'SVAI-13d', blurb: 'How each question did: too hard, too easy' },
    { href: '/svai-b/maintenance/live-monitor', label: 'Live monitor', code: 'SVAI-13e', blurb: 'Rooms testing now, dropped students' },
    { href: '/svai-b/maintenance/settings', label: 'Settings', code: 'SVAI-13f', blurb: 'Season rules, staff, change log' },
    { href: '/svai-b/maintenance/test-lab', label: 'Test lab', code: 'SVAI-13g', blurb: 'Be a mock principal, teacher, student' },
  ] },
];
export function whereB(path: string) {
  const sec = SECTIONS.find(s => path === s.href || path.startsWith(s.href + '/'));
  const item = sec?.items.find(i => path === i.href || path.startsWith(i.href + '/'));
  return { sec, item };
}
