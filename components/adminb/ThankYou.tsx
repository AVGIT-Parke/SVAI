'use client';
/* SVAI-11e (Version B) Stage 5 Thank you: after a school's last test session, send the principal a thank-you email. Sample data. */
import { useState } from 'react';
const START = [
  { school: 'Army Public School, Pune', who: 'Col. A. Singh (Retd.)', last: '11 Jan', tested: 144, sent: '' },
  { school: 'Kendriya Vidyalaya, Hebbal', who: 'Mr. S. Iyer', last: '12 Jan', tested: 79, sent: '13 Jan' },
  { school: 'Delhi Public School, Bengaluru East', who: 'Dr. Anita Rao', last: '15 Jan', tested: 0, sent: '' },
  { school: 'National Public School, Indiranagar', who: 'Ms. R. Menon', last: '21 Jan', tested: 0, sent: '' },
];
export default function ThankYou() {
  const [rows, setRows] = useState(START), [pick, setPick] = useState(0);
  const r = rows[pick];
  return (
    <>
      <h2>Thank <em>you</em><span className="dayflag">Sample day: 14 Jan</span></h2>
      <p className="welcome">When a school finishes its last session, thank the principal and say when results come. One click sends the email below.</p>
      <div className="ahome">
        <div className="listbox" style={{ height: 'auto' }}>
          <table className="tbl sm">
            <thead><tr><th>School</th><th>Last session</th><th>Tested</th><th>Thank-you sent</th></tr></thead>
            <tbody>{rows.map((x, i) => (
              <tr key={x.school} className={'click' + (i === pick ? ' on' : '')} onClick={() => setPick(i)}><td>{x.school}</td><td>{x.last}</td><td>{x.tested || '—'}</td>
                <td>{x.sent ? <span className="pill yes">{x.sent}</span> : x.tested ? <span className="pill book">ready to send</span> : <span style={{ color: '#7d82a8' }}>after testing</span>}</td></tr>))}</tbody>
          </table>
        </div>
        <div className="box">
          <h4>Email to {r.who}</h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: '0 0 10px' }}>Dear {r.who},<br />Thank you for hosting the Silicon Valley AI test at {r.school.split(',')[0]}. {r.tested ? `${r.tested} students took part.` : ''} Results are checked and released within 24 hours of each session; you will see them on your Results page (PRIN-27), where you choose who receives a certificate.<br />With thanks, W. Parke Cole, Silicon Valley AI</p>
          <button className="btn gold small" disabled={!r.tested || !!r.sent} onClick={() => setRows(rows.map((x, i) => i === pick ? { ...x, sent: '14 Jan' } : x))}>{r.sent ? 'Sent ' + r.sent : 'Send thank-you'}</button>
        </div>
      </div>
    </>
  );
}
