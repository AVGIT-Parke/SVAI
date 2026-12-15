'use client';
/* SVAI-12c (Version C) Results Delivered (Parke asked Claude to name it) (Parke 12-14): old 12c Scores sent + 12d Certificates sent combined.
   Release (SVAI-12a) sends scores and certificates together and emails the principal. This page follows up per school:
   how much is released, was the email sent, has the principal opened it. Who receives a certificate is the principal's business,
   so principal picks are NOT shown. Sample day 14 Jan, matches SVAI-12a. Nothing is emailed. */
import { useState } from 'react';

type R = { id: string; school: string; done: number; total: number; released: number; students: number; certs: number; sent: string; opened: string; reminded: string };
const ROWS: R[] = [
  { id: 'aps', school: 'Army Public School, Pune', done: 4, total: 4, released: 4, students: 139, certs: 139, sent: '12 Jan, 2:35 PM', opened: '12 Jan, 4:10 PM', reminded: '' },
  { id: 'kvh', school: 'Kendriya Vidyalaya, Hebbal', done: 2, total: 2, released: 1, students: 42, certs: 42, sent: '13 Jan, 10:35 AM', opened: '', reminded: '' },
  { id: 'dps', school: 'Delhi Public School, Bengaluru East', done: 2, total: 5, released: 0, students: 0, certs: 0, sent: '', opened: '', reminded: '' },
  { id: 'nps', school: 'National Public School, Indiranagar', done: 0, total: 5, released: 0, students: 0, certs: 0, sent: '', opened: '', reminded: '' },
  { id: 'scm', school: 'Sri Chaitanya School, Mysuru', done: 0, total: 0, released: 0, students: 0, certs: 0, sent: '', opened: '', reminded: '' },
];
const F = ['All', 'Not opened', 'Opened', 'Nothing released yet'] as const;

export default function ScoreCertStatus() {
  const [rows, setRows] = useState(ROWS), [f, setF] = useState<typeof F[number]>('All'), [q, setQ] = useState(''), [msg, setMsg] = useState('');
  const kind = (r: R) => !r.sent ? 'Nothing released yet' : r.opened ? 'Opened' : 'Not opened';
  const count = (k: typeof F[number]) => k === 'All' ? rows.length : rows.filter(r => kind(r) === k).length;
  const shown = rows.filter(r => (f === 'All' || kind(r) === f) && (!q || r.school.toLowerCase().includes(q.toLowerCase())));
  const remind = (r: R) => { setRows(rs => rs.map(x => x.id === r.id ? { ...x, reminded: '14 Jan, 3:00 PM' } : x)); setMsg(`Reminder emailed to the principal of ${r.school.split(',')[0]}.`); };
  return (
    <>
      <div className="ahead">
        <div><h2>Results <em>Delivered</em><span className="dayflag">Sample day: 14 Jan, 3 PM</span></h2><p className="welcome">When you release a session on Completed School Tests, its scores and certificates go to the principal together and the principal is emailed. This page shows, school by school, what has gone out and whether the principal has opened it.</p></div>
      </div>
      <div className="invbar">
        <input className="invfind" placeholder="Find a school" value={q} onChange={e => setQ(e.target.value)} />
        <span className="stn">Show</span>
        {F.map(k => <button key={k} className={'invchip' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{k} <b>{count(k)}</b></button>)}
      </div>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>School</th><th>Sessions released</th><th>Scores and certificates released</th><th>Email to principal</th><th>Principal opened</th><th></th></tr></thead>
          <tbody>{shown.map(r => (
            <tr key={r.id}>
              <td>{r.school}</td>
              <td>{r.total ? `${r.released} of ${r.total}` : 'No tests booked'}{r.total > 0 && r.done < r.total ? <span style={{ color: 'var(--soft)' }}> ({r.total - r.done} still to test)</span> : null}</td>
              <td>{r.students ? `${r.students} students` : '—'}</td>
              <td>{r.sent ? <span className="pill yes">Sent {r.sent}</span> : '—'}</td>
              <td>{r.opened ? <span style={{ color: '#9fe0b2' }}>{r.opened}</span> : r.sent ? <span style={{ color: '#ffb98a' }}>Not yet</span> : '—'}</td>
              <td style={{ textAlign: 'right' }}>{r.sent && !r.opened ? (r.reminded ? <span style={{ color: 'var(--soft)', fontSize: 12.5 }}>Reminder sent {r.reminded}</span> : <button className="mini2" onClick={() => remind(r)}>Send reminder</button>) : null}</td>
            </tr>))}
            {shown.length === 0 && <tr><td colSpan={6} style={{ color: 'var(--soft)' }}>No schools match.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg || 'Each new release sends another email to the principal. Who receives a certificate is up to the principal; students ask their principal, not SVAI.'}</p>
    </>
  );
}
