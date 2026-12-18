'use client';
/* STUD-32 Test Finished v1 (12-17). Tells the student the test is done and whether the answers have reached SVAI.
   Yellow "Sending..." (a plain turning ring, NO chakra: flag rule) then green tick "Your answers are safe with SVAI".
   No score and no right/wrong. CLOSE appears only when green and returns the computer to its green number screen (STUD-33)
   for the next student. Greyed COMING LATER box (William 12-13): phone practice in 2027. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { STUD, loadRun, clearRun } from '@/lib/studSample';
import { StudTop, StudBase, useOnline, useStudBody, Draft, screenParam } from './StudFrame';
import Arrow from '../Arrow';

const WHY = { finish: '', time: 'Time is up. Your answers are saved.', teacher: 'Your teacher has stopped the test. Your answers are saved.' } as const;

export default function TestFinished() {
  useStudBody();
  const real = useOnline();
  const [sent, setSent] = useState(false);
  const [mode, setMode] = useState('');  // review file: ?s=a hold on sending, ?s=b sent, ?s=c no internet
  const online = real && mode !== 'c';
  const [answered, setAnswered] = useState(STUD.total), [why, setWhy] = useState<keyof typeof WHY>('finish');
  useEffect(() => {
    const k = screenParam(); setMode(k); if (k === 'b') setSent(true);
    const r = loadRun(); if (r) { setAnswered(r.answers.filter(a => a !== null && a >= 0).length); setWhy(r.stopped || 'finish'); }
  }, []);
  useEffect(() => { if (!online || mode === 'a' || mode === 'b') return; const t = setTimeout(() => setSent(true), 3200); return () => clearTimeout(t); }, [online, mode]);

  return (
    <>
      <StudTop />
      <Draft tag={sent ? 'STUD-32b' : online ? 'STUD-32a' : 'STUD-32c'} />
      <div className="stud-main">
        <div className="fcard fincard">
          {WHY[why] && <p className="finwhy">{WHY[why]}</p>}
          <h2>Test finished. Well done, {STUD.first}!</h2>
          <div className={'finstat ' + (sent ? 'ok' : 'wait')}>
            {sent ? <i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i> : <i className="ring" />}
            <div>{sent ? <><b>Your answers are safe with SVAI.</b><span>You may leave quietly.</span></>
                       : online ? <><b>Sending your answers to SVAI...</b><span>Please wait. Do not turn off this computer.</span></>
                       : <><b>No internet yet.</b><span>Your answers are saved on this computer and will send by themselves. Please tell your teacher.</span></>}</div>
          </div>
          <p className="finline">Answered {answered} of {STUD.total}</p>
          <p className="finline">Your results go to your principal after SVAI checks them.</p>
          {sent && <Link className="btn gold finclose" href="/student-computer" onClick={() => clearRun()}>Close <Arrow /></Link>}
          <p className="later" aria-disabled="true"><span className="latertag">Coming later</span><span><b>Keep practising on your phone</b>, coming 2027.</span></p>
        </div>
      </div>
      <StudBase online={online} offText="Offline. Your answers are safe on this computer." />
      <div className="demo">Sales demo: sending takes 3 seconds here.</div>
    </>
  );
}
