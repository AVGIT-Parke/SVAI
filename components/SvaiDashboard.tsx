'use client';
/* SVAI-10 with sample schools. Approve, Mark sent and Mark paid work on screen only (nothing is saved). */
import Link from 'next/link';
import { useState } from 'react';

type School = { name: string; principal: string; phone: string; email: string; students: number; dates: string; sent: string; paid: string; amount: string; ref: string };
const START: School[] = [
  { name: 'Delhi Public School, Bengaluru East', principal: 'Dr. Anita Rao', phone: '+91 98450 00000', email: 'principal@dpsbe.edu.in', students: 120, dates: '14 Jan (3 slots)', sent: '8 Dec', paid: '', amount: '', ref: '' },
  { name: 'Kendriya Vidyalaya, Hebbal', principal: 'Mr. S. Iyer', phone: '+91 98860 00000', email: 'kvhebbal@kvs.gov.in', students: 85, dates: '12 Jan (2 slots)', sent: '6 Dec', paid: '10 Dec', amount: '₹3,61,250', ref: 'EXP-20419' },
  { name: 'National Public School, Indiranagar', principal: 'Ms. R. Menon', phone: '+91 99000 00000', email: 'office@npsin.edu.in', students: 210, dates: '20 Jan (5 slots)', sent: '9 Dec', paid: '', amount: '', ref: '' },
  { name: 'Sri Chaitanya School, Mysuru', principal: 'Mr. K. Reddy', phone: '+91 97400 00000', email: 'mysuru@srichaitanya.net', students: 64, dates: '', sent: '', paid: '', amount: '', ref: '' },
  { name: 'Army Public School, Pune', principal: 'Col. A. Singh (Retd.)', phone: '+91 98220 00000', email: 'apspune@aps.edu.in', students: 150, dates: '11 Jan (4 slots)', sent: '28 Nov', paid: '', amount: '', ref: '' },
];
const dot = (s: School) => s.paid ? 'green' : !s.sent ? 'grey' : s.name.includes('Army') ? 'red' : 'yellow';

export default function SvaiDashboard() {
  const [schools, setSchools] = useState(START);
  const [reqs, setReqs] = useState([{ school: 'Bishop Cotton Girls School, Bengaluru', who: 'Mrs. L. D’Souza', ok: true }, { school: 'DAV Public School, Chennai', who: 'Mr. P. Raman', ok: false }]);
  const [open, setOpen] = useState<number | null>(null), [note, setNote] = useState('');
  const paid = schools.filter(s => s.paid).length, sent = schools.filter(s => s.sent).length;
  const mark = (i: number, what: 'sent' | 'paid') => setSchools(schools.map((s, k) => k !== i ? s : what === 'sent' ? { ...s, sent: '7 Dec' } : { ...s, paid: '7 Dec', amount: '₹' + (s.students * 4250).toLocaleString('en-IN'), ref: 'EXP-2' + (1000 + i) }));
  const s = open === null ? null : schools[open];
  return (
    <>
      <h2 style={{ marginBottom: 14 }}>Schools and <em>payment</em></h2>
      <div className="tiles">
        <div className="tile"><b>{schools.length}</b><small>Schools registered</small></div>
        <div className="tile"><b>{schools.reduce((a, s) => a + s.students, 0)}</b><small>Students entered</small></div>
        <div className="tile"><b>{paid} of {sent}</b><small>Invoices paid</small></div>
        <div className="tile"><b>11 Jan</b><small>Next test date</small></div>
      </div>
      <div className="cols2">
        <div className="box">
          <h4>Schools</h4>
          <div className="scroll">
            <table className="tbl">
              <thead><tr><th>School</th><th>Students</th><th>Test dates</th><th>Invoice</th><th>Paid</th></tr></thead>
              <tbody>{schools.map((x, i) => (
                <tr key={x.name} className="click" onClick={() => { setOpen(i); setNote(''); }}>
                  <td><span className={'sdot ' + dot(x)} />{x.name}</td><td>{x.students}</td><td>{x.dates || '—'}</td><td>{x.sent || '—'}</td><td>{x.paid || '—'}</td>
                </tr>))}</tbody>
            </table>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
          <div className="box">
            <h4>New registration requests</h4>
            {reqs.length === 0 && <p style={{ margin: 0, color: 'var(--soft)', fontSize: 14 }}>No new requests.</p>}
            {reqs.map((r, i) => (
              <div key={r.school} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid rgba(212,175,55,.14)', fontSize: 14 }}>
                <span style={{ flex: 1 }}>{r.school}<br /><small style={{ color: 'var(--soft)' }}>{r.who} &middot; email {r.ok ? 'verified ✓' : 'not verified ✗'}</small></span>
                <button className="btn gold mini" disabled={!r.ok} style={r.ok ? undefined : { opacity: .4 }} onClick={() => setReqs(reqs.filter((_, k) => k !== i))}>Approve</button>
                <button className="btn line mini" onClick={() => setReqs(reqs.filter((_, k) => k !== i))}>Reject</button>
              </div>))}
          </div>
          <div className="box">
            <h4>Next 7 days</h4>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--soft)' }}>No tests yet. The season opens 10 January.</p>
          </div>
          <Link className="btn gold" href="/svai/invites" style={{ justifySelf: 'start' }}>Invite principal</Link>
        </div>
      </div>
      <aside className={'spanel' + (s ? ' open' : '')} aria-hidden={!s}>
        {s && open !== null && (<>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{s.name}</h3>
          <p><span className={'sdot ' + dot(s)} />{s.paid ? 'Paid' : s.sent ? 'Invoice sent, not paid' : 'No invoice yet'}</p>
          <p>{s.principal} &middot; {s.phone}<br />{s.email}</p>
          <p>{s.students} students &middot; {s.dates || 'no test dates yet'}</p>
          <div style={{ display: 'flex', gap: 8, margin: '14px 0' }}>
            <button className="btn line mini" disabled={!!s.sent} onClick={() => mark(open, 'sent')}>Mark sent</button>
            <button className="btn gold mini" disabled={!s.sent || !!s.paid} onClick={() => mark(open, 'paid')}>Mark paid</button>
          </div>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '10px 0 4px' }}>Payment log</h4>
          <p>{s.paid ? `${s.paid} · ${s.amount} · ${s.ref} · logged by William` : 'Nothing logged yet.'}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '10px 0 4px' }}>Notes</h4>
          <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Private notes about this school" />
          <p style={{ fontSize: 12.5 }}>Draft: sample school. The amount uses a sample rate of ₹4,250 per student.</p>
        </>)}
      </aside>
    </>
  );
}
