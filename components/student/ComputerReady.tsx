'use client';
/* STUD-33 Computer Ready (new 12-17, from PRIN-26 decisions of 12-11/12-12; station setup 7F 12-18).
   The first screen Safe Exam Browser opens on every student test computer, on check-in day and on test day,
   BEFORE a student logs in. 33a: a set-up, working computer shows a FULL GREEN screen with its big station number,
   readable across the room (calm, no blinking); the teacher spots the one that is not green, and students can call
   out "computer 6, 7, 8" as a roll call. 33b: a computer with a problem shows red with the reason.
   33c (7F): a computer that has no number yet shows a calm GREY screen. Students are told to tell their teacher;
   the teacher uses the button to number it (TEACH-45b/45c, /station-setup). Draft: sample data. */
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { STUD } from '@/lib/studSample';
import { STATION_LAB } from '@/lib/station';
import { useStation } from '@/lib/useStation';
import { useOnline, useStudBody, Draft, screenParam } from './StudFrame';
import Arrow from '../Arrow';

export default function ComputerReady() {
  const st = useStation();
  const [s, setS] = useState('');
  useEffect(() => { setS(screenParam()); }, []);
  const unset = s === 'c' || st.mine === 0;
  const online = useOnline();
  const [bad, setBad] = useState(false);
  useEffect(() => { if (s === 'b') setBad(true); }, [s]);
  const ok = online && !bad;
  useStudBody(unset ? 'stud-grey' : ok ? 'stud-flag' : 'stud-green');
  const num = st.mine || STUD.computer;

  if (unset) return (
    <div className="cready unset">
      <Draft tag="STUD-33c" />
      <img className="crlogo" src="/img/banner.webp" alt="Silicon Valley AI" />
      <p className="crlab">{STUD.school} &middot; {STATION_LAB}</p>
      <p className="crword">This computer is not set up yet</p>
      <p className="crnum crq">?</p>
      <p className="crstate">Student: please tell your teacher.<small>Teacher: give this computer its number. It takes about a minute.</small></p>
      <Link className="btn crgo crset" href="/station-setup">Teacher: set up this computer <Arrow /></Link>
    </div>
  );
  if (ok) return ( /* 33a (William 12-18, 7F): India flag colours, saffron to white to green, blended; moving lines like the
     rest of the site; the white middle holds the veena logo (left), the big number, and the banner (right), with space between. */
    <div className="cready flag">
      <Draft tag="STUD-33a" />
      <p className="crlab">{STUD.school} &middot; {STUD.lab}</p>
      {/* William 12-18 (7E): veena, number and banner share ONE centre line (the number's); veena no taller than the number;
          a faint band (9%) behind all three, as tall as the number, from the veena's left edge to the banner's right edge. */}
      <p className="crword">Computer</p>
      <div className="flagmid band">
        <img className="flbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <p className="crnum">{num}</p>
        <img className="flbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <p className="crstate">Ready for the test</p>
      <Link className="btn crgo" href="/student-login">Student log in <Arrow /></Link>
      <div className="demo">Sales demo: <button onClick={() => setBad(true)}>Show a computer with a problem</button></div>
    </div>
  );
  return (
    <div className="cready bad">
      <Draft tag="STUD-33b" />
      <img className="crlogo" src="/img/banner.webp" alt="Silicon Valley AI" />
      <p className="crlab">{STUD.school} &middot; {STUD.lab}</p>
      <p className="crword">Computer</p>
      <p className="crnum">{num}</p>
      <p className="crstate">Not ready: {online ? 'Safe Exam Browser is not set up' : 'no internet'}<small>Tell your teacher</small></p>
      <div className="demo">Sales demo: <button onClick={() => setBad(false)}>Show a ready computer</button></div>
    </div>
  );
}
