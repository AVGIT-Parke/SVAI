import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* PRIN-20 School Dashboard v4 (12-08): follows every job the principal has before test day.
   Sample data: 186 of 200 students entered, 3 of 4 teachers registered, list not yet sent to SVAI. */
const TRACK = [
  { n: '1', t: 'Students entered', big: '186', of: 'of 200', pct: 93, note: '3 rows need fixing', href: '/principal/students', go: 'Students', state: 'now' },
  { n: '2', t: 'Teachers registered', big: '3', of: 'of 4', pct: 75, note: 'Mr. Suresh Menon has not registered yet', href: '/principal/teachers', go: 'Teachers', state: 'now' },
  { n: '3', t: 'Test dates set', big: '5', of: 'sessions', pct: 100, note: '14 and 15 January · 200 seats', href: '/principal/test-dates', go: 'Test dates', state: 'ok' },
  { n: '4', t: 'Students in a test slot', big: '172', of: 'of 186', pct: 92, note: '14 students have no time slot yet', href: '/principal/students', go: 'Slots', state: 'now' },
  { n: '5', t: 'Student list sent to SVAI', big: 'Not yet', of: '', pct: 0, note: 'Tick parent permission, then send the full list', href: '/principal/students', go: 'Send list', state: 'now' },
  { n: '6', t: 'Payment', big: '—', of: '', pct: 0, note: 'SVAI emails your payment link when you send the full list', href: '/principal/invoice', go: 'Invoice', state: 'wait' },
];
const TODO = [
  ['Fix 3 student rows (shown in red)', '/principal/students'],
  ['Enter the last 14 students', '/principal/students'],
  ['Remind Mr. Suresh Menon to register', '/principal/teachers'],
  ['Put 14 students in a test slot', '/principal/students'],
  ['Tick parent or guardian permission, then send the full list to SVAI', '/principal/students'],
];
const DATES = [
  ['Send full student list', 'when ready', 'now'],
  ['Pay SVAI (link sent to you by email)', 'by 5 January', ''],
  ['Practice log in on school computers', '6 January', ''],
  ['Testing season opens', '10 January', ''],
  ['Your test days', '14 and 15 January', 'gold'],
  ['Results to you (held by SVAI)', 'from 24 hours after', ''],
];

export default function PrincipalDashboard() {
  return (
    <Panel id="prin-20" inner="area">
      <h2>School <em>dashboard</em></h2>
      <p className="welcome">Delhi Public School, Bengaluru East &middot; 37 days to your first test day. Here is how far your school has come.</p>
      <div className="track">
        {TRACK.map(x => (
          <div key={x.n} className={'tk ' + x.state}>
            <span className="n">{x.n}</span>
            <h3>{x.t}</h3>
            <p className="big"><b>{x.big}</b> {x.of}</p>
            <div className="bar"><i style={{ width: x.pct + '%' }} /></div>
            <p className="tnote">{x.note}</p>
            <Link className="btn line mini" href={x.href}>{x.go} <Arrow /></Link>
          </div>
        ))}
      </div>
      <div className="dash2">
        <div className="box">
          <h4>To do next</h4>
          <ol className="todo">{TODO.map(([t, h]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ol>
        </div>
        <div className="box">
          <h4>Key dates</h4>
          <ul className="kdates">{DATES.map(([t, d, c]) => <li key={t} className={c}><span>{t}</span><b>{d}</b></li>)}</ul>
        </div>
      </div>
    </Panel>
  );
}
