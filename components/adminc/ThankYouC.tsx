'use client';
/* SVAI-11e (Version C) Stage 5 Thank you (William 12-13): when a school finishes onboarding (all six steps green),
   thank the principal for getting ready and trusting SVAI with the work. Not critical to the flow; politeness is worth it. Sample data. */
import { useState } from 'react';
import type { HeadProps } from '@/components/adminc/CHead';
const START = [
  { school: 'Kendriya Vidyalaya, Hebbal', who: 'Mr. S. Iyer', ready: '10 Dec', sent: '10 Dec' },
  { school: 'Delhi Public School, Bengaluru East', who: 'Dr. Anita Rao', ready: '', sent: '', step: 'Step 5 of 6' },
  { school: 'Army Public School, Pune', who: 'Col. A. Singh (Retd.)', ready: '', sent: '', step: 'Step 5 of 6' },
  { school: 'National Public School, Indiranagar', who: 'Ms. R. Menon', ready: '', sent: '', step: 'Step 3 of 6' },
  { school: 'Sri Chaitanya School, Mysuru', who: 'Mr. K. Reddy', ready: '', sent: '', step: 'Step 2 of 6' },
];
export default function ThankYouC({ head, lead }: HeadProps = {}) {
  const [rows, setRows] = useState(START.map((r, i) => i === 1 ? { ...r, ready: '13 Dec', step: '' } : r)), [pick, setPick] = useState(1);
  const r = rows[pick];
  return (
    <>
      {head || <h2>Thank <em>you</em></h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">When a school finishes all six steps, thank the principal for getting ready and trusting us with the work. One click sends the email below.</p>}
      <div className="ahome">
        <div className="listbox" style={{ height: 'auto' }}>
          <table className="tbl sm">
            <thead><tr><th>School</th><th>All six steps done</th><th>Thank-you sent</th></tr></thead>
            <tbody>{rows.map((x, i) => (
              <tr key={x.school} className={'click' + (i === pick ? ' on' : '')} onClick={() => setPick(i)}><td>{x.school}</td><td>{x.ready || <span style={{ color: '#7d82a8' }}>{x.step}</span>}</td>
                <td>{x.sent ? <span className="pill yes">{x.sent}</span> : x.ready ? <span className="pill book">ready to send</span> : <span style={{ color: '#7d82a8' }}>after onboarding</span>}</td></tr>))}</tbody>
          </table>
        </div>
        <div className="box">
          <h4>Email to {r.who}</h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: '0 0 10px' }}>Dear {r.who},<br />Thank you for getting {r.school.split(',')[0]} ready for the Silicon Valley AI test, and for trusting us with the work. Your school is fully set up: dates, students, teachers, payment and computers. We will be with you on test day, and you can reach us any time through Message SVAI.<br />With thanks, W. Parke Cole, Silicon Valley AI</p>
          <button className="btn gold small" disabled={!r.ready || !!r.sent} onClick={() => setRows(rows.map((x, i) => i === pick ? { ...x, sent: '13 Dec' } : x))}>{r.sent ? 'Sent ' + r.sent : 'Send thank-you'}</button>
        </div>
      </div>
    </>
  );
}
