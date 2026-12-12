'use client';
/* PRIN-26 Computers checked in v1 (12-11, 7C T27). Step 6 of the principal setup.
   One picture per computer lab (labs and computer counts come from Step 1, PRIN-21). Each numbered square is one seat.
   A teacher sits at each test computer, opens Safe Exam Browser, enters the school's setup code and the seat number.
   When the practice log in works, that square turns green. Nothing is typed by the principal.
   Draft: sample data. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';

type St = 'ok' | 'bad' | 'wait';
type Lab = { name: string; pcs: number; seats: St[] };
const mk = (n: number, ok: number, bad: number[]): St[] =>
  Array.from({ length: n }, (_, i) => (bad.includes(i + 1) ? 'bad' : i < ok ? 'ok' : 'wait'));
const SAMPLE: Lab[] = [
  { name: 'Computer Lab 1', pcs: 30, seats: mk(30, 26, [7, 19]) },
  { name: 'Computer Lab 2', pcs: 30, seats: mk(30, 12, [4]) },
];
const PROBLEM: Record<string, string> = {
  'Computer Lab 1-7': 'Safe Exam Browser not installed',
  'Computer Lab 1-19': 'No internet during practice log in',
  'Computer Lab 2-4': 'Safe Exam Browser not installed',
};

export default function ComputerCheckin() {
  const [all, setAll] = useState(false);
  const labs = all ? SAMPLE.map(l => ({ ...l, seats: l.seats.map(() => 'ok' as St) })) : SAMPLE;
  const total = labs.reduce((a, l) => a + l.pcs, 0);
  const ready = labs.reduce((a, l) => a + l.seats.filter(s => s === 'ok').length, 0);
  const probs = labs.flatMap(l => l.seats.map((s, i) => (s === 'bad' ? { lab: l.name, n: i + 1 } : null)).filter(Boolean) as { lab: string; n: number }[]);
  const done = ready === total;
  return (
    <div className="tplan comp">
      <h2>Computers <em>checked in</em></h2>
      <p className="welcome">Step 6. Payment received. Your teachers now set up each test computer. Every seat turns green when its computer is ready for test day.</p>
      <div className="complabs">
        {labs.map(l => {
          const r = l.seats.filter(s => s === 'ok').length;
          return (
            <div className="box lab" key={l.name}>
              <h4>{l.name} <span className={'paybadge ' + (r === l.pcs ? 'ok' : 'wait')}>{r} of {l.pcs} ready</span></h4>
              <div className="front">Front of room</div>
              <div className="seats">
                {l.seats.map((s, i) => (
                  <span key={i} className={'seat ' + s} title={s === 'ok' ? 'Ready' : s === 'bad' ? (PROBLEM[l.name + '-' + (i + 1)] || 'Problem') : 'Not checked in yet'}>{i + 1}</span>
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
            <li><b>A teacher sits at the computer</b> and opens Safe Exam Browser (free; SVAI emails the install link).</li>
            <li><b>Logs in with the school setup code</b> and types the seat number written on that desk.</li>
            <li><b>A short practice log in runs.</b> When it works, that seat turns green here.</li>
          </ol>
          <p className="tshint">Please finish by 6 January. You don&rsquo;t need to do anything on this page; it fills in by itself.</p>
        </div>
        <div className="box">
          <h4>Needs attention <span className={'paybadge ' + (probs.length ? 'bad' : 'ok')}>{probs.length ? probs.length + ' computers' : 'None'}</span></h4>
          {probs.length ? <ul className="probs">{probs.map(p => <li key={p.lab + p.n}><b>{p.lab}, seat {p.n}:</b> {PROBLEM[p.lab + '-' + p.n]}</li>)}</ul>
            : <p className="tshint">No problems.</p>}
          <p className="legend"><span className="seat ok">&nbsp;</span> Ready <span className="seat bad">&nbsp;</span> Problem <span className="seat wait">&nbsp;</span> Not checked in yet</p>
        </div>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (done ? 'ok' : 'bad')}>{done
          ? '✓ All ' + total + ' test computers are ready for test day.'
          : <>{ready} of {total} test computers are ready. <b>{total - ready} still to check in.</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <Link className="btn gold" href="/principal">Back to dashboard <Arrow /></Link>
      </div>
      <button className="mini2 rsprev" onClick={() => setAll(a => !a)}>{all ? 'Preview: show in progress' : 'Preview: show all ready'}</button>
    </div>
  );
}
