import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* PRIN-20 School Dashboard v6 (12-10, 7C T7, William's arrangement):
   cards 1-3 = the setup steps the principal MUST finish (students, teachers, test dates);
   cards 4-6 = what to do next before test day (teachers registered, payment, school computers);
   bottom = one KEY EVENTS timeline. v5 kept in git history and Working files. Sample data. */
const TRACK = [
  { n: '1', t: 'Enter your students', big: '186', of: 'of 200', pct: 93, note: '3 rows need fixing. When every student is in, tick permission and submit the list.', href: '/principal/students', go: 'Students', state: 'now' },
  { n: '2', t: 'Enter your teachers', big: '4', of: 'entered', pct: 100, note: 'Each teacher got a code by email to register.', href: '/principal/teachers', go: 'Teachers', state: 'ok' },
  { n: '3', t: 'Set your test dates', big: '5', of: 'sessions', pct: 92, note: '14 and 15 January. 172 of 186 students placed in a session.', href: '/principal/test-dates', go: 'Test dates', state: 'now' },
  { n: '4', t: 'Teachers registered', big: '3', of: 'of 4', pct: 75, note: 'Mr. Suresh Menon has not registered yet.', href: '/principal/teachers', go: 'Remind', state: 'now' },
  { n: '5', t: 'Pay SVAI', big: '—', of: '', pct: 0, note: 'Link comes by email after you submit. Suggested by 5 January.', href: '/principal/invoice', go: 'Invoice', state: 'wait' },
  { n: '6', t: 'School computers ready', big: '0', of: 'of 30', pct: 0, note: 'Safe Exam Browser on each test computer, plus a practice log in. By 6 January.', href: '/principal/message', go: 'Ask SVAI', state: 'wait' },
];
const EVENTS = [
  { t: 'Student list submitted', d: 'when complete', c: 'soon' },
  { t: 'Payment link emailed', d: 'after you submit', c: '' },
  { t: 'Pay SVAI', d: 'suggested by 5 Jan', c: '' },
  { t: 'Computers ready, practice log in', d: 'suggested by 6 Jan', c: '' },
  { t: 'Testing season opens', d: '10 Jan', c: '' },
  { t: 'Your test days', d: '14 and 15 Jan', c: 'gold' },
  { t: 'Results to you', d: 'when SVAI releases (24 h+)', c: '' },
];

export default function PrincipalDashboard() {
  return (
    <Panel id="prin-20" inner="area">
      <h2>School <em>dashboard</em></h2>
      <p className="welcome">Delhi Public School, Bengaluru East &middot; 37 days to your first test day. Here is how far your school has come.</p>
      <div className="tkgroups"><span>Set up your school: must be done</span><span>Next: get ready for test day</span></div>
      <div className="track">
        {TRACK.map(x => (
          <div key={x.n} className={'tk ' + x.state + (x.n === '4' ? ' g2' : '')}>
            <span className="n">{x.n}</span>
            <h3>{x.t}</h3>
            <p className="big"><b>{x.big}</b> {x.of}</p>
            <div className="bar"><i style={{ width: x.pct + '%' }} /></div>
            <p className="tnote">{x.note}</p>
            <Link className="btn line mini" href={x.href}>{x.go} <Arrow /></Link>
          </div>
        ))}
      </div>
      <div className="box kevents">
        <h4>Key events</h4>
        <ol className="tline">
          <li className="today"><i /><b>Today</b><span>10 Dec</span></li>
          {EVENTS.map(e => <li key={e.t} className={e.c}><i /><b>{e.t}</b><span>{e.d}</span></li>)}
        </ol>
      </div>
    </Panel>
  );
}
