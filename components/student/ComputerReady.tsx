'use client';
/* STUD-33 Computer Ready (new 12-17, from PRIN-26 decisions of 12-11/12-12; station setup 7F 12-18).
   The first screen Safe Exam Browser opens on every student test computer, on check-in day and on test day,
   BEFORE a student logs in. 33a: a set-up, working computer shows a FULL GREEN screen with its big station number,
   readable across the room (calm, no blinking); the teacher spots the one that is not green, and students can call
   out "computer 6, 7, 8" as a roll call. 33b: a computer with a problem shows red with the reason.
   33c (7F): a computer that has no number yet shows a calm GREY screen. Students are told to tell their teacher;
   the teacher uses the button to number it (TEACH-45b/45c, /station-setup). Draft: sample data. */
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
      {/* William 12-18 (7E, 2nd pass): number centred on the page as before; veena and banner on the number's centre line;
          veena no taller than the number; band behind = 25% navy, exactly the veena's height, starting at the veena's
          12-and-6 o'clock line (its middle) and running to the banner's right edge. */}
      <p className="crword">Computer</p>
      <FlagRow num={num} />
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

/* 33a number row: number centred on the page; the band is placed from the veena's middle to the banner's right edge. */
function FlagRow({ num }: { num: number }) {
  const row = useRef<HTMLDivElement>(null), badge = useRef<HTMLImageElement>(null), banner = useRef<HTMLImageElement>(null);
  const [band, setBand] = useState<{ left: number; width: number; top: number; height: number } | null>(null);
  useLayoutEffect(() => {
    const place = () => {
      const r = row.current?.getBoundingClientRect(), b = badge.current?.getBoundingClientRect(), f = banner.current?.getBoundingClientRect();
      if (!r || !b || !f || !b.height) return;
      const left = b.left + b.width / 2 - r.left;
      setBand({ left, width: f.right - r.left - left, top: b.top - r.top, height: b.height });
    };
    place(); const t = setTimeout(place, 300); addEventListener('resize', place);
    return () => { clearTimeout(t); removeEventListener('resize', place); };
  }, []);
  return (
    <div className="flagmid band2" ref={row}>
      {band && <i className="flband" style={band} />}
      <img ref={badge} className="flbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" onLoad={() => dispatchEvent(new Event('resize'))} />
      <p className="crnum">{num}</p>
      <img ref={banner} className="flbanner" src="/img/banner.webp" alt="Silicon Valley AI" onLoad={() => dispatchEvent(new Event('resize'))} />
    </div>
  );
}
