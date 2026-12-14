'use client';
/* SVAI-11c Invoices and payments: SVAI sets each school's price per student (it feeds the principal's PRIN-25 SVAI Payment page),
   sends the invoice with a payment link, and logs the money when it arrives. On screen only. */
import { useState } from 'react';
import { SCHOOLS } from '@/lib/adminSample';
import type { HeadProps } from '@/components/adminc/CHead';
type Row = { id: string; name: string; students: number; price: number | ''; sent: string; link: string; paid: string; late?: boolean; due?: string; rem?: string };
const START: Row[] = SCHOOLS.map(s => ({ id: s.id, name: s.name.split(',')[0], students: s.students, price: s.id === 'scm' ? '' : s.id === 'kvh' ? 4000 : 4250, sent: s.sent, link: s.sent ? 'eximpe.link/' + s.id : '', paid: s.paid, late: s.late, due: s.paid || !s.sent ? '' : s.late ? '2026-12-10' : '2027-01-05' }));
const rs = (n: number) => '₹' + n.toLocaleString('en-IN');
const TODAY = '2026-12-13'; /* sample 'today' */
const dot = (r: Row, f?: boolean) => r.paid ? 'green' : !r.sent ? 'grey' : (f ? !!r.due && r.due <= TODAY : r.late) ? 'red' : 'yellow';
export default function Payments({ head, lead, find }: HeadProps & { find?: boolean } = {}) {
  const [q, setQ] = useState('');
  const [rows, setRows] = useState(START), [ask, setAsk] = useState<number | null>(null), [msg, setMsg] = useState('');
  const up = (i: number, p: Partial<Row>) => setRows(rows.map((r, k) => k === i ? { ...r, ...p } : r));
  const total = rows.reduce((a, r) => a + (r.price ? r.price * r.students : 0), 0), got = rows.reduce((a, r) => a + (r.paid && r.price ? r.price * r.students : 0), 0);
  return (
    <>
      <div className="ahead">
        <div>{head || <h2>Invoices and <em>payments</em></h2>}{lead ? <p className="welcome">{lead}</p> : <p className="welcome">Set each school&rsquo;s price per student. It shows on that principal&rsquo;s SVAI Payment page. Send the invoice, then log the money when it arrives.</p>}</div>
        {find && <input className="invfind payfind" type="search" value={q} placeholder="Find a school" aria-label="Find a school" onChange={e => setQ(e.target.value)} />}
        <div className="sgcount"><b>{rs(got)}</b><span>paid of {rs(total)}</span></div>
      </div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 300px)' }}>
        <table className="tbl sm pay">
          <thead><tr><th>School</th><th>Students</th><th>Price per student</th><th>Total</th><th>Invoice</th>{!find && <th>Payment link</th>}<th>Paid</th>{find && <><th>Late / remind on</th><th>Reminder</th></>}</tr></thead>
          <tbody>{rows.map((r, i) => (
            <tr key={r.id} hidden={!!find && !!q.trim() && !r.name.toLowerCase().includes(q.trim().toLowerCase())}>
              <td><span className={'sdot ' + dot(r, find)} />{r.name}</td><td>{r.students}</td>
              <td><span className="rupee">₹<input type="number" value={r.price} placeholder="set" disabled={!!r.sent} onChange={e => up(i, { price: e.target.value === '' ? '' : +e.target.value })} aria-label={'Price per student for ' + r.name} /></span></td>
              <td>{r.price ? rs(r.price * r.students) : '—'}</td>
              <td>{r.sent ? r.sent : <button className="mini2" disabled={!r.price} style={r.price ? undefined : { opacity: .4 }} onClick={() => { up(i, { sent: '12 Dec', link: 'eximpe.link/' + r.id }); setMsg(`Invoice for ${rs((r.price || 0) * r.students)} emailed to ${r.name}, with the payment link.`); }}>Send invoice</button>}</td>
              {!find && <td style={{ color: 'var(--soft)' }}>{r.link || '—'}</td>}
              <td>{r.paid ? <span style={{ color: '#9fe0b2' }}>{r.paid}</span> : r.sent ? <button className="mini2" onClick={() => setAsk(i)}>Mark paid</button> : '—'}</td>
              {find && <>
                <td>{r.sent && !r.paid ? <input className="duedate" type="date" value={r.due || ''} onChange={e => up(i, { due: e.target.value })} aria-label={'Late or reminder date for ' + r.name} /> : '—'}</td>
                <td>{r.sent && !r.paid ? (r.rem ? <span style={{ color: 'var(--soft)' }}>{r.rem}</span> : <button className="mini2 remind" onClick={() => { up(i, { rem: 'Sent 13 Dec' }); setMsg(`Payment reminder emailed to ${r.name}, with the payment link.`); }}>Send reminder</button>) : '—'}</td>
              </>}
            </tr>))}</tbody>
        </table>
      </div>
      <div className="lgd"><span><span className="sdot green" />Paid</span><span><span className="sdot yellow" />Invoice sent, not paid</span><span><span className="sdot red" />{find ? 'Not paid, reminder date reached' : 'Not paid, 5 Jan near or past'}</span><span><span className="sdot grey" />No invoice yet</span></div>
      {ask !== null && <div className="pinshow slidein" style={{ fontSize: 14 }}>Log payment of <b style={{ font: 'inherit', letterSpacing: 0, color: 'var(--ivory)', margin: 0 }}>{rs((rows[ask].price || 0) * rows[ask].students)}</b> from {rows[ask].name}? Your name is recorded with it.
        <span style={{ display: 'inline-flex', gap: 8, marginLeft: 12 }}><button className="btn gold mini" onClick={() => { up(ask, { paid: '12 Dec' }); setMsg(`Payment logged. Test slots for ${rows[ask].name} are now confirmed.`); setAsk(null); }}>Yes, log it</button><button className="btn line mini" onClick={() => setAsk(null)}>Not yet</button></span></div>}
      <p className="amsg" role="status">{msg || (find ? 'Price is locked once the invoice is sent. On each school\u2019s reminder date the site emails a payment reminder by itself, unless it is paid.' : 'Price is locked once the invoice is sent. Late payment after 5 Jan: you decide school by school; nothing locks by itself.')}</p>
    </>
  );
}
