'use client';
/* SV-01 sidebar: the three steps. Each finished step says "Step ... Complete". */
import { useEffect, useState } from 'react';

const STEPS = [
  { n: 'One', t: 'Your PIN', d: 'Your invitation from SVAI will contain a PIN to allow you to register your school. Enter it with your school name, address and your name.' },
  { n: 'Two', t: 'Email and phone check', d: 'Your CBSE affiliation, phone and email. We send one code to your email and one by text to your phone.' },
  { n: 'Three', t: 'Your log in', d: 'Your email is your username. Create your own password.' },
];

export default function RegSideHelp() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const on = (e: Event) => setDone((e as CustomEvent<number>).detail);
    addEventListener('svai-regstep', on); return () => removeEventListener('svai-regstep', on);
  }, []);
  return (
    <div className="sidehelp" aria-label="How to fill in this page" aria-live="polite">
      <h4>How to fill in this page</h4>
      <ol>
        {STEPS.map((s, i) => i < done ? (
          <li key={i} className="ok"><b>Step {s.n} Complete</b></li>
        ) : (
          <li key={i} className={i === done ? 'now' : 'next'}><b>Step {s.n}: {s.t}</b>{i === done && <span>{s.d}</span>}</li>
        ))}
      </ol>
      {done === 3 && <p className="sidedone">You are registered and logged in.</p>}
    </div>
  );
}
