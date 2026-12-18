'use client';
/* TEACH-43 Session Report (7D, 12-17; was spec TEACH-42). Closes the session: who finished, absent, alerts, answers
   still sending; teacher notes; SIGN OFF sends it to the principal and SVAI. No scores shown. Sample data. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Arrow from '@/components/Arrow';
import { StepStrip } from './TestSteps';
import { getStep, setStep, getLog, type LogItem } from '@/lib/teachStep';

type Row = { n: string; fin: string; note: string; wait?: boolean };
const ROWS: Row[] = [
  { n: 'Priya S.', fin: '10:30', note: 'Alert 9:42, left the test screen. Cleared: Helped, all fine' },
  { n: 'Arjun N.', fin: '10:30', note: 'Came late (9:34), had 56 minutes' },
  { n: 'Pari B.', fin: '10:30', note: 'Offline 9:50 to 10:01, answers kept safe' },
  { n: 'Kavya L.', fin: '10:30', note: 'Pressed HELP before the start. Cleared: Student asked a question' },
  { n: 'Avni S.', fin: '10:35', note: 'Pressed HELP 9:56. Cleared: Computer problem, fixed. +5 minutes', wait: true },
  { n: 'Saanvi R.', fin: '', note: 'Absent' },
  ...['Aarav S.', 'Rohan M.', 'Ananya K.', 'Vihaan R.', 'Diya P.', 'Isha G.', 'Kabir J.', 'Meera T.', 'Aditya V.', 'Sanya B.', 'Reyansh D.', 'Ishaan C.', 'Myra A.', 'Siya L.',
    'Vivaan H.', 'Anika S.', 'Krish P.', 'Riya M.', 'Dhruv K.', 'Atharv N.', 'Navya G.', 'Shaurya J.', 'Aadhya T.', 'Ayaan V.', 'Arnav D.', 'Yash C.', 'Tara A.',
    'Rudra H.', 'Laksh P.', 'Zara M.', 'Om K.', 'Nisha R.', 'Parth N.', 'Gauri G.'].map((n, i) => ({ n, fin: '10:' + String(12 + (i * 7) % 18), note: '' })),
];

/* Click a summary box to see what happened (William 12-18): the test-room log behind each number */
const EVENTS = {
  alert: { title: 'Alerts (1)', rows: [['Priya S.', '9:42', 'Left the test screen. The alert showed on your Test Room.', 'Cleared 9:43: Helped, all fine']] },
  help: { title: 'Help hands (2)', rows: [['Kavya L.', '9:24 (before the start)', 'Pressed HELP', 'Cleared 9:25: Student asked a question'], ['Avni S.', '9:56', 'Pressed HELP: computer problem', 'Cleared 9:58: Computer problem, fixed. Added 5 minutes']] },
  absent: { title: 'Absent (1)', rows: [['Saanvi R.', '9:30', 'Did not arrive', 'Marked absent 9:35. Gets a retest date']] },
  sending: { title: 'Answers still sending', rows: [['Avni S.', '10:35', 'Finished, answers still sending', 'Leave the computer on: it keeps sending for up to 24 hours']] },
};

