'use client';
/* TEACH-42 Test Room (7D, 12-17; was spec TEACH-41). The teacher's test-day page.
   Decided 12-10: NO PIN slips. The room makes ONE fresh 6-character test code when the teacher opens it; the
   teacher reads it out and writes it on the board, and every student types it to unlock the test. The teacher's
   identity check = each tile shows the name the student logged in with; check it matches the student at that seat.
   Test: 120 questions, 30 seconds each, 1 hour, clock stops by itself at 60:00 on every computer (even offline).
   7F (12-18): each tile shows the student's computer number (station 1..N), so tiles follow the room and a missing
   student or a dead computer is easy to find. DRAFT DEMO: students arrive by themselves; after START one test minute passes every real second. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Arrow from '@/components/Arrow';
import { StepStrip } from './TestSteps';
import { getStep, setStep, addLog, clearLog } from '@/lib/teachStep';

type St = 'away' | 'ready' | 'testing' | 'offline' | 'done' | 'absent';
type Stu = { n: string; st: St; q: number; hand: boolean; alert: string; extra: number; fin: string };
const NAMES = ['Aarav S.', 'Priya S.', 'Rohan M.', 'Ananya K.', 'Vihaan R.', 'Diya P.', 'Arjun N.', 'Isha G.', 'Kabir J.', 'Meera T.',
  'Aditya V.', 'Sanya B.', 'Reyansh D.', 'Kavya L.', 'Ishaan C.', 'Myra A.', 'Vivaan H.', 'Anika S.', 'Krish P.', 'Riya M.',
  'Dhruv K.', 'Saanvi R.', 'Atharv N.', 'Navya G.', 'Shaurya J.', 'Aadhya T.', 'Ayaan V.', 'Pari B.', 'Arnav D.', 'Siya L.',
  'Yash C.', 'Tara A.', 'Rudra H.', 'Avni S.', 'Laksh P.', 'Zara M.', 'Om K.', 'Nisha R.', 'Parth N.', 'Gauri G.'];
const LABEL: Record<St, string> = { away: 'Not here', ready: 'Ready', testing: 'Testing', offline: 'Offline, safe', done: 'Done', absent: 'Absent' };
const REASONS = ['Helped, all fine', 'Computer problem, fixed', 'Student asked a question', 'Pressed by mistake', 'Other (note in report)'];
const LATE = [6, 21]; // these two have not arrived when the room opens
const mmss = (s: number) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
const at = (min: number) => { const t = 9 * 60 + 30 + min; return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

export default function TestRoom() {
  const [code, setCode] = useState('······');
  const [kids, setKids] = useState<Stu[]>(() => NAMES.map(n => ({ n, st: 'away', q: 0, hand: false, alert: '', extra: 0, fin: '' })));
  const [phase, setPhase] = useState<'wait' | 'run' | 'end'>('wait');
  const [left, setLeft] = useState(3600);
  const [ask, setAsk] = useState<'' | 'start' | 'stop'>('');
  const [sel, setSel] = useState<number | null>(null), [reason, setReason] = useState(REASONS[0]), [note, setNote] = useState('');
  const [barWho, setBarWho] = useState<number | null>(null);
  const [bar, setBar] = useState(''), [net, setNet] = useState(true);
  const tick = useRef(0);

  useEffect(() => { if (getStep() >= 3) { setPhase('end'); setLeft(0); setKids(k => k.map(x => ({ ...x, st: 'done', fin: '10:30' }))); } else { setStep(1); clearLog(); } }, []);
  useEffect(() => { // fresh code each time the room opens (no 0/O or 1/I)
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; setCode(Array.from({ length: 6 }, () => A[Math.floor(Math.random() * A.length)]).join(''));
    const up = () => setNet(navigator.onLine); up(); addEventListener('online', up); addEventListener('offline', up);
    return () => { removeEventListener('online', up); removeEventListener('offline', up); };
  }, []);
  useEffect(() => { // students arrive and download the locked test
    if (phase !== 'wait') return;
    const t = setInterval(() => setKids(k => {
      const i = k.findIndex((s, j) => s.st === 'away' && !LATE.includes(j)); if (i < 0) { clearInterval(t); return k; }
      const c = k.slice(); c[i] = { ...c[i], st: 'ready', hand: i === 13 }; return c;
    }), 140);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => { // DEMO clock: one test minute per second
    if (phase !== 'run') return;
    const t = setInterval(() => {
      tick.current += 1; const m = tick.current; // test minutes gone
      setLeft(Math.max(0, 3600 - m * 60));
      setKids(k => k.map((s, i) => {
        let x = { ...s };
        if (x.st === 'testing' || x.st === 'offline') x.q = Math.min(120, Math.round(m * 2 * (0.9 + (i % 7) * 0.03)));
        if (m === 4 && i === 6 && x.st === 'away') x = { ...x, st: 'testing', q: 1 }; // late student joins, gets only the time left
        if (m === 12 && i === 1) { x.alert = 'Left the test screen (' + at(12) + ')'; setBar('Priya S. left the test screen (' + at(12) + '). Go to her computer, then clear it here.'); setBarWho(1); }
        if (m === 20 && i === 27) x.st = 'offline';
        if (m === 31 && i === 27) x.st = 'testing';
        if (m === 26 && i === 33) x.hand = true;
        if ((x.st === 'testing') && x.q >= 120) x = { ...x, st: 'done', fin: at(m) };
        if (m >= 60 + x.extra && (x.st === 'testing' || x.st === 'offline')) x = { ...x, st: 'done', fin: at(60 + x.extra), q: x.q };
        return x;
      }));
      if (m >= 60) { clearInterval(t); setPhase('end'); setStep(3); }
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const n = (st: St) => kids.filter(k => k.st === st).length;
  const arrived = kids.filter(k => k.st !== 'away' && k.st !== 'absent').length;
  const s = sel === null ? null : kids[sel];
  const clearIt = (i: number) => { // clear an alert or help hand: logged with the reason and the teacher's note
    const k = kids[i]; const now = at(tick.current);
    addLog({ kind: k.alert ? 'alert' : 'help', who: k.n, time: k.alert ? (k.alert.match(/\((.*)\)/)?.[1] || now) : now, what: k.alert ? 'Left the test screen' : 'Pressed HELP', reason, note: note.trim(), cleared: now });
    upd(i, { hand: false, alert: '' }); if (k.alert) { setBar(''); setBarWho(null); } setReason(REASONS[0]); setNote('');
  };
  const upd = (i: number, p: Partial<Stu>) => setKids(k => k.map((x, j) => j === i ? { ...x, ...p } : x));
  const start = () => { setAsk(''); setPhase('run'); setStep(2); setKids(k => k.map(x => x.st === 'ready' ? { ...x, st: 'testing', q: 1 } : x)); };
  const stop = () => { setAsk(''); setPhase('end'); setStep(3); setLeft(0); setKids(k => k.map(x => x.st === 'testing' || x.st === 'offline' ? { ...x, st: 'done', fin: at(tick.current) } : x)); };

  return (
    <div className="troom">
      {bar && (
        <div className="tbar" role="alert">
          <span><b>Alert:</b> {bar}</span>
          {barWho !== null && sel !== barWho && (<span className="tbarfix">
            <select value={reason} onChange={e => setReason(e.target.value)} aria-label="Why?">{REASONS.map(r => <option key={r}>{r}</option>)}</select>
            <input value={note} onChange={e => setNote(e.target.value)} placeholder="Your note (optional)" aria-label="Your note" />
            <button className="mini2" onClick={() => clearIt(barWho)}>Clear alert</button>
          </span>)}
        </div>
      )}
      <div className="thead">
        <div>
          <h2>Test <em>Room</em></h2>
          <p className="tmeta"><b>Computer Lab 1</b> &middot; Class 9 &middot; AI, CBSE 417 &middot; 9:30 to 10:30 &middot; 120 questions, 1 hour</p>
        </div>
        <div className="tcodebox"><small>Test code &middot; read it out and write it on the board</small><b>{code}</b></div>
        <div className="tclock"><small>{phase === 'run' ? 'Time left' : phase === 'end' ? 'Finished' : 'Clock'}</small><b className={left <= 300 && phase === 'run' ? 'low' : ''}>{mmss(left)}</b></div>
        <div className="tbtns">
          {phase === 'wait' && <button className="btn green" onClick={() => setAsk('start')} disabled={!n('ready')}>Step 2: Start clock</button>}
          {phase === 'run' && <button className="btn line red" onClick={() => setAsk('stop')}>Stop clock</button>}
          {phase === 'end' && <Link className="btn gold" href="/teacher/report" onClick={() => { if (getStep() < 4) setStep(4); }}>Step 3: Close room <Arrow /></Link>}
        </div>
      </div>
      <StepStrip at={phase === 'wait' ? 1 : phase === 'run' ? 2 : 3} note={phase === 'wait' ? 'When every name is checked and the code is on the board, press Step 2: Start clock.' : phase === 'run' ? 'The clock stops by itself at 60:00. Click a tile to help a student.' : 'Test over. Press Step 3: Close room. Then Step 4: check and sign off the Session Report.'} />
      {ask && (
        <div className="task">
          {ask === 'start' ? <span>Start the test for <b>{n('ready')} Ready students</b>? Everyone begins together. {arrived < 40 && <>Students who come late can still join, but get only the time left.</>}</span>
            : <span><b>End the test for everyone now?</b> Answers will be saved. (Normally not needed: the clock stops by itself at 60:00.)</span>}
          <button className={'btn mini ' + (ask === 'start' ? 'green' : 'gold')} onClick={ask === 'start' ? start : stop}>{ask === 'start' ? 'Yes, start' : 'Yes, end the test'}</button>
          <button className="plain" onClick={() => setAsk('')}>Cancel</button>
        </div>
      )}
      <p className="tcount">
        <span>Arrived <b>{arrived} of 40</b></span><span className="k s-ready">Ready {n('ready')}</span><span className="k s-testing">Testing {n('testing')}</span>
        <span className="k s-offline">Offline {n('offline')}</span><span className="k s-done">Done {n('done')}</span><span className="k s-away">Not here {n('away')}</span><span className="k s-absent">Absent {n('absent')}</span>
        {phase === 'wait' && <span className="tcheck">Check each name matches the student at that computer.</span>}
      </p>
      <div className="tgridw">
        <div className="ttiles">
          {kids.map((k, i) => (
            <button key={k.n} className={'ttile s-' + k.st + (k.alert ? ' s-alert' : '') + (sel === i ? ' sel' : '')} onClick={() => { setSel(sel === i ? null : i); setReason(REASONS[0]); setNote(''); }}>
              <em className="tpc" title={'Computer ' + (i + 1)}>{i + 1}</em><b>{k.n}</b>
              <small>{k.alert ? 'ALERT' : k.st === 'testing' || k.st === 'offline' ? 'Q ' + k.q + ' of 120' : k.st === 'done' ? (k.fin ? 'Done ' + k.fin : 'Done') : LABEL[k.st]}{k.extra ? ' · +' + k.extra + ' min' : ''}</small>
              {k.hand && <i className="hand" title="Pressed HELP">✋</i>}
            </button>
          ))}
        </div>
        <aside className={'tside' + (s ? ' on' : '')}>
          {s ? (<>
            <h4>{s.n} <span className="tpcname">Computer {sel! + 1}</span><button className="x" onClick={() => setSel(null)} aria-label="Close">&times;</button></h4>
            <p className="tst">{s.alert || LABEL[s.st]}{s.st === 'testing' ? ' · question ' + s.q : ''}</p>
            {(s.hand || s.alert) && (<>
              <label className="f"><span>Why? (goes in your Session Report)</span><select value={reason} onChange={e => setReason(e.target.value)}>{REASONS.map(r => <option key={r}>{r}</option>)}</select></label>
              <label className="f"><span>Your note (optional)</span><input value={note} onChange={e => setNote(e.target.value)} placeholder="What happened?" /></label>
              <button className="btn gold mini" onClick={() => clearIt(sel!)}>Clear {s.alert ? 'alert' : 'help hand'}</button>
            </>)}
            {(s.st === 'away' || s.st === 'ready') && <button className="btn line mini" onClick={() => upd(sel!, { st: 'absent', hand: false })}>Mark absent</button>}
            {s.st === 'absent' && <button className="btn line mini" onClick={() => upd(sel!, { st: 'away' })}>Undo absent</button>}
            {(s.st === 'testing' || s.st === 'offline') && <button className="btn line mini" onClick={() => upd(sel!, { extra: s.extra + 5 })}>Add 5 minutes</button>}
            <p className="tnote">Every clear, absent and added minute is logged for SVAI.</p>
          </>) : (<>
            <h4>Colours</h4>
            <ul className="tkey">
              <li className="s-away">Not here yet</li><li className="s-ready">Ready: test downloaded, locked</li><li className="s-testing">Testing</li>
              <li className="s-offline">Offline: still safe, sends later</li><li className="s-done">Done</li><li className="s-alert">Alert: left the test screen</li><li className="s-hand">✋ Pressed HELP</li><li className="s-num"><em className="tpc">12</em> Computer number (on its green screen and sticker)</li>
            </ul>
            <p className="tnote">Click a student for Clear, Mark absent or Add 5 minutes.</p>
          </>)}
        </aside>
      </div>
      <p className="tbase"><span className={'tnet ' + (net ? 'ok' : 'down')}>{net ? 'Your internet: OK' : 'Your internet is down. Students’ tests are still running safely.'}</span>
        Test-day help line: <b>+91 80 0000 0000</b>{phase !== 'end' && <span className="tdemo">Draft demo: students arrive by themselves; after Start, 1 test minute passes every second.</span>}</p>
    </div>
  );
}
