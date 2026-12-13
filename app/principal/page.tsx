import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';
import DashTitle from '@/components/DashTitle';

/* PRIN-20 School Dashboard v11 (12-11, 7C T32): shortened text to fit 1366x650. v9 (12-11, 7C T14): centred notes, green buttons when done; PRIN-21 = numbers+dates, PRIN-22 = students; v8 (T13) six-step flow; was v7 (T9), v6 (T7):
   cards 1-3 = the setup steps the principal MUST finish (students, teachers, test dates);
   cards 4-6 = what to do next before test day (teachers registered, payment, school computers);
   bottom = one KEY EVENTS timeline. v5 kept in git history and Working files. Sample data. */
const TRACK = [
  { n: '1', t: 'School numbers and test dates', big: '7', of: 'sessions', pct: 100, note: '186 students, 60 computers. Every class has its seats.', href: '/principal/test-dates', go: 'Test dates', state: 'ok' },
  { n: '2', t: 'Enter your students', big: '186', of: 'of 186', pct: 95, note: '3 rows need fixing. 14 have no session yet.', href: '/principal/students', go: 'Students', state: 'now' },
  { n: '3', t: 'Enter your teachers', big: '4', of: 'entered', pct: 75, note: '3 signed up. 6 of 7 sessions have a supervisor.', href: '/principal/teachers', go: 'Teachers', state: 'now' },
  { n: '4', t: 'Review and submit', big: 'Not yet', of: '', pct: 0, note: 'Opens when steps 1 to 3 are green.', href: '/principal/submit', go: 'Submit', state: 'wait' },
  { n: '5', t: 'SVAI payment', big: '—', of: '', pct: 0, note: 'Link by email after you submit. By 5 January.', href: '/principal/invoice', go: 'Payment', state: 'wait' },
  { n: '6', t: 'Computers checked in', big: '0', of: 'of 60', pct: 0, note: 'Every test computer set up. By 6 January.', href: '/principal/computers', go: 'Computers', state: 'wait' },
];
const EVENTS = [
  { t: 'Submitted to SVAI', d: 'after steps 1 to 3', c: 'soon' },
  { t: 'Payment link', d: 'after you submit', c: '' },
  { t: 'SVAI payment', d: 'suggested by 5 Jan', c: '' },
  { t: 'Computers ready', d: 'by 6 Jan', c: '' },
  { t: 'Season opens', d: '10 Jan', c: '' },
  { t: 'Your test days', d: '14 and 15 Jan', c: 'gold' },
  { t: 'Results to you', d: '24 h+ after testing', c: '' },
];

export default function PrincipalDashboard() {
  return (
    <Panel id="prin-20" inner="area">
      <DashTitle />
      <p className="welcome">Delhi Public School, Bengaluru East &middot; 37 days to your first test day. Here is how far your school has come.</p>
      <div className="box steps">
        <h4>How to set up your school <span className="later" aria-disabled="true"><b className="latertag">Coming later</b> <span><b>School progress over the year:</b> teacher quizzes and phone practice show how your students improve.</span></span></h4>
        <ol>
          <li><b>Test dates.</b> Students per class, computers per lab, sessions and marks.</li>
          <li><b>Students.</b> Type or paste your list; choose each session.</li>
          <li><b>Teachers.</b> Add teachers; pick who supervises each session.</li>
          <li><b>Review and submit.</b> Tick parent permission and submit to SVAI.</li>
          <li><b>SVAI payment.</b> Pay with the link we email you.</li>
          <li><b>Computers checked in.</b> Set up every test computer before test day.</li>
        </ol>
      </div>
      <div className="tkgroups"><span>Set up your school: finish all three</span><span>Then: submit, pay and get ready</span></div>
      <div className="track">
        {TRACK.map(x => (
          <div key={x.n} className={'tk ' + x.state + (x.n === '4' ? ' g2' : '')}>
            <span className="n">{x.n}</span>
            <h3>{x.t}</h3>
            <p className="big"><b>{x.big}</b> {x.of}</p>
            <div className="bar"><i style={{ width: x.pct + '%' }} /></div>
            <p className="tnote">{x.note}</p>
            <Link className={'btn line mini' + (x.state === 'ok' ? ' isdone' : '')} href={x.href}>{x.go} <Arrow /></Link>
          </div>
        ))}
      </div>
      <div className="box kevents">
        <h4>Key events <span className="kgreen">When all the buttons above are green, you&rsquo;re fully prepared.</span></h4>
        <ol className="tline">
          <li className="today"><i /><b>Today</b><span>10 Dec</span></li>
          {EVENTS.map(e => <li key={e.t} className={e.c}><i /><b>{e.t}</b><span>{e.d}</span></li>)}
        </ol>
      </div>
    </Panel>
  );
}
