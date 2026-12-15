'use client';
/* SVAI-12e (Version C) Season thank you (William 12-13): at the end of Completion, thank each school and remind them
   SVAI is with them all year, to help in any way it can. Sample data. */
import { useState } from 'react';
const START = [
  { school: 'Army Public School, Pune', who: 'Col. A. Singh (Retd.)', done: '13 Jan', certs: 118, sent: '' },
  { school: 'Kendriya Vidyalaya, Hebbal', who: 'Mr. S. Iyer', done: '', certs: 0, sent: '' },
  { school: 'Delhi Public School, Bengaluru East', who: 'Dr. Anita Rao', done: '', certs: 0, sent: '' },
  { school: 'National Public School, Indiranagar', who: 'Ms. R. Menon', done: '', certs: 0, sent: '' },
];
export default function SeasonThanks() {
  const [rows, setRows] = useState(START), [pick, setPick] = useState(0);
  const r = rows[pick];
  return (
    <>
      <h2>Season <em>thank you</em><span className="dayflag">Sample day: 14 Jan</span></h2>
      <p className="welcome">The last step for each school: once scores and certificates are sent, thank them and remind them we are with them all year.</p>
      <div className="ahome">
        <div className="listbox" style={{ height: 'auto' }}>
          <table className="tbl sm">
            <thead><tr><th>School</th><th>Scores and certificates sent</th><th>Thank-you sent</th></tr></thead>
            <tbody>{rows.map((x, i) => (
              <tr key={x.school} className={'click' + (i === pick ? ' on' : '')} onClick={() => setPick(i)}><td>{x.school}</td><td>{x.done || <span style={{ color: '#7d82a8' }}>not yet</span>}</td>
                <td>{x.sent ? <span className="pill yes">{x.sent}</span> : x.done ? <span className="pill book">ready to send</span> : <span style={{ color: '#7d82a8' }}>after completion</span>}</td></tr>))}</tbody>
          </table>
        </div>
        <div className="box">
          <h4>Email to {r.who}</h4>
          <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: '0 0 10px' }}>Dear {r.who},<br />Thank you for a wonderful testing season at {r.school.split(',')[0]}.{r.certs ? ` ${r.certs} of your students earned the Silicon Valley AI certificate.` : ''} Our work together does not stop here: we are with you all year, to help your teachers and students in any way we can. Write to us any time through Message SVAI.<br />With warm thanks, W. Parke Cole, Silicon Valley AI</p>
          <button className="btn gold small" disabled={!r.done || !!r.sent} onClick={() => setRows(rows.map((x, i) => i === pick ? { ...x, sent: '14 Jan' } : x))}>{r.sent ? 'Sent ' + r.sent : 'Send season thank-you'}</button>
        </div>
      </div>
    </>
  );
}
