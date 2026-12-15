/* SVAI admin VERSION C (William 12-13): main menu in the top bar, section screens in the sidebar: Master dashboard with three sections - Action, Completion, Maintenance.
   Each section has its own dashboard and lettered screens (tabs). Version A (/svai) is kept unchanged for comparison. */
export type BItem = { href: string; label: string; code: string; stage?: string; group?: string; blurb: string };
export type BSection = { key: string; href: string; label: string; code: string; items: BItem[] };
export const MASTER = { href: '/svai-c', label: 'Master dashboard', code: 'SVAI-10' };
export const SECTIONS: BSection[] = [
  { key: 'action', href: '/svai-c/action', label: 'Action dashboard', code: 'SVAI-11', items: [
    { href: '/svai-c/action/invitation', label: 'School Invitation', code: 'SVAI-11a', stage: 'Stage 1', blurb: 'Send each principal the registration link and PIN' },
    { href: '/svai-c/action/registration', label: 'School Registration', code: 'SVAI-11b', stage: 'Stage 2', blurb: 'Check new schools, approve, welcome email' },
    { href: '/svai-c/action/progress', label: 'School Progress', code: 'SVAI-11c', stage: 'Stage 3', blurb: 'Six boxes per school; open its principal view' },
    { href: '/svai-c/action/invoicing', label: 'School Invoicing', code: 'SVAI-11d', stage: 'Stage 4', blurb: 'Set price, send invoice, mark paid' },
    { href: '/svai-c/action/thank-you', label: 'School Kudos', code: 'SVAI-11e', stage: 'Stage 5', blurb: 'Thank each school for getting ready' },
    { href: '/svai-c/action/responding', label: 'School Messages', code: 'SVAI-11f', stage: 'Misc', blurb: 'Contact form and Message SVAI inbox' },
    { href: '/svai-c/action/email-history', label: 'Email History', code: 'SVAI-11g', stage: 'Misc', blurb: 'Every email sent and every reply, per school' },
  ] },
  { key: 'completion', href: '/svai-c/completion', label: 'Completion dashboard', code: 'SVAI-12', items: [
    { href: '/svai-c/completion/by-school', label: 'Completed School Tests', code: 'SVAI-12a', blurb: 'Review each session, release scores and certificates' },
    { href: '/svai-c/completion/by-student', label: 'Completed Student Tests', code: 'SVAI-12b', blurb: 'Every student who tested: status, score, certificate' },
    { href: '/svai-c/completion/scores-sent', label: 'Results Delivered', code: 'SVAI-12c', blurb: 'What each principal has received and opened' },
    { href: '/svai-c/completion/retests', label: 'Retests', code: 'SVAI-12d', blurb: 'Absent or not passed: offer a retest' },
    { href: '/svai-c/completion/season-thank-you', label: 'Season thank you', code: 'SVAI-12e', blurb: 'We are with you all year' },
  ] },
  { key: 'maintenance', href: '/svai-c/maintenance', label: 'Testing and Oversight dashboard', code: 'SVAI-13', items: [
    { href: '/svai-c/maintenance/background', label: 'Background material', code: 'SVAI-13a', group: 'Test Data', blurb: 'Books and syllabus maps the questions come from' },
    { href: '/svai-c/maintenance/question-generation', label: 'Question generation', code: 'SVAI-13b', group: 'Test Data', blurb: 'Batches of questions, marked OK, Fix or Drop' },
    { href: '/svai-c/maintenance/load-tests', label: 'Load questions', code: 'SVAI-13c', group: 'Test Data', blurb: 'Upload the question bank Excel; the site checks it' },
    { href: '/svai-c/maintenance/create-tests', label: 'Create tests', code: 'SVAI-13d', group: 'Test Data', blurb: '5 versions per test, spot check, sign off, lock' },
    { href: '/svai-c/maintenance/who-got-test', label: 'Who got which test', code: 'SVAI-13e', group: 'Test Data', blurb: 'Which version each student got' },
    { href: '/svai-c/maintenance/question-scores', label: 'Question scores', code: 'SVAI-13f', group: 'Test Data', blurb: 'How each question did: too hard, too easy' },
    { href: '/svai-c/maintenance/live-monitor', label: 'Live monitor', code: 'SVAI-13g', group: 'Site Review', blurb: 'Test day at a glance, with alerts' },
    { href: '/svai-c/maintenance/principal-view', label: 'Principal view', code: 'SVAI-13h', group: 'Site Review', blurb: 'Every principal screen for one school, view only' },
  ] },
  { key: 'settings', href: '/svai-c/settings', label: 'Settings dashboard', code: 'SVAI-14', items: [
    { href: '/svai-c/settings/season', label: 'Season settings', code: 'SVAI-14a', blurb: 'Season rules, staff, change log' },
    { href: '/svai-c/settings/test-lab', label: 'Test lab', code: 'SVAI-14b', blurb: 'Be a mock principal, teacher, student' },
    { href: '/svai-c/settings/email-templates', label: 'Email templates', code: 'SVAI-14c', blurb: 'See each email the site sends' },
  ] },
];
export function whereC(path: string) {
  const sec = SECTIONS.find(s => path === s.href || path.startsWith(s.href + '/'));
  const item = sec?.items.find(i => path === i.href || path.startsWith(i.href + '/'));
  return { sec, item };
}
