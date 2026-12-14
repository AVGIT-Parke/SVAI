/* Version B dashboards (sample data): Master = three rows of blocks (Action, Completion, Maintenance);
   each section dashboard = its blocks bigger, plus that section's own to-do list. */
import Link from 'next/link';
import { SECTIONS, BSection } from '@/lib/adminNavC';
type S = { big: string; small: string; line: string; warn?: boolean };
const STAT: Record<string, S> = {
  'SVAI-11a': { big: '6', small: 'invites sent', line: '1 opened, not registered · 1 expired', warn: true },
  'SVAI-11b': { big: '2', small: 'waiting for you', line: 'Bishop Cotton, DAV Chennai' , warn: true },
  'SVAI-11c': { big: '1 of 5', small: 'schools ready to test', line: 'Sri Chaitanya stuck 6 days', warn: true },
  'SVAI-11d': { big: '1 of 4', small: 'invoices paid', line: 'Army Public School overdue', warn: true },
  'SVAI-11e': { big: '1', small: 'thank-you to send', line: 'Delhi Public School finished onboarding' },
  'SVAI-11f': { big: '3', small: 'messages to answer', line: '2 principals, 1 contact form', warn: true },
  'SVAI-12b': { big: '4', small: 'sessions held', line: '2 can be released now' , warn: true },
  'SVAI-12a': { big: '294', small: 'of 695 students tested', line: '21 absent so far' },
  'SVAI-12c': { big: '6 of 16', small: 'grades released', line: 'Kendriya Vidyalaya 11-12 today', warn: true },
  'SVAI-12d': { big: '154', small: 'certificates made', line: 'Kendriya Vidyalaya to release', warn: true },
  'SVAI-12e': { big: '1', small: 'offer due now', line: 'Kendriya Vidyalaya', warn: true },
  'SVAI-13a': { big: '6 of 10', small: 'test versions loaded', line: 'CBSE 843: 4 to go', warn: true },
  'SVAI-13b': { big: '612', small: 'of 1,200 questions approved', line: '9 flagged for a second look' , warn: true },
  'SVAI-13c': { big: '5', small: 'versions spread evenly', line: 'Look up any badge' },
  'SVAI-13d': { big: '7', small: 'questions look wrong', line: 'Under 15% or over 95% right' },
  'SVAI-13e': { big: '5', small: 'rooms testing now', line: '1 monitor off' , warn: true },
  'SVAI-14a': { big: '10 Jan', small: 'season opens', line: 'Last change: 12 Dec, Parke Cole' },
  'SVAI-11g': { big: '41', small: 'emails this season', line: '3 replies to read' },
  'SVAI-14c': { big: '13', small: 'email templates', line: 'Invitation to season thank you' },
  'SVAI-12f': { big: '1', small: 'season thank-you to send', line: 'Army Public School' },
  'SVAI-13f': { big: '5', small: 'schools you can open', line: 'See exactly what a principal sees' },
  'SVAI-14b': { big: '3', small: 'mock users ready', line: 'System check 9 Dec, all green' },
};
const TODO: Record<string, [string, string][]> = {
  action: [['/svai-c/action/registration', 'Check 2 new school registrations'], ['/svai-c/action/responding', 'Answer 3 messages'], ['/svai-c/action/invoicing', 'Set Sri Chaitanya’s price, send its invoice'], ['/svai-c/action/progress', 'Phone Sri Chaitanya: no students for 6 days'], ['/svai-c/action/thank-you', 'Thank Army Public School']],
  completion: [['/svai-c/completion/by-school', 'Release Army Public School sessions (held 24 h)'], ['/svai-c/completion/scores-sent', 'Kendriya Vidyalaya grades 11-12 release at 4 PM'], ['/svai-c/completion/certificates-sent', 'Release Kendriya Vidyalaya certificates'], ['/svai-c/completion/retests', 'Email Kendriya Vidyalaya its retest offer'], ['/svai-c/completion/season-thank-you', 'Send Army Public School its season kudos']],
  settings: [['/svai-c/settings/season', 'Check the season dates before 10 Jan'], ['/svai-c/settings/email-templates', 'Read and edit the 13 email templates'], ['/svai-c/settings/test-lab', 'Run a full rehearsal before 2 Jan']],
  maintenance: [['/svai-c/maintenance/load-tests', 'Load 4 more CBSE 843 versions'], ['/svai-c/maintenance/question-review', 'Look at 9 flagged questions'], ['/svai-c/maintenance/live-monitor', 'Delhi Public Lab 2: monitor off']],
};
const SUB: Record<string, string> = {
  action: 'Things you do by hand, in order: from invitation to thank you.',
  completion: 'After the tests: review results, send scores and certificates.',
  maintenance: 'Tests, questions, monitoring, and every principal screen.',
  settings: 'Season rules, the test lab, and the emails the site sends.',
};
function Block({ i, k, big }: { i: BSection['items'][number]; k: number; big?: boolean }) {
  const s = STAT[i.code];
  return (
    <Link href={i.href} className={'acard bcard' + (s.warn ? ' warn' : '') + (big ? ' bbig' : '')}>
      <span className="n">{i.stage || i.code.slice(-1).toUpperCase()}{big ? ' · ' + i.code : ''}</span>
      <h3>{i.label}</h3>
      <p className="big"><b>{s.big}</b> {s.small}</p>
      {big ? <p className="ln">{i.blurb}</p> : null}
      {big && <p className="ln">{s.line}</p>}
      {k >= 0 && null}
    </Link>
  );
}
/* Future pieces (William 12-13, from India talks): shown greyed with a COMING LATER tag and not clickable, so they are not worked on now. */
const LATER = [
  { t: 'Programs', l: 'Test season: live now. Teacher quizzes and the student practice app (phone): coming later.' },
  { t: 'Growth reports', l: 'Each school and class over the whole year, not just one test.' },
  { t: 'Question bank', l: 'Every question by subject and chapter, reused for quizzes and practice.' },
  { t: 'Data and backups', l: 'When the last backup ran. Export everything, or one school\u2019s data, as files.' },
  { t: 'Archive and retention', l: 'Close out a season, archive students who have left, and set how long personal data is kept (privacy page: 10 years).' },
];
export function Later({ only }: { only?: string[] }) {
  return <>{LATER.filter(x => !only || only.includes(x.t)).map(x => <div key={x.t} className="later" aria-disabled="true"><span className="ltag">Coming later</span><h3>{x.t}</h3><p>{x.l}</p></div>)}</>;
}
export function MasterDash() {
  return (
    <>
      <h2>Master <em>dashboard</em></h2>
      <p className="welcome">Three rows: what you do by hand, what happens after the tests, and keeping the system running.</p>
      <div className="brows">
        {SECTIONS.map(sec => (
          <div key={sec.key} className={'brow b-' + sec.key}>
            <Link href={sec.href} className="bhead"><b>{sec.label.replace(' dashboard', '')}</b><span>{sec.code}</span><small>{SUB[sec.key]}</small><i>Open &rsaquo;</i></Link>
            <div className="bblocks" style={{ gridTemplateColumns: `repeat(${sec.items.length},minmax(0,1fr))` }}>{sec.items.map((i, k) => <Block key={i.href} i={i} k={k} />)}</div>
          </div>))}
        <div className="brow b-later"><div className="bhead lhead"><b>Later</b><small>Not this season</small></div><div className="bblocks" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}><Later only={['Programs', 'Growth reports', 'Question bank']} /></div></div>
      </div>
    </>
  );
}
export function SectionDash({ k }: { k: string }) {
  const sec = SECTIONS.find(s => s.key === k)!;
  return (
    <>
      <h2>{sec.label.replace(' dashboard', '')} <em>dashboard</em></h2>
      <p className="welcome">{SUB[k]}</p>
      <div className="ahome">
        <div className={'bsec' + (k === 'action' ? ' bpipe' : '')} style={{ gridTemplateColumns: `repeat(${sec.items.length > 8 ? 5 : sec.items.length > 6 ? 4 : 3},minmax(0,1fr))` }}>{sec.items.map((i, n) => <Block key={i.href} i={i} k={n} big />)}{k === 'settings' && <Later only={['Question bank', 'Data and backups', 'Archive and retention']} />}</div>
        <div className="box todo2"><h4>To do in {sec.label.replace(' dashboard', '').toLowerCase()}</h4><ol>{TODO[k].map(([h, t]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ol></div>
      </div>
    </>
  );
}
