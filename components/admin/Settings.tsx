'use client';
/* SVAI-18 Settings: season rules that every page uses, SVAI staff accounts and the activity log. On screen only. */
import { useState } from 'react';
const F: [string, string, string][] = [['Season opens', '10 Jan 2027', ''], ['Season ends', '10 Feb 2027', ''], ['Invoices paid by', '5 Jan 2027', 'late: case by case'], ['Default price per student', '₹4,250', 'each school can differ (Invoices and payments)'], ['Questions per test', '120', 'not final (SVAI-6)'], ['Time per test', '60 min', 'clock stops itself'], ['Gap between sessions', '1 hour', ''], ['Teacher sign-up code lasts', '7 days', ''], ['Results held at least', '24 hours', 'then SVAI releases by hand'], ['Logs out after no activity', '30 min', '']];
const STAFF = [['W. Parke Cole', 'Owner', 'all areas'], ['Vikram S.', 'SVAI team', 'schools, live monitor'], ['Meena R.', 'SVAI team', 'messages, payments']];
const LOG = ['12 Dec 9:14 PM · Parke · set price ₹4,000 for Kendriya Vidyalaya', '12 Dec 8:02 PM · Parke · approved Bishop Cotton Girls School', '11 Dec 6:40 PM · Meena · replied to DAV Public School', '11 Dec 3:15 PM · Parke · uploaded CBSE 417 Version 3', '10 Dec 10:20 AM · Vikram · logged payment, Kendriya Vidyalaya'];
export default function Settings({ c }: { c?: boolean }) {
  const [v, setV] = useState(F.map(f => f[1]));
  const [q, setQ] = useState('');
  const log = LOG.filter(l => l.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <h2>{c ? <>Season <em>settings</em></> : 'Settings'}</h2>
      <p className="welcome">The season rules every page uses, who can use the SVAI area, and a log of every change (it can&rsquo;t be edited).</p>
      <div className="cols2" style={{ gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)' }}>
        <div className="box"><h4>Season rules</h4>
          <table className="tbl sm set"><tbody>{F.map((f, i) => <tr key={f[0]}><td>{f[0]}</td><td><input value={v[i]} onChange={e => setV(v.map((x, k) => k === i ? e.target.value : x))} aria-label={f[0]} /></td><td>{f[2]}</td></tr>)}</tbody></table>
        </div>
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <div className="box"><h4>SVAI staff</h4>
            <table className="tbl sm"><tbody>{STAFF.map(s => <tr key={s[0]}><td>{s[0]}</td><td style={{ color: 'var(--gold2)' }}>{s[1]}</td><td style={{ color: 'var(--soft)' }}>{s[2]}</td></tr>)}</tbody></table>
            <button className="mini2" style={{ marginTop: 6 }}>Add staff member</button>
          </div>
          <div className="box"><h4>Activity log</h4>{c && <input className="logq" placeholder="Find a school or a person" value={q} onChange={e => setQ(e.target.value)} aria-label="Find in the activity log" />}<ul className="kdates">{log.map(l => <li key={l}><span>{l}</span></li>)}{!log.length && <li><span>Nothing matches “{q}”.</span></li>}</ul></div>
        </div>
      </div>
    </>
  );
}
