'use client';
/* STUD-31 Student Test v1 (12-17). One question at a time, big clock, nothing else to click away to.
   Working format (SVAI-6, not final): 120 questions, about 30 seconds each, 60 minutes, NO skipping, and an answer is
   LOCKED once the student moves on (so no Back, no Flag, no question map; spec v1 had those before this decision).
   Answers are saved on the computer the moment they are chosen and sent to SVAI in the background (offline-safe).
   Clock turns saffron at 10 minutes left and red at 2 minutes. Leaving full screen blanks the test and tells the teacher.
   The teacher can stop the clock for everyone (TEACH-42). Sales demo: sample questions, demo buttons at the bottom. */
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { STUD, question, loadRun, saveRun, Run } from '@/lib/studSample';
import { StudTop, StudBase, useOnline, useStudBody, Draft, screenParam } from './StudFrame';
import Arrow from '../Arrow';

const L = ['A', 'B', 'C', 'D'];
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const hhmm = (d: Date) => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', second: '2-digit' });

export default function StudentTest() {
  useStudBody();
  const router = useRouter();
  const online = useOnline();
  const [run, setRun] = useState<Run | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [left, setLeft] = useState(STUD.minutes * 60);
  const [note, setNote] = useState(''), [away, setAway] = useState(false), [saved, setSaved] = useState('');
  const [anim, setAnim] = useState(0);
  const end = useRef(false);

  // start or continue the test (a restart continues at the same question with the same time left)
  useEffect(() => {
    let r = loadRun();
    if (!r || r.stopped) { r = { answers: Array(STUD.total).fill(null), endsAt: Date.now() + STUD.minutes * 60000 }; saveRun(r); }
    const k = screenParam();
    if (k === 'b') { r = { ...r, endsAt: Date.now() + 600400 }; saveRun(r); }
    if (k === 'c') setAway(true);
    setRun(r);
  }, []);
  const n = run ? Math.min(run.answers.findIndex(a => a === null) + 1 || STUD.total + 1, STUD.total + 1) : 1;

  const finish = (why: Run['stopped']) => {
    if (end.current || !run) return; end.current = true;
    const r = { ...run, stopped: why }; saveRun(r); router.push('/student-finished');
  };

  // the clock runs on the computer, not the internet
  useEffect(() => {
    if (!run) return;
    const tick = () => {
      const s = Math.max(0, Math.round((run.endsAt - Date.now()) / 1000)); setLeft(s);
      if (s === 600) flash('10 minutes left.');
      if (s === 120) flash('2 minutes left.');
      if (s <= 0) finish('time');
    };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  // leaving full screen (or the window) blanks the test and alerts the teacher
  useEffect(() => {
    const out = () => { if (document.hidden) setAway(true); };
    const blur = () => setAway(true);
    document.addEventListener('visibilitychange', out); window.addEventListener('blur', blur);
    const block = (e: Event) => e.preventDefault();
    document.addEventListener('contextmenu', block); document.addEventListener('copy', block);
    return () => { document.removeEventListener('visibilitychange', out); window.removeEventListener('blur', blur); document.removeEventListener('contextmenu', block); document.removeEventListener('copy', block); };
  }, []);

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function flash(m: string) { setNote(m); clearTimeout(timer.current); timer.current = setTimeout(() => setNote(''), 5000); }

  const choose = (i: number) => { setPick(i); setSaved(hhmm(new Date())); };
  const next = () => {
    if (pick === null || !run) return;
    const answers = run.answers.slice(); answers[n - 1] = pick;
    const r = { ...run, answers }; saveRun(r); setRun(r); setPick(null); setAnim(a => a + 1);
    if (n >= STUD.total) { end.current = false; saveRun({ ...r, stopped: 'finish' }); router.push('/student-finished'); }
  };
  // demo shortcuts
  const jump = (secs: number) => { if (!run) return; const r = { ...run, endsAt: Date.now() + secs * 1000 + 400 }; saveRun(r); setRun(r); };
  const nearEnd = () => { if (!run) return; const answers = run.answers.map((a, i) => (i < STUD.total - 3 ? (a ?? i % 4) : a)); const r = { ...run, answers }; saveRun(r); setRun(r); setPick(null); };

  const q = question(Math.min(n, STUD.total));
  const answered = run ? run.answers.filter(a => a !== null).length : 0;
  const clk = left <= 120 ? 'red' : left <= 600 ? 'saf' : '';

  return (
    <>
      <StudTop middle={<>{STUD.first} &middot; Computer {STUD.computer}</>}
        right={<div className={'sclock ' + clk} aria-live="off"><small>Time left</small>{fmt(left)}</div>} />

      <Draft tag={away ? 'STUD-31c' : left <= 600 ? 'STUD-31b' : 'STUD-31a'} />
      <div className="stud-main">
        <div className="tcard" key={anim}>
          <div className="tqhead"><span>Question {Math.min(n, STUD.total)} of {STUD.total}</span><span className="tpace">About 30 seconds each</span></div>
          <p className="tq">{q.q}</p>
          <div className="tans" role="radiogroup">
            {q.a.map((t, i) => (
              <button key={i} role="radio" aria-checked={pick === i} className={'tan' + (pick === i ? ' on' : '')} onClick={() => choose(i)}>
                <b>{L[i]}</b><span>{t}</span>{pick === i && <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
              </button>
            ))}
          </div>
          <div className="tfoot">
            <span>{pick === null ? 'Choose one answer to go on. No skipping.' : 'When you go on, this answer is locked.'}</span>
            <button className="btn green small" disabled={pick === null} onClick={next}>{n >= STUD.total ? 'Finish test' : 'Next question'} <Arrow /></button>
          </div>
        </div>
        <div className="tprog" aria-label={`${answered} of ${STUD.total} answered`}><b style={{ width: (answered / STUD.total) * 100 + '%' }} /><span>{answered} of {STUD.total} answered</span></div>
      </div>

      {note && <div className="tnote">{note}</div>}
      {away && (
        <div className="taway"><div><h2>Please return to the test</h2><p>The test is hidden while you are away. Your teacher has been told.<br />Your answers and your time are safe.</p>
          <button className="btn gold" onClick={() => setAway(false)}>Return to the test <Arrow /></button></div></div>
      )}

      <StudBase online={online} offText="No internet. Keep going, your answers are safe." left={saved && <span className="tsaved">Last saved {saved}</span>} />
      <div className="demo">Sales demo: <button onClick={() => jump(600)}>10 minutes left</button><button onClick={() => jump(120)}>2 minutes left</button><button onClick={nearEnd}>Skip to question 118</button><button onClick={() => finish('teacher')}>Teacher stops the clock</button></div>
    </>
  );
}
