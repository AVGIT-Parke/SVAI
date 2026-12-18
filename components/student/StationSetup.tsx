'use client';
/* TEACH-45b / 45c Station Setup, ON THE STUDENT COMPUTER (SVAI-7F, William 12-18). A teacher job, done once per
   computer on check-in day, inside Safe Exam Browser, reached from the grey STUD-33c screen. Students never use it.
   45b: the teacher types today's setup code (shown on their own "Set up computers" page, TEACH-45a).
   45c: the teacher taps the number on this computer's sticker (free numbers only), then Save:
   the computer turns green with its number (STUD-33a) and the square goes green on TEACH-45a and PRIN-26.
   Draft: sample code K7M4QX. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { STUD } from '@/lib/studSample';
import { SETUP_CODE, STATION_LAB, codeOk, takeNumber } from '@/lib/station';
import { useStation } from '@/lib/useStation';
import { useStudBody, Draft, screenParam, goScreen } from './StudFrame';
import Arrow from '../Arrow';

export default function StationSetup() {
  useStudBody('stud-grey');
  const st = useStation();
  const [step, setStep] = useState<'code' | 'pick'>('code');
  const [code, setCode] = useState(''), [err, setErr] = useState('');
  const [pick, setPick] = useState<number | null>(null);
  useEffect(() => { if (screenParam() === 'c') setStep('pick'); }, []);
  const tryCode = () => { if (codeOk(code)) { setErr(''); setStep('pick'); } else setErr('That code does not match. Check the code on your Set up computers page.'); };
  const free = Array.from({ length: st.count }, (_, i) => i + 1).filter(n => !st.taken.includes(n) || n === st.mine);
  const save = () => { if (pick === null) return; takeNumber(pick); goScreen('/student-computer'); };

  return (
    <div className="stsetup">
      <Draft tag={step === 'code' ? 'TEACH-45b' : 'TEACH-45c'} />
      <img className="crlogo" src="/img/banner.webp" alt="Silicon Valley AI" />
      <div className="stcard">
        <p className="stfor">For the teacher &middot; {STUD.school} &middot; {STATION_LAB}</p>
        {step === 'code' ? (<>
          <h2>Set up this <em>computer</em></h2>
          <p className="stline">Type the lab setup code. You&rsquo;ll find it on your <b>Set up computers</b> page, on your own computer.</p>
          <label className="stcode"><span>Setup code</span>
            <input value={code} maxLength={6} autoFocus onChange={e => { setCode(e.target.value.toUpperCase()); setErr(''); }} onKeyDown={e => e.key === 'Enter' && tryCode()} placeholder="6 letters and numbers" />
          </label>
          {err && <p className="sterr">{err}</p>}
          <div className="strow">
            <Link className="plain" href="/student-computer?s=c">Back</Link>
            <button className="btn gold" onClick={tryCode} disabled={code.length < 6}>Next <Arrow /></button>
          </div>
          <p className="sthint">Draft: the sample code is <b>{SETUP_CODE}</b>. It works until every computer in this lab has its number.</p>
        </>) : (<>
          <h2>This computer is <em>number&hellip;</em></h2>
          <p className="stline">Tap the number on this computer&rsquo;s sticker. Grey numbers are already taken by other computers.</p>
          <div className="stnums">
            {Array.from({ length: st.count }, (_, i) => i + 1).map(n => {
              const ok = free.includes(n);
              return <button key={n} className={'stn' + (ok ? '' : ' taken') + (pick === n ? ' on' : '')} disabled={!ok} onClick={() => setPick(n)} title={ok ? 'Free' : 'Taken'}>{n}</button>;
            })}
          </div>
          <p className="sthint">No sticker yet? Pick the lowest free number and write it on a sticker. Need number {st.count + 1}? Add a computer on your Set up computers page first.</p>
          <div className="strow">
            <button className="plain" onClick={() => setStep('code')}>Back</button>
            <button className="btn green" onClick={save} disabled={pick === null}>{pick === null ? 'Pick a number' : 'Save: this is Computer ' + pick} <Arrow /></button>
          </div>
        </>)}
      </div>
    </div>
  );
}
