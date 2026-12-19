'use client';
/* STUD-31 Student Test v2 (12-18). One question at a time, nothing else to click away to.
   Format (William 12-18): 120 questions, EACH question gets 30 seconds. When the 30 seconds run out the test moves on
   by itself (a question with no answer is left blank). The student may press Next sooner. NO going back: an answer is
   locked once the test moves on. 120 x 30 s = 60 minutes, shown as "Test time left".
   Answers are saved on the computer the moment they are chosen and sent to SVAI in the background (offline-safe).
   Question timer turns saffron at 10 seconds and red at 5. Leaving full screen hides the test and tells the teacher.
   The teacher can stop the clock for everyone (TEACH-42). Sales demo: sample questions, demo buttons at the bottom. */
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { STUD, PER_Q, question, loadRun, saveRun, Run } from '@/lib/studSample';
import { StudTop, StudBase, useOnline, useStudBody, Draft, screenParam, MyNo } from './StudFrame';
import Arrow from '../Arrow';

const L = ['A', 'B', 'C', 'D'];
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const hhmm = (d: Date) => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', second: '2-digit' });
const nextIdx = (r: Run) => { const i = r.answers.findIndex(a => a === null); return i < 0 ? STUD.total : i; };

export default function StudentTest() {
  useStudBody();
  const router = useRouter();
  const online = useOnline();
  const [run, setRun] = useState<Run | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [note, setNote] = useState(''), [away, setAway] = useState(false), [saved, setSaved] = useState('');
  const [hold, setHold] = useState(false);          // review file only (?s=b): hold the question clock at 9 seconds
  const runRef = useRef<Run | null>(null), pickRef = useRef<number | null>(null), end = useRef(false);
  runRef.current = run; pickRef.current = pick;

  // start or continue (a restart continues at the same question with the same time left)
  useEffect(() => {
    let r = loadRun();
    if (!r || r.stopped) r = { answers: Array(STUD.total).fill(null), endsAt: Date.now() + STUD.minutes * 60000 };
    if (!r.qEndsAt) r = { ...r, qEndsAt: Date.now() + PER_Q * 1000 };
    const k = screenParam();
    if (k === 'b') { r = { ...r, qEndsAt: Date.now() + 9000 }; setHold(true); }
    if (k === 'c') setAway(true);
    saveRun(r); setRun(r);
  }, []);

  const finish = (why: Run['stopped'], r = runRef.current) => {
    if (end.current || !r) return; end.current = true;
    saveRun({ ...r, stopped: why }); router.push('/student-finished');
  };
  // lock the answer (or a blank if time ran out) and move to the next question
  const advance = (val: number) => {
    const r = runRef.current; if (!r || end.current) return;
    const i = nextIdx(r); const answers = r.answers.slice(); answers[i] = val;
    const nr: Run = { ...r, answers, qEndsAt: Date.now() + PER_Q * 1000 };
    saveRun(nr); setRun(nr); setPick(null); setHold(false);
    if (i + 1 >= STUD.total) finish('finish', nr);
  };

  // the clocks run on the computer, not the internet
  useEffect(() => {
    const t = setInterval(() => {
      const r = runRef.current; if (!r) return;
      const t0 = Date.now(); setNow(t0);
      if (r.endsAt - t0 <= 0) return finish('time');
      if (!hold && r.qEndsAt && r.qEndsAt - t0 <= 0) {
        if (pickRef.current === null) flash('Time is up for that question. It was left blank.');
        advance(pickRef.current ?? -1);
      }
    }, 200);
    return () => clearInterval(t);
  }, [hold]); // eslint-disable-line react-hooks/exhaustive-deps

  // leaving full screen (or the window) hides the test and alerts the teacher
  useEffect(() => {
    const out = () => { if (document.hidden) setAway(true); };
    const blur = () => setAway(true);
    document.addEventListener('visibilitychange', out); window.addEventListener('blur', blur);
    const block = (e: Event) => e.preventDefault();
    document.addEventListener('contextmenu', block); document.addEventListener('copy', block);
    return () => { document.removeEventListener('visibilitychange', out); window.removeEventListener('blur', blur); document.removeEventListener('contextmenu', block); document.removeEventListener('copy', block); };
  }, []);

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function flash(m: string) { setNote(m); clearTimeout(timer.current); timer.current = setTimeout(() => setNote(''), 3500); }

  const choose = (i: number) => { setPick(i); setSaved(hhmm(new Date())); };
  // demo shortcuts
  const runOut = () => { const r = runRef.current; if (!r) return; setHold(false); const nr = { ...r, qEndsAt: Date.now() + 5000 }; saveRun(nr); setRun(nr); };
  const nearEnd = () => { const r = runRef.current; if (!r) return; const answers = r.answers.map((a, i) => (i < STUD.total - 3 ? (a ?? i % 4) : a)); const nr = { ...r, answers, qEndsAt: Date.now() + PER_Q * 1000 }; saveRun(nr); setRun(nr); setPick(null); };

  const i = run ? nextIdx(run) : 0, n = Math.min(i + 1, STUD.total);
  const q = question(n);
  const qLeft = run?.qEndsAt ? Math.max(0, Math.ceil((run.qEndsAt - now) / 1000)) : PER_Q;
  const tLeft = run ? Math.max(0, Math.round((run.endsAt - now) / 1000)) : STUD.minutes * 60;
  const done = run ? run.answers.filter(a => a !== null).length : 0;
  const clk = qLeft <= 5 ? 'red' : qLeft <= 10 ? 'saf' : '';

  return (
    <>
      <StudTop middle={<>{STUD.first} &middot; Computer <MyNo /></>}
        right={<div className="sclockbox"><div className={'sclock ' + clk} aria-live="off"><small>This question</small>0:{String(qLeft).padStart(2, '0')}</div><span className="stotal">Test time left {fmt(tLeft)}</span></div>} />

      <Draft tag={away ? 'STUD-31c' : qLeft <= 10 ? 'STUD-31b' : 'STUD-31a'} />
      <div className="stud-main">
        <div className="tcard" key={i}>
          <div className={'qbar ' + clk}><b style={{ width: (qLeft / PER_Q) * 100 + '%' }} /></div>
          <div className="tqhead"><span>Question {n} of {STUD.total}</span><span className="tpace">30 seconds for each question</span></div>
          <p className="tq">{q.q}</p>
          <div className="tans" role="radiogroup">
            {q.a.map((t, k) => (
              <button key={k} role="radio" aria-checked={pick === k} className={'tan' + (pick === k ? ' on' : '')} onClick={() => choose(k)}>
                <b>{L[k]}</b><span>{t}</span>{pick === k && <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
              </button>
            ))}
          </div>
          <div className="tfoot">
            <span>{pick === null ? 'Choose an answer. After 30 seconds the test moves on by itself.' : 'Your answer is locked when the test moves on. No going back.'}</span>
            <button className="btn green small" disabled={pick === null} onClick={() => pick !== null && advance(pick)}>{n >= STUD.total ? 'Finish test' : 'Next question'} <Arrow /></button>
          </div>
        </div>
        <div className="tprog" aria-label={`${done} of ${STUD.total} done`}><b style={{ width: (done / STUD.total) * 100 + '%' }} /><span>{done} of {STUD.total} done</span></div>
      </div>

      {note && <div className="tnote">{note}</div>}
      {away && (
        <div className="taway"><div><h2>Please return to the test</h2><p>The test is hidden while you are away. Your teacher has been told.<br />The clock keeps running. Your answers are safe.</p>
          <button className="btn gold" onClick={() => setAway(false)}>Return to the test <Arrow /></button></div></div>
      )}

      <StudBase online={online} offText="No internet. Keep going, your answers are safe." left={saved && <span className="tsaved">Last saved {saved}</span>} />
      <div className="demo">Sales demo: <button onClick={runOut}>Let this question run out (5 s)</button><button onClick={nearEnd}>Skip to question 118</button><button onClick={() => finish('teacher')}>Teacher stops the clock</button></div>
    </>
  );
}
