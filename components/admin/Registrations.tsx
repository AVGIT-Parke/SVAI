'use client';
/* SVAI-11b Registrations: schools that finished SV-01 wait here until SVAI checks them and approves. Approve sends the welcome email. */
import { useState } from 'react';
import type { HeadProps } from '@/components/adminc/CHead';
type Reg = { school: string; city: string; who: string; cbse: string; cbseOk: boolean | null; email: boolean; phone: boolean; pin: boolean; when: string };
const START: Reg[] = [
  { school: 'Bishop Cotton Girls School', city: 'Bengaluru', who: 'Mrs. L. D’Souza', cbse: '830123', cbseOk: true, email: true, phone: true, pin: true, when: '10 Dec, 4:12 PM' },
  { school: 'DAV Public School', city: 'Chennai', who: 'Mr. P. Raman', cbse: '1930456', cbseOk: null, email: true, phone: false, pin: true, when: '11 Dec, 9:40 AM' },
];
const DONE = [['Delhi Public School, Bengaluru East', 'Approved 2 Dec'], ['National Public School, Indiranagar', 'Approved 3 Dec'], ['Kendriya Vidyalaya, Hebbal', 'Approved 29 Nov'], ['Army Public School, Pune', 'Approved 27 Nov'], ['Sri Chaitanya School, Mysuru', 'Approved 4 Dec']];
const tick = (v: boolean | null) => v === null ? <span className="q">not checked</span> : v ? <span className="y">✓</span> : <span className="x">✗</span>;
export default function Registrations({ head, lead }: HeadProps = {}) {
  const [list, setList] = useState(START), [open, setOpen] = useState(0), [msg, setMsg] = useState('');
  const r = list[open];
  const act = (what: 'ok' | 'ask' | 'no') => {
    setMsg(what === 'ok' ? `Approved. Welcome email sent to ${r.who}: the school dashboard is open.` : what === 'ask' ? `Email sent to ${r.who} asking for the missing details.` : `Rejected. A polite email was sent to ${r.who}.`);
    if (what !== 'ask') { const n = list.filter((_, i) => i !== open); setList(n); setOpen(0); }
  };
  return (
    <>
      {head || <h2>Check new <em>registrations</em></h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">A school that finishes Register your school waits here. Check its CBSE number and codes, then approve it. Only approved schools can start the six steps.</p>}
      <div className="cols2" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.3fr)' }}>
        <div className="box">
          <h4>Waiting for you ({list.length})</h4>
          {list.length === 0 && <p style={{ color: 'var(--soft)', fontSize: 14 }}>Nothing waiting.</p>}
          {list.map((x, i) => <button key={x.school} className={'regrow' + (i === open ? ' on' : '')} onClick={() => { setOpen(i); setMsg(''); }}><b>{x.school}</b><small>{x.city} · {x.who} · {x.when}</small></button>)}
          <h4 style={{ marginTop: 14 }}>Approved</h4>
          <ul className="kdates">{DONE.map(([s, d]) => <li key={s}><span>{s}</span><b style={{ fontWeight: 400, color: '#9fe0b2' }}>{d}</b></li>)}</ul>
        </div>
        {r ? <div className="box">
          <h4>{r.school}, {r.city}</h4>
          <table className="tbl sm chk"><tbody>
            <tr><td>Registration PIN from SVAI used</td><td>{tick(r.pin)}</td></tr>
            <tr><td>Email code checked</td><td>{tick(r.email)}</td></tr>
            <tr><td>Phone (SMS) code checked</td><td>{tick(r.phone)}{!r.phone && <small> code not entered yet</small>}</td></tr>
            <tr><td>CBSE affiliation number {r.cbse}</td><td>{tick(r.cbseOk)} <a href="https://saras.cbse.gov.in" target="_blank" rel="noreferrer" className="mini2" style={{ textDecoration: 'none' }}>Look up on CBSE site</a></td></tr>
          </tbody></table>
          <div className="emailbox"><b>Welcome email (sent on Approve):</b> Dear {r.who}, your school is approved. Log in at siliconvalleyai.tech to start Step 1: school numbers and test dates.</div>
          <div className="acts" style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn gold mini" onClick={() => act('ok')}>Approve</button>
            <button className="btn line mini" onClick={() => act('ask')}>Ask for missing details</button>
            <button className="btn line mini" onClick={() => act('no')}>Reject</button>
          </div>
          <p className="amsg" role="status">{msg}</p>
        </div> : <div className="box"><p className="amsg" role="status">{msg}</p></div>}
      </div>
    </>
  );
}
