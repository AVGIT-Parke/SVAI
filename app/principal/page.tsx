import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* PRIN-20 School Dashboard v9 (12-11, 7C T14): centred notes, green buttons when done; PRIN-21 = numbers+dates, PRIN-22 = students; v8 (T13) six-step flow; was v7 (T9), v6 (T7):
   cards 1-3 = the setup steps the principal MUST finish (students, teachers, test dates);
   cards 4-6 = what to do next before test day (teachers registered, payment, school computers);
   bottom = one KEY EVENTS timeline. v5 kept in git history and Working files. Sample data. */
const TRACK = [
  { n: '1', t: 'School numbers and test dates', big: '7', of: 'sessions', pct: 100, note: '186 students, 60 test computers in 2 labs. Every class has a seat for every student.', href: '/principal/test-dates', go: 'Test dates', state: 'ok' },
  { n: '2', t: 'Enter your students', big: '186', of: 'of 186', pct: 95, note: '3 rows need fixing. 14 students have no test session yet.', href: '/principal/students', go: 'Students', state: 'now' },
  { n: '3', t: 'Enter your teachers', big: '4', of: 'entered', pct: 75, note: '3 have signed up with their code. A supervisor is chosen for 6 of 7 sessions.', href: '/principal/teachers', go: 'Teachers', state: 'now' },
  { n: '4', t: 'Review and submit', big: 'Not yet', of: '', pct: 0, note: 'Open once steps 1 to 3 are done: tick parent or guardian permission, then submit.', href: '/principal/submit', go: 'Submit', state: 'wait' },
  { n: '5', t: 'SVAI payment', big: '—', of: '', pct: 0, note: 'Link comes by email after you submit. Suggested by 5 January.', href: '/principal/invoice', go: 'Payment', state: 'wait' },
  { n: '6', t: 'Computers checked in', big: '0', of: 'of 60', pct: 0, note: 'Safe Exam Browser and a practice log in on every test computer. By 6 January.', href: '/principal/computers', go: 'Computers', state: 'wait' },
];
const EVENTS = [
  { t: 'Submitted to SVAI', d: 'after steps 1 to 3', c: 'soon' },
  { t: 'Payment link emailed', d: 'after you submit', c: '' },
  { t: 'SVAI payment', d: 'suggested by 5 Jan', c: '' },
  { t: 'Computers checked in, practice log in', d: 'by 6 Jan', c: '' },
  { t: 'Testing season opens', d: '10 Jan', c: '' },
  { t: 'Your test days', d: '14 and 15 Jan', c: 'gold' },
  { t: 'Results to you', d: 'when SVAI releases (24 h+)', c: '' },
];

export default function PrincipalDashboard() {
  return (
    <Panel id="prin-20" inner="area">
      <h2>School <em>dashboard</em></h2>
      <p className="welcome">Delhi Public School, Bengaluru East &middot; 37 days to your first test day. Here is how far your school has come.</p>
      <div className="box steps">
        <h4>How to set up your school</h4>
        <ol>
          <li><b>School numbers and test dates.</b> How many students in each class and test computers in each lab. We suggest the sessions; you change any you like.</li>
          <li><b>Students.</b> Upload the Excel template for each class, or type and paste here. Choose each student&rsquo;s session.</li>
          <li><b>Teachers.</b> Enter each teacher, their course and the sessions they supervise. We email each one a sign-up code.</li>
          <li><b>Review and submit.</b> When steps 1 to 3 are green, tick parent or guardian permission and submit to SVAI.</li>
          <li><b>SVAI payment.</b> Your payment link comes by email after you submit.</li>
          <li><b>Computers checked in.</b> Safe Exam Browser and a practice log in on every test computer before test day.</li>
        </ol>
      </div>
      <p className="dashnote">Each card&rsquo;s button below opens the page where you enter that information.</p>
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
      <p className="dashnote green">When all the buttons are green, you&rsquo;re fully prepared.</p>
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
