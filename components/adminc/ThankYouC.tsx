'use client';
/* SVAI-11e (Version C) School Kudos: when a school finishes onboarding (all six steps green), thank the principal for getting
   ready and trusting SVAI with the work. Find a school, filter by status with counts, optional edit before sending. Sample data. */
import { useState } from 'react';
import type { HeadProps } from '@/components/adminc/CHead';
type St = 'After onboarding' | 'Ready to send' | 'Sent';
type R = { school: string; who: string; ready: string; sent: string; step?: string };
const START: R[] = [
  { school: 'Kendriya Vidyalaya, Hebbal', who: 'Mr. S. Iyer', ready: '10 Dec', sent: '10 Dec' },
  { school: 'Delhi Public School, Bengaluru East', who: 'Dr. Anita Rao', ready: '13 Dec', sent: '' },
  { school: 'Army Public School, Pune', who: 'Col. A. Singh (Retd.)', ready: '', sent: '', step: 'Step 5 of 6' },
  { school: 'National Public School, Indiranagar', who: 'Ms. R. Menon', ready: '', sent: '', step: 'Step 3 of 6' },
  { school: 'Sri Chaitanya School, Mysuru', who: 'Mr. K. Reddy', ready: '', sent: '', step: 'Step 2 of 6' },
];
const st = (x: R): St => x.sent ? 'Sent' : x.ready ? 'Ready to send' : 'After onboarding';
const pill = (s: St) => s === 'Sent' ? 'yes' : s === 'Ready to send' ? 'book' : '';
const body = (r: R) => `Dear ${r.who},\n\nThank you for getting ${r.school.split(',')[0]} ready for the Silicon Valley AI test, and for trusting us with the work. Your school is fully set up: dates, students, teachers, payment and computers. We will be with you on test day, and you can reach us any time through Message SVAI.\n\nWith thanks,\nW. Parke Cole, Silicon Valley AI`;
export default function ThankYouC({ head, lead }: HeadProps = {}) {
  const [rows, setRows] = useState(START), [pick, setPick] = useState(1);
  const [q, setQ] = useState(''), [f, setF] = useState<'All' | St>('All'), [edit, setEdit] = useState(false);
  const r = rows[pick], STS: St[] = ['After onboarding', 'Ready to send', 'Sent'];
  const seen = rows.map((x, i) => ({ x, i })).filter(({ x }) => (f === 'All' || st(x) === f) && (!q.trim() || x.school.toLowerCase().includes(q.trim().toLowerCase())));
  return (
    <>
      {head || <h2>Thank <em>you</em></h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">When a school finishes all six steps, thank the principal. Check the email, change it if you like, then send.</p>}
      <div className="ahome">
        <div className="box">
          <div className="invbar">
            <input className="invfind" type="search" value={q} placeholder="Find a school" aria-label="Find a school" onChange={e => setQ(e.target.value)} />
            <div className="invchips" role="group" aria-label="Filter by status">
              {(['All', ...STS] as const).map(x => <button key={x} className={'invchip' + (f === x ? ' on' : '')} onClick={() => setF(x)}>{x} <b>{x === 'All' ? rows.length : rows.filter(y => st(y) === x).length}</b></button>)}
            </div>
          </div>
          <div className="listbox invlist" style={{ height: 'auto', boxShadow: 'none', background: 'none' }}>
            <table className="tbl sm">
              <thead><tr><th>School</th><th>Six steps done</th><th>Status{f !== 'All' ? <b className="stn"> {seen.length}</b> : null}</th><th>Sent</th></tr></thead>
              <tbody>{seen.map(({ x, i }) => (
                <tr key={x.school} className={'click' + (i === pick ? ' on' : '')} onClick={() => { setPick(i); setEdit(false); }}>
                  <td>{x.school.split(',')[0]}</td><td>{x.ready || <span style={{ color: '#7d82a8' }}>{x.step}</span>}</td>
                  <td><span className={'pill ' + pill(st(x))}>{st(x)}</span></td><td>{x.sent || '—'}</td></tr>))}
                {seen.length === 0 && <tr><td colSpan={4} style={{ color: 'var(--soft)' }}>No school matches.</td></tr>}</tbody>
            </table>
          </div>
        </div>
        <div className="box tymail">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><h4 style={{ margin: 0 }}>Email to {r.who}</h4>
            {r.ready && !r.sent && <button className="mini2 edtoggle" onClick={() => setEdit(!edit)}>{edit ? 'Done editing' : 'Edit this email'}</button>}</div>
          <div key={pick} className={'tybody' + (edit ? ' editing' : '')} contentEditable={edit} suppressContentEditableWarning>{body(r)}</div>
          <button className="btn gold small" disabled={!r.ready || !!r.sent} onClick={() => { setRows(rows.map((x, i) => i === pick ? { ...x, sent: '13 Dec' } : x)); setEdit(false); }}>{r.sent ? 'Sent ' + r.sent : 'Send thank-you'}</button>
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#8d93b5' }}>Changes here are for this one school. The standard wording is in Settings, Email templates.</p>
        </div>
      </div>
    </>
  );
}
