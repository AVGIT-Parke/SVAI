'use client';
/* SVAI-14b (Version C) Test lab: SVAI tries the whole system as a mock principal, teacher or student in "SVAI Test School"
   (never counted in real numbers, results or invoices). Each card opens a side panel with the mock login, what to try, and
   a button that opens that area in a new window. Also: system check and reset of the test school. Sample data. */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type U = { k: string; who: string; as: string; user: string; href: string; what: string; tries: string[] };
const USERS: U[] = [
  { k: 'p', who: 'Mock principal', as: 'Mrs. Test Principal', user: 'principal@test.siliconvalleyai.tech', href: '/principal', what: 'Walk the six steps: test dates, students, teachers, submit, payment, computers.',
    tries: ['Book two test sessions on Test dates.', 'Paste in 40 test students, including one with a mistake, and see the red check.', 'Add Mr. Test Teacher and see his sign-up email arrive.', 'Submit to SVAI, then approve it from your own Action dashboard.', 'Open the invoice and pay with the test card.', 'Check in two computers and see them turn green.'] },
  { k: 't', who: 'Mock teacher', as: 'Mr. Test Teacher', user: 'teacher@test.siliconvalleyai.tech', href: '/teacher', what: 'Open a test room, say the test code, watch the tiles, end the session.',
    tries: ['Open the test room for a booked session and read out the 6-letter code.', 'Watch the student tiles fill as mock students join.', 'Turn Wi-Fi off on one student computer and see its tile change.', 'End the session and send the teacher report.'] },
  { k: 's', who: 'Mock student', as: 'Test Student 01 to 40', user: 'Badge TST-1001 to TST-1040', href: '/student-login', what: 'Log in with the test code and take a short practice test (10 questions).',
    tries: ['Log in with a badge number and the teacher’s test code.', 'Answer a few questions, then turn Wi-Fi off and keep going.', 'Turn Wi-Fi back on and check the answers arrive.', 'Finish and see the end screen.'] },
];
const CHECKS = ['Safe Exam Browser is running and locked', 'Screen is at least 1366 x 768', 'Internet speed to the SVAI site', 'Computer clock matches SVAI time', 'Answers save on the computer with Wi-Fi off', 'Saved answers send when Wi-Fi comes back', 'Full screen cannot be left without the teacher seeing'];
const RES = ['OK, version 3.6', 'OK, 1366 x 768', '4.2 Mbit/s: enough for 40 computers', 'OK, 1 second apart', 'OK, 12 answers saved', 'OK, 12 answers sent in 3 seconds', 'OK, teacher alert shown'];

export default function TestLabC() {
  const [open, setOpen] = useState<string | null>(null);
  const [n, setN] = useState(-1);
  const [msg, setMsg] = useState('');
  const [ask, setAsk] = useState(false);
  const u = USERS.find(x => x.k === open);
  const run = () => { setN(0); let i = 0; const t = setInterval(() => { i++; setN(i); if (i >= CHECKS.length) { clearInterval(t); setMsg('System check passed: all 7 green. Saved to the activity log.'); } }, 600); };
  const go = (x: U) => { window.open(x.href, '_blank'); setMsg(`${x.who} opened in a new window, logged in as ${x.as}.`); };
  return (
    <>
      <div className="ahead">
        <div><h2>Test <em>lab</em></h2><p className="welcome">Try the whole system yourself before the schools do. Everything here happens in <b style={{ color: 'var(--ivory)' }}>SVAI Test School</b>, which never shows in real numbers, results or invoices. Click a card to see what to try.</p></div>
      </div>
      <div className="lab3">
        {USERS.map(x => <div key={x.k} className={'labcard click' + (open === x.k ? ' on' : '')} onClick={() => setOpen(x.k)}><h3>{x.who}</h3><p className="as">Logged in as {x.as}</p><p>{x.what}</p><button className="btn gold mini" onClick={e => { e.stopPropagation(); setOpen(x.k); }}>Open as {x.who.split(' ')[1]}</button></div>)}
      </div>
      <div className="box" style={{ marginTop: 14, display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ flex: 1 }}><h4>Full rehearsal</h4>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--soft)' }}>Open the three in separate windows (or on three computers): the principal books a session, the teacher opens the room, students join with the code, the test runs, then results land in Completion as a <i>test</i> session you can release. Planned for the team rehearsal, 21 Dec to 2 Jan.</p></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
          <button className="btn line mini" onClick={() => setOpen('check')}>System check</button>
          <button className="btn line mini" onClick={() => { setAsk(false); setOpen('reset'); }}>Reset SVAI Test School</button>
        </div>
      </div>
      <p className="amsg" role="status">{msg || 'Last system check: 9 Dec, all green.'}</p>
      <SidePanel open={!!open} wide={open === 'check'}>
        {u && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{u.who}</h3>
          <p>SVAI Test School &middot; logged in as <b>{u.as}</b><br /><span style={{ color: 'var(--soft)' }}>{u.user}</span></p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '10px 0 4px' }}>Things to try</h4>
          <ol style={{ margin: '0 0 0 18px', padding: 0 }}>{u.tries.map(t => <li key={t} style={{ marginBottom: 4 }}>{t}</li>)}</ol>
          <p style={{ fontSize: 12.5, color: '#8d93b5', marginTop: 8 }}>It opens in a new window, so this page stays open. In the review file, the other areas are not included, so you will see a short note instead.</p>
          <div className="acts"><button className="btn gold mini" onClick={() => go(u)}>Open in a new window</button><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
        </>}
        {open === 'check' && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>System check</h3>
          <p>Run it on an SVAI computer set up like a school computer. It tests the browser lock, the screen, the clock and what happens when Wi-Fi drops.</p>
          <ol className="checks">{CHECKS.map((c, i) => <li key={c} className={n > i ? 'ok' : n === i ? 'run' : ''}><span>{c}</span><b>{n > i ? RES[i] : n === i ? 'checking…' : '—'}</b></li>)}</ol>
          <p style={{ fontSize: 12.5, color: '#8d93b5' }}>The same check runs on every school computer when it checks in (PRIN-26).</p>
          <div className="acts"><button className="btn gold mini" onClick={run} disabled={n >= 0 && n < CHECKS.length}>{n < 0 ? 'Run system check' : n < CHECKS.length ? 'Checking…' : 'Run again'}</button><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
        </>}
        {open === 'reset' && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>Reset SVAI Test School</h3>
          <p>Clears everything the mock principal, teacher and students did (test dates, students, answers, test results), so the next rehearsal starts fresh. Real schools are never touched.</p>
          {ask ? <><p style={{ color: '#ffb98a' }}>Reset the test school now?</p>
            <div className="acts"><button className="btn gold mini" onClick={() => { setMsg('SVAI Test School reset. Ready for the next rehearsal.'); setOpen(null); }}>Yes, reset it</button><button className="btn line mini" onClick={() => setAsk(false)}>Keep it</button></div></>
            : <div className="acts"><button className="btn gold mini" onClick={() => setAsk(true)}>Reset</button><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>}
        </>}
      </SidePanel>
    </>
  );
}
