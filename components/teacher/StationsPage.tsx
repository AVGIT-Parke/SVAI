'use client';
/* TEACH-45a Set up computers (SVAI-7F, William 12-18), on the TEACHER's own computer (normal browser).
   Done once, on check-in day. Shows today's setup code for the lab and a live picture of the lab's computers:
   green = numbered and ready, grey = number still free. The teacher walks to each student computer, opens Safe Exam
   Browser (grey STUD-33c screen), types this code and taps the number on the sticker (TEACH-45b/45c).
   Add a computer: count goes up by one (the principal's count on PRIN-21/26 follows). Click a green square to free
   its number (computer broken or replaced). Draft: sample data in sessionStorage. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from '@/components/Arrow';
import { SETUP_CODE, STATION_LAB, addComputer, retire, resetStations } from '@/lib/station';
import { useStation } from '@/lib/useStation';

export default function StationsPage() {
  const st = useStation();
  const [sel, setSel] = useState<number | null>(null);
  const done = st.taken.length, all = done >= st.count;
  return (
    <div className="tplan comp stpage">
      <h2>Set up <em>computers</em></h2>
      <p className="welcome">Once, on check-in day: give every student computer in {STATION_LAB} its number. Students are not needed.</p>
      <div className="stgrid">
        <div className="box stleft">
          <h4>Today&rsquo;s setup code</h4>
          <div className="stbig">{SETUP_CODE}</div>
          <p className="tshint">Works today only, for {STATION_LAB}. Keep it to yourself: it is not the test code.</p>
          <h4 className="sthow">At each student computer</h4>
          <ol>
            <li>Open <b>Safe Exam Browser</b>: a grey &ldquo;not set up yet&rdquo; screen.</li>
            <li>Click <b>Teacher: set up this computer</b>, type this code.</li>
            <li>Tap the number on its <b>sticker</b>, then Save.</li>
            <li>It turns green with its number, and green here.</li>
          </ol>
        </div>
        <div className="box lab">
          <h4>{STATION_LAB} <span className={'paybadge ' + (all ? 'ok' : 'wait')}>{done} of {st.count} numbered</span></h4>
          <div className="front">Student test computers &middot; click a green one to free its number</div>
          <div className="seats">
            {Array.from({ length: st.count }, (_, i) => i + 1).map(n => {
              const on = st.taken.includes(n);
              return <button key={n} className={'seat ' + (on ? 'ok' : 'wait') + (sel === n ? ' sel' : '') + (st.mine === n ? ' mine' : '')} onClick={() => setSel(on ? (sel === n ? null : n) : null)} title={'Computer ' + n + ': ' + (on ? 'numbered, ready' : 'number still free')}>{n}</button>;
            })}
          </div>
          {sel !== null ? (
            <div className="stsel"><span>Computer {sel}: broken or replaced?</span>
              <button className="btn line mini" onClick={() => { retire(sel); setSel(null); }}>Free number {sel}</button>
              <button className="plain" onClick={() => setSel(null)}>Cancel</button></div>
          ) : (
            <div className="stsel"><span>A new computer in the lab?</span>
              <button className="btn line mini" onClick={addComputer}>+ Add a computer (makes {st.count + 1})</button></div>
          )}
          <Link className="btn line mini sttry" href="/student-computer?s=c">Draft: try it on a student computer <Arrow /></Link>
          <p className="legend"><span className="seat ok">&nbsp;</span> Numbered, ready <span className="seat wait">&nbsp;</span> Number still free</p>
        </div>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (all ? 'ok' : 'bad')}>{all
          ? '✓ All ' + st.count + ' computers in ' + STATION_LAB + ' have their number. Your principal can see this too.'
          : <>{done} of {st.count} numbered. <b>{st.count - done} still to set up.</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <Link className="btn gold" href="/teacher">Back to dashboard <Arrow /></Link>
      </div>
      <button className="mini2 rsprev" onClick={() => { resetStations(); setSel(null); }}>Draft: reset the sample</button>
    </div>
  );
}