export default function SessionReport() {
  const [waiting, setWaiting] = useState(1), [notes, setNotes] = useState(''), [signed, setSigned] = useState(''), [more, setMore] = useState('');
  useEffect(() => { const t = setTimeout(() => setWaiting(0), 6000); return () => clearTimeout(t); }, []);
  useEffect(() => { const s = getStep(); if (s >= 5) setSigned('14 Jan, 10:41'); else if (s < 4) setStep(4); }, []);
  const [pop, setPop] = useState<'' | keyof typeof EVENTS>('');
  const [log, setLog] = useState<LogItem[]>([]);
  useEffect(() => setLog(getLog()), []);
  // the teacher's own clears and notes from the Test Room replace the sample rows (draft)
  const fromLog = (k: 'alert' | 'help') => log.filter(x => x.kind === k).map(x => [x.who, x.time, x.what, 'Cleared ' + x.cleared + ': ' + x.reason + (x.note ? '. Your note: "' + x.note + '"' : '')]);
  const ev = (k: keyof typeof EVENTS) => ((k === 'alert' || k === 'help') && fromLog(k).length ? fromLog(k) : EVENTS[k].rows);
  const noteOf = (n: string) => { const x = log.filter(l => l.who === n); return x.length ? x.map(l => (l.what === 'Left the test screen' ? 'Alert ' : 'Pressed HELP ') + l.time + '. Cleared: ' + l.reason + (l.note ? '. Your note: "' + l.note + '"' : '')).join(' · ') : ''; };
  const finished = ROWS.filter(r => r.fin).length, absent = ROWS.length - finished;

  return (
    <div className="trep">
      <h2>Session <em>Report</em></h2>
      <p className="tmeta"><b>Thursday 14 January 2027</b> &middot; 9:30 to 10:30 &middot; Computer Lab 1 &middot; Class 9 &middot; AI, CBSE 417 &middot; Teacher: Mr. Ravi Kumar</p>
      <StepStrip at={4} compact />
      <div className="tsum">
        <div><b>{finished}</b><small>Finished</small></div>
        <button className="tsumb" onClick={() => setPop('absent')}><b>{absent}</b><small>Absent &middot; see who</small></button>
        <button className={'tsumb ' + (waiting ? 'warn' : 'ok')} onClick={() => setPop('sending')}><b>{waiting ? waiting : '✓'}</b><small>{waiting ? 'Answers still sending' : 'All answers sent'} &middot; see</small></button>
        <button className="tsumb" onClick={() => setPop('alert')}><b>{ev('alert').length}</b><small>Alert &middot; see what happened</small></button>
        <button className="tsumb" onClick={() => setPop('help')}><b>{ev('help').length}</b><small>Help hands &middot; see what happened</small></button>
      </div>
      {pop && (
        <div className="tpop" role="dialog" aria-label={EVENTS[pop].title}>
          <div className="tpophead"><b>{EVENTS[pop].title.replace(/\(\d+\)/, '(' + ev(pop).length + ')')}</b><button className="mini2" onClick={() => setPop('')}>Close</button></div>
          <table className="tbl"><thead><tr><th>Student</th><th>Time</th><th>What happened</th><th>How it was cleared</th></tr></thead>
            <tbody>{ev(pop).filter(r => pop !== 'sending' || waiting).map(r => <tr key={r[0] + r[1]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody></table>
          {pop === 'sending' && !waiting && <p className="tnote">All 39 computers have sent their answers.</p>}
          <p className="tnote">Everything here is part of the session log that goes to your principal and SVAI when you sign off.</p>
        </div>
      )}
      {waiting > 0 && <p className="twait">1 computer has not sent its answers yet (Avni S.). Leave it switched on: it keeps sending for up to 24 hours. You can still sign off.</p>}
      <div className="cols2 trepcols">
        <div className="box">
          <h4>Students ({ROWS.length})</h4>
          <div className="scroll trepl">
            <table className="tbl">
              <thead><tr><th>Student</th><th>Finished</th><th>Answers</th><th>What happened</th></tr></thead>
              <tbody>{ROWS.map(r => (
                <tr key={r.n}><td>{r.n}</td><td>{r.fin || '—'}</td><td>{!r.fin ? '—' : r.wait && waiting ? <span className="st wait">Sending</span> : <span className="st ok">Sent ✓</span>}</td><td className="tn">{noteOf(r.n) || r.note}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
        <div className="box tsign">
          <h4>Anything SVAI should know?</h4>
          {!signed ? (<>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Power cut, noise, a computer that was slow... (optional)" />
            <p className="tnote">Check your notes first: click Alert or Help hands above. Signing off sends this report to your principal and SVAI. After that it can’t be changed; you can only add a dated note.</p>
            <div className="trow"><button className="btn gold" onClick={() => { setSigned('14 Jan, 10:41'); setStep(5); }}>Sign off <Arrow /></button><button className="btn line mini" onClick={() => print()}>Print</button></div>
          </>) : (<>
            <p className="tdone2">Report sent. Thank you. <small>Signed off {signed}</small></p>
            {notes && <p className="tnote">Your note: “{notes}”</p>}
            <input value={more} onChange={e => setMore(e.target.value)} placeholder="Add a dated note (optional)" />
            <div className="trow"><Link className="btn gold" href="/teacher">Back to my dashboard <Arrow /></Link><button className="btn line mini" onClick={() => print()}>Print</button></div>
          </>)}
        </div>
      </div>
    </div>
  );
}
