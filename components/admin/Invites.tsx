'use client';
/* SVAI-13 Invite Principal. Sends a link + 6-digit PIN (on screen only in this draft). */
import { useState } from 'react';
import type { HeadProps } from '@/components/adminc/CHead';

type Inv = { school: string; email: string; sent: string; status: 'Sent' | 'Opened' | 'Registered' | 'Expired' | 'Cancelled' };
const START: Inv[] = [
  { school: 'Bishop Cotton Girls School, Bengaluru', email: 'principal@bcgs.edu.in', sent: '7 Dec', status: 'Opened' },
  { school: 'DAV Public School, Chennai', email: 'dav.chennai@davps.in', sent: '5 Dec', status: 'Sent' },
  { school: 'Delhi Public School, Bengaluru East', email: 'principal@dpsbe.edu.in', sent: '1 Dec', status: 'Registered' },
  { school: 'National Public School, Indiranagar', email: 'office@npsin.edu.in', sent: '1 Dec', status: 'Registered' },
  { school: 'Kendriya Vidyalaya, Hebbal', email: 'kvhebbal@kvs.gov.in', sent: '28 Nov', status: 'Registered' },
  { school: 'Ryan International, Whitefield', email: 'ryanwf@ryan.edu.in', sent: '20 Nov', status: 'Expired' },
];
const pin = () => { const n = String(100000 + Math.floor(Math.random() * 900000)); return n.slice(0, 3) + ' ' + n.slice(3); };
const cls = (s: Inv['status']) => s === 'Registered' ? 'yes' : s === 'Expired' || s === 'Cancelled' ? 'abs' : s === 'Opened' ? 'book' : '';

export default function Invites({ head, lead, find }: HeadProps & { find?: boolean } = {}) {
  const [list, setList] = useState(START);
  const [q, setQ] = useState(''), [st, setSt] = useState<'All' | Inv['status']>('All');
  const STAT: Inv['status'][] = ['Sent', 'Opened', 'Registered', 'Expired'];
  const count = (x: Inv['status']) => list.filter(i => i.status === x).length;
  const seen = list.map((x, i) => ({ x, i })).filter(({ x }) => (st === 'All' || x.status === st) && (!q.trim() || (x.school + ' ' + x.email).toLowerCase().includes(q.trim().toLowerCase())));
  const [f, setF] = useState({ school: '', name: '', email: '', phone: '' });
  const [shown, setShown] = useState<{ email: string; pin: string } | null>(null), [err, setErr] = useState('');
  const send = () => {
    if (!f.school.trim() || !f.name.trim()) return setErr('Please type the school and the principal’s name.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please check the email address.');
    setErr(''); const p = pin();
    setList([{ school: f.school.trim(), email: f.email.trim(), sent: '9 Dec', status: 'Sent' }, ...list]);
    setShown({ email: f.email.trim(), pin: p }); setF({ school: '', name: '', email: '', phone: '' });
  };
  const resend = (i: number) => { const p = pin(); setList(list.map((x, k) => k === i ? { ...x, sent: '9 Dec', status: 'Sent' } : x)); setShown({ email: list[i].email, pin: p }); };
  const cancel = (i: number) => { setList(list.map((x, k) => k === i ? { ...x, status: 'Cancelled' } : x)); setShown(null); };
  const box = (k: keyof typeof f, label: string, ph: string, type = 'text') => (
    <div><label htmlFor={'i-' + k}>{label}</label><input id={'i-' + k} type={type} value={f[k]} placeholder={ph} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>);
  return (
    <>
      {head || <h2>Invite a <em>principal</em></h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">The principal gets an email with the registration link and a 6-digit PIN. Without that PIN, Register your school will not go through.</p>}
      <div className="box" style={{ padding: '12px 16px 14px' }}>
        <h4>New invite</h4>
        <div className="invform">
          {box('school', 'School name', 'e.g. St. Joseph’s School, Mangaluru')}
          {box('name', 'Principal name', 'e.g. Mrs. M. Fernandes')}
          {box('email', 'Principal email', 'name@school.edu.in', 'email')}
          {box('phone', 'Phone (optional)', '+91')}
          <button className="btn gold" onClick={send}>Send invite</button>
        </div>
        {err && <p className="amsg warn">{err}</p>}
        {shown && <div className="pinshow slidein">Invite sent to <b style={{ font: 'inherit', letterSpacing: 0, color: 'var(--ivory)', margin: 0 }}>{shown.email}</b>. PIN:<b>{shown.pin}</b><span style={{ color: 'var(--soft)', fontSize: 13.5 }}>Read it out if they phone. It is shown only now.</span></div>}
      </div>
      <div className="box" style={{ marginTop: 14 }}>
        {find ? <div className="invbar">
          <h4>Invites</h4>
          <input className="invfind" type="search" value={q} placeholder="Find a school or email" aria-label="Find a school" onChange={e => setQ(e.target.value)} />
          <div className="invchips" role="group" aria-label="Filter by status">
            {(['All', ...STAT] as const).map(x => <button key={x} className={'invchip' + (st === x ? ' on' : '')} onClick={() => setSt(x)}>{x} <b>{x === 'All' ? list.length : count(x)}</b></button>)}
          </div>
        </div> : <h4>Invites</h4>}
        <div className="listbox invlist" style={{ height: shown ? 'calc(100vh - 446px)' : 'calc(100vh - 392px)', minHeight: 150, boxShadow: 'none', background: 'none' }}>
          <table className="tbl sm">
            <thead><tr><th>School</th><th>Email</th><th>Sent</th><th>Status{find && st !== 'All' ? <b className="stn"> {seen.length}</b> : null}</th><th></th></tr></thead>
            <tbody>{(find ? seen : list.map((x, i) => ({ x, i }))).map(({ x, i }) => (
              <tr key={x.school + x.sent} className={i === 0 && shown ? 'slidein' : undefined}>
                <td>{x.school}</td><td>{x.email}</td><td>{x.sent}</td><td><span className={'pill ' + cls(x.status)}>{x.status}</span></td>
                <td style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{x.status !== 'Registered' && <>
                  <button className="mini2" onClick={() => resend(i)}>Resend</button>{' '}
                  {x.status !== 'Cancelled' && x.status !== 'Expired' && <button className="mini2" onClick={() => cancel(i)}>Cancel</button>}</>}</td>
              </tr>))}{find && seen.length === 0 && <tr><td colSpan={5} style={{ color: 'var(--soft)' }}>No school matches.</td></tr>}</tbody>
          </table>
        </div>
      </div>
      <p style={{ margin: '8px 0 0', fontSize: 12.5, color: '#8d93b5' }}>One PIN per school. It works once, only with the email it was sent to, and expires after 14 days. Resend makes a new PIN; the old one stops working.</p>
    </>
  );
}
