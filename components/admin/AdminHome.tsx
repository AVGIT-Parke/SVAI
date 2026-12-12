/* SVAI-10 Dashboard: one card per admin area with its key number, plus today's to-do list. Sample data. */
import Link from 'next/link';
const CARDS = [
  { href: '/svai/schools', code: '11', title: 'Schools', big: '2', small: 'new registrations to check', line: '1 invite opened, 1 waiting · 3 messages', warn: true },
  { href: '/svai/progress', code: '12', title: 'School progress', big: '1 of 5', small: 'schools through all six steps', line: 'Sri Chaitanya stuck on Step 2 for 6 days', warn: true },
  { href: '/svai/principal-view', code: '13', title: 'Principal view', big: '9', small: 'principal screens you can open', line: 'See exactly what a principal sees' },
  { href: '/svai/tests', code: '14', title: 'Tests', big: '6 of 10', small: 'test versions loaded', line: 'Lock all ten before 10 Jan' },
  { href: '/svai/test-lab', code: '15', title: 'Test lab', big: '3', small: 'mock users ready', line: 'Last system check: 9 Dec, all green' },
  { href: '/svai/live', code: '16', title: 'Live monitor', big: '0', small: 'rooms testing now', line: 'First test: Army Public School, 11 Jan' },
  { href: '/svai/results', code: '17', title: 'Results', big: '0', small: 'sessions waiting to release', line: 'Certificates and retests live here' },
  { href: '/svai/schools/payments', code: '11c', title: 'Money', big: '1 of 4', small: 'invoices paid', line: 'Army Public School: pay by 5 Jan', warn: true },
];
const TODO = [
  ['/svai/schools/registrations', 'Check 2 new school registrations (CBSE number, email, phone)'],
  ['/svai/schools/messages', 'Answer 3 messages (2 principals, 1 contact form)'],
  ['/svai/schools/payments', 'Set the price per student for Sri Chaitanya School, then send its invoice'],
  ['/svai/progress', 'Phone Sri Chaitanya: no students entered for 6 days'],
  ['/svai/tests', 'Load 4 more test versions (CBSE 843)'],
];
export default function AdminHome() {
  return (
    <>
      <h2>SVAI <em>dashboard</em></h2>
      <p className="welcome">Everything that needs you today, then one card for each part of the admin area.</p>
      <div className="ahome">
        <div className="acards">
          {CARDS.map(c => (
            <Link key={c.title} href={c.href} className={'acard' + (c.warn ? ' warn' : '')}>
              <span className="n">SVAI-{c.code}</span>
              <h3>{c.title}</h3>
              <p className="big"><b>{c.big}</b> {c.small}</p>
              <p className="ln">{c.line}</p>
            </Link>))}
        </div>
        <div className="box todo2">
          <h4>To do today</h4>
          <ol>{TODO.map(([h, t]) => <li key={t}><Link href={h}>{t}</Link></li>)}</ol>
          <h4 style={{ marginTop: 12 }}>Key dates</h4>
          <ul className="kdates"><li><span>Invoices paid by</span><b>5 Jan</b></li><li><span>Test versions locked</span><b>9 Jan</b></li><li className="gold"><span>Season opens</span><b>10 Jan</b></li><li><span>Season ends</span><b>10 Feb</b></li></ul>
        </div>
      </div>
    </>
  );
}
