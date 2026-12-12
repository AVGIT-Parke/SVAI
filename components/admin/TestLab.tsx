'use client';
/* SVAI-15 Test lab. a: SVAI plays mock principal, teacher and student in "SVAI Test School" (never counted in real reports).
   b: system check that runs the real test page in Safe Exam Browser on an SVAI computer. Checks are simulated in the draft. */
import Link from 'next/link';
import { useState } from 'react';
const USERS = [
  { who: 'Mock principal', as: 'Mrs. Test Principal', href: '/principal', what: 'Walk the six steps: test dates, students, teachers, submit, payment, computers.' },
  { who: 'Mock teacher', as: 'Mr. Test Teacher', href: '/teacher', what: 'Open a test room, say the test code, watch the tiles, end the session.' },
  { who: 'Mock student', as: 'Test Student 01 to 40', href: '/student-login', what: 'Log in with the test code and take a short practice test (10 questions).' },
];
export function MockUsers() {
  return (
    <>
      <h2>Test <em>lab</em></h2>
      <p className="welcome">Try the whole system yourself before the schools do. Everything here happens in <b style={{ color: 'var(--ivory)' }}>SVAI Test School</b>, which never shows in real numbers, results or invoices.</p>
      <div className="lab3">
        {USERS.map(u => <div key={u.who} className="labcard"><h3>{u.who}</h3><p className="as">Logged in as {u.as}</p><p>{u.what}</p><Link className="btn gold mini" href={u.href}>Open as {u.who.split(' ')[1]}</Link></div>)}
      </div>
      <div className="box" style={{ marginTop: 14 }}>
        <h4>Full rehearsal</h4>
        <p style={{ margin: 0, fontSize: 14, color: 'var(--soft)' }}>Open the three in separate windows (or on three computers): the principal books a session, the teacher opens the room, students join with the code, the test runs, then results land in Results as a <i>test</i> session you can release and turn into sample certificates. Planned for the team rehearsal, 21 Dec to 2 Jan.</p>
      </div>
    </>
  );
}
const CHECKS = ['Safe Exam Browser is running and locked', 'Screen is at least 1366 x 768', 'Internet speed to the SVAI site', 'Computer clock matches SVAI time', 'Answers save on the computer with Wi-Fi off', 'Saved answers send when Wi-Fi comes back', 'Full screen cannot be left without the teacher seeing'];
const RES = ['OK, version 3.6', 'OK, 1366 x 768', '4.2 Mbit/s: enough for 40 computers', 'OK, 1 second apart', 'OK, 12 answers saved', 'OK, 12 answers sent in 3 seconds', 'OK, teacher alert shown'];
export function SystemCheck() {
  const [n, setN] = useState(-1);
  const run = () => { setN(0); let i = 0; const t = setInterval(() => { i++; setN(i); if (i >= CHECKS.length) clearInterval(t); }, 700); };
  return (
    <>
      <div className="ahead">
        <div><h2>System <em>check</em></h2><p className="welcome">Run on an SVAI computer set up like a school computer. It tests the browser lock, the screen, the clock and what happens when Wi-Fi drops.</p></div>
        <button className="btn gold small" onClick={run} disabled={n >= 0 && n < CHECKS.length}>{n < 0 ? 'Run system check' : n < CHECKS.length ? 'Checking…' : 'Run again'}</button>
      </div>
      <div className="box">
        <ol className="checks">{CHECKS.map((c, i) => <li key={c} className={n > i ? 'ok' : n === i ? 'run' : ''}><span>{c}</span><b>{n > i ? RES[i] : n === i ? 'checking…' : '—'}</b></li>)}</ol>
      </div>
      <p className="amsg" role="status">{n >= CHECKS.length ? 'All 7 checks passed. Saved to the log: 12 Dec, William Parke.' : 'Last check: 9 Dec, all green (Vikram, SVAI team).'}</p>
      <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#8d93b5' }}>The same check runs on every school computer when it checks in (PRIN-26), so SVAI can see each lab is ready.</p>
    </>
  );
}
