'use client';
/* PRIN-26 Computers checked in v1 (12-11, 7C T27). Step 6 of the principal setup.
   One picture per computer lab (labs and computer counts come from Step 1, PRIN-21). Each numbered square is one test computer.
   v2 (T28): no seat numbers on desks. Each computer numbers itself in the order it checks in (Computer 1, 2, 3...)
   and the site remembers that machine. A checked-in computer shows a full green screen with its number, so the
   teacher spots the one that isn't green. Each lab also has the teacher's computer (normal browser, Test Room page).
   Nothing is typed by the principal.
   Draft: sample data. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';

type St = 'ok' | 'bad' | 'wait';
type Lab = { name: string; pcs: number; teach: boolean; seats: St[] };
const mk = (n: number, ok: number, bad: number[]): St[] =>
  Array.from({ length: n }, (_, i) => (bad.includes(i + 1) ? 'bad' : i < ok ? 'ok' : 'wait'));
const SAMPLE: Lab[] = [
  { name: 'Computer Lab 1', pcs: 30, teach: true, seats: mk(30, 26, [7, 19]) },
  { name: 'Computer Lab 2', pcs: 30, teach: false, seats: mk(30, 12, [4]) },
];
const PROBLEM: Record<string, string> = {
  'Computer Lab 1-7': 'Safe Exam Browser not installed',
  'Computer Lab 1-19': 'No internet during practice log in',
  'Computer Lab 2-4': 'Safe Exam Browser not installed',
};

export default function ComputerCheckin() {
  const [all, setAll] = useState(false);
  const labs = all ? SAMPLE.map(l => ({ ...l, teach: true, seats: l.seats.map(() => 'ok' as St) })) : SAMPLE;
  const total = labs.reduce((a, l) => a + l.pcs, 0);
  const ready = labs.reduce((a, l) => a + l.seats.filter(s => s === 'ok').length, 0);
  const tLeft = labs.filter(l => !l.teach).length;
  const probs = labs.flatMap(l => l.seats.map((s, i) => (s === 'bad' ? { lab: l.name, n: i + 1 } : null)).filter(Boolean) as { lab: string; n: number }[]);
  const done = ready === total && !tLeft;
  return (
    <div className="tplan comp">
      <h2>Computers <em>checked in</em></h2>
      <p className="welcome">Step 6. Payment received. Your teachers now set up each test computer. Each square turns green when that computer is ready for test day.</p>
      <div className="complabs">
        {labs.map(l => {
          const r = l.seats.filter(s => s === 'ok').length;
          return (
            <div className="box lab" key={l.name}>
              <h4>{l.name} <span className={'paybadge ' + (r === l.pcs ? 'ok' : 'wait')}>{r} of {l.pcs} ready</span></h4>
              <div className={'teachpc ' + (l.teach ? 'ok' : 'wait')}>Teacher&rsquo;s computer: {l.teach ? 'ready ✓' : 'not checked in yet'}</div>
              <div className="front">Student test computers</div>
              <div className="seats">
                {l.seats.map((s, i) => (
                  <span key={i} className={'seat ' + s} title={'Computer ' + (i + 1) + ': ' + (s === 'ok' ? 'Ready' : s === 'bad' ? (PROBLEM[l.name + '-' + (i + 1)] || 'Problem') : 'Not checked in yet')}>{i + 1}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="tpgrid compinfo">
        <div className="box">
          <h4>How a computer checks in</h4>
          <ol>
            <li><b>A teacher opens Safe Exam Browser</b> on each student computer (free; SVAI emails the install link) and logs in with the school setup code.</li>
            <li><b>A short practice log in runs.</b> The computer gets its number by itself and its square turns green here.</li>
            <li><b>The computer&rsquo;s screen turns green too</b>, showing its number. Look down the row: any screen that isn&rsquo;t green needs attention.</li>
            <li><b>The teacher&rsquo;s own computer</b> just opens the Test Room page in a normal browser. No Safe Exam Browser needed.</li>
          </ol>
          <p className="tshint">No seat numbers to write on desks. Please finish by 6 January. You don&rsquo;t need to do anything on this page; it fills in by itself.</p>
        </div>
        <div className="box">
          <h4>Needs attention <span className={'paybadge ' + (probs.length + tLeft ? 'bad' : 'ok')}>{probs.length + tLeft ? probs.length + tLeft + ' computers' : 'None'}</span></h4>
          {probs.length || tLeft ? <ul className="probs">{labs.filter(l => !l.teach).map(l => <li key={l.name + 't'}><b>{l.name}, teacher&rsquo;s computer:</b> not checked in yet</li>)}{probs.map(p => <li key={p.lab + p.n}><b>{p.lab}, computer {p.n}:</b> {PROBLEM[p.lab + '-' + p.n]}</li>)}</ul>
            : <p className="tshint">No problems.</p>}
          <p className="legend"><span className="seat ok">&nbsp;</span> Ready <span className="seat bad">&nbsp;</span> Problem <span className="seat wait">&nbsp;</span> Not checked in yet</p>
        </div>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (done ? 'ok' : 'bad')}>{done
          ? '✓ All ' + total + ' student computers and every teacher\'s computer are ready for test day.'
          : <>{ready} of {total} ready. <b>{total - ready + tLeft} still to check in.</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <Link className="btn gold" href="/principal">Back to dashboard <Arrow /></Link>
      </div>
      <button className="mini2 rsprev" onClick={() => setAll(a => !a)}>{all ? 'Preview: show in progress' : 'Preview: show all ready'}</button>
    </div>
  );
}
