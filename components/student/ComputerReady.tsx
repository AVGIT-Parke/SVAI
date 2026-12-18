'use client';
/* STUD-33 Computer Ready (new 12-17, from PRIN-26 decisions of 12-11/12-12).
   Every test computer numbers itself the first time it checks in (no seat numbers on desks); the site remembers the machine.
   A checked-in, working computer shows a FULL GREEN screen with its big number, readable across the room (calm, no blinking),
   on check-in day and on test day before a student logs in. The teacher spots the one that is not green, and students can call
   out "computer 6, 7, 8" as a roll call. A computer with a problem shows red with the reason. Draft: sample data. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { STUD } from '@/lib/studSample';
import { useOnline, useStudBody, Draft, screenParam } from './StudFrame';
import Arrow from '../Arrow';

export default function ComputerReady() {
  useStudBody('stud-green');
  const online = useOnline();
  const [bad, setBad] = useState(false);
  useEffect(() => { if (screenParam() === 'b') setBad(true); }, []);
  const ok = online && !bad;
  return (
    <div className={'cready ' + (ok ? 'ok' : 'bad')}>
      <Draft tag={ok ? 'STUD-33a' : 'STUD-33b'} />
      <img className="crlogo" src="/img/banner.webp" alt="Silicon Valley AI" />
      <p className="crlab">{STUD.school} &middot; {STUD.lab}</p>
      <p className="crword">Computer</p>
      <p className="crnum">{STUD.computer}</p>
      {ok ? <p className="crstate">Ready for the test</p>
          : <p className="crstate">Not ready: {online ? 'Safe Exam Browser is not set up' : 'no internet'}<small>Tell your teacher</small></p>}
      {ok && <Link className="btn crgo" href="/student-login">Student log in <Arrow /></Link>}
      <div className="demo">Sales demo: <button onClick={() => setBad(b => !b)}>{bad ? 'Show a ready computer' : 'Show a computer with a problem'}</button></div>
    </div>
  );
}
