'use client';
/* SVAI-11g (Version C) Email history: per school, every email the site sent and every reply or message that came back,
   in date order. This is the main record; a copy of each reply can also go to William's Gmail. Sample data. */
import { useState } from 'react';
import { SCHOOLS } from '@/lib/adminSample';
import type { HeadProps } from '@/components/adminc/CHead';
type M = { d: string; dir: 'out' | 'in'; kind: string; subj: string; body: string };
const H: Record<string, M[]> = {
  aps: [
    { d: '20 Nov', dir: 'out', kind: 'Invitation', subj: 'Your invitation to the Silicon Valley AI test', body: 'Registration link and PIN 482913 sent to apspune@aps.edu.in.' },
    { d: '22 Nov', dir: 'out', kind: 'Welcome', subj: 'Army Public School is approved', body: 'Welcome email: log in and start Step 1, School numbers and test dates.' },
    { d: '28 Nov', dir: 'out', kind: 'Invoice', subj: 'SVAI invoice for 150 students: ₹6,37,500', body: 'Invoice with payment link, pay by 5 Jan.' },
    { d: '9 Dec', dir: 'out', kind: 'Payment reminder', subj: 'Reminder: SVAI payment due 5 Jan', body: 'Gentle reminder with the same payment link.' },
    { d: '10 Dec', dir: 'in', kind: 'Reply', subj: 'Re: Reminder: SVAI payment due 5 Jan', body: 'Col. Singh: our accounts office will pay after the board meeting on 18 Dec.' },
    { d: '11 Dec', dir: 'out', kind: 'Reply', subj: 'Re: Reminder: SVAI payment due 5 Jan', body: 'Thank you, that is fine. Testing stays booked for 11 Jan.' },
  ],
  dps: [
    { d: '1 Dec', dir: 'out', kind: 'Invitation', subj: 'Your invitation to the Silicon Valley AI test', body: 'Registration link and PIN sent.' },
    { d: '2 Dec', dir: 'out', kind: 'Welcome', subj: 'Delhi Public School is approved', body: 'Welcome email.' },
    { d: '8 Dec', dir: 'out', kind: 'Invoice', subj: 'SVAI invoice for 186 students: ₹7,90,500', body: 'Invoice with payment link.' },
    { d: '11 Dec', dir: 'in', kind: 'Message SVAI', subj: 'Students list: upload problem', body: 'Dr. Rao (PRIN-28): row 3 has no badge number but it does. Can you look?' },
  ],
  kvh: [
    { d: '28 Nov', dir: 'out', kind: 'Invitation', subj: 'Your invitation to the Silicon Valley AI test', body: 'Registration link and PIN sent.' },
    { d: '6 Dec', dir: 'out', kind: 'Invoice', subj: 'SVAI invoice for 85 students: ₹3,40,000', body: 'Invoice with payment link.' },
    { d: '10 Dec', dir: 'out', kind: 'Payment received', subj: 'Payment received, thank you', body: 'Receipt EXP-20419.' },
    { d: '13 Jan', dir: 'out', kind: 'Thank you', subj: 'Thank you for hosting the SVAI test', body: '79 students took part; results within 24 hours.' },
  ],
  nps: [{ d: '1 Dec', dir: 'out', kind: 'Invitation', subj: 'Your invitation to the Silicon Valley AI test', body: 'Registration link and PIN sent.' }],
  scm: [
    { d: '4 Dec', dir: 'out', kind: 'Invitation', subj: 'Your invitation to the Silicon Valley AI test', body: 'Registration link and PIN sent.' },
    { d: '7 Dec', dir: 'in', kind: 'Contact form', subj: 'Can we add a fifth session?', body: 'Mr. Reddy asked through the Contact page.' },
  ],
};
export default function EmailHistory({ head, lead }: HeadProps = {}) {
  const [sid, setSid] = useState('aps'), [f, setF] = useState<'all' | 'out' | 'in'>('all'), [open, setOpen] = useState(4);
  const list = (H[sid] || []).filter(m => f === 'all' || m.dir === f);
  return (
    <>
      {head || <h2>Email <em>history</em></h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">Every email the site sent to a school, and every reply or message back, in date order. Your record, so nothing gets lost in Gmail.</p>}
      <div className="ehist">
        <div className="box elist">
          <h4>Schools</h4>
          {SCHOOLS.map(s => { const n = (H[s.id] || []).filter(m => m.dir === 'in').length; return (
            <button key={s.id} className={'eschool' + (s.id === sid ? ' on' : '')} onClick={() => { setSid(s.id); setOpen(-1); }}>{s.name.split(',')[0]}<small>{(H[s.id] || []).length} emails{n ? ` · ${n} in` : ''}</small></button>); })}
        </div>
        <div className="box">
          <div className="efilt">{(['all', 'out', 'in'] as const).map(k => <button key={k} className={'mini2' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{k === 'all' ? 'All' : k === 'out' ? 'Sent by SVAI' : 'From the school'}</button>)}</div>
          <ol className="etime">{list.map((m, i) => (
            <li key={i} className={m.dir} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="ed">{m.d}</span><span className="ek">{m.dir === 'out' ? '→ ' : '← '}{m.kind}</span><b>{m.subj}</b>
              {open === i && <p>{m.body}</p>}
            </li>))}</ol>
          <p className="amsg" style={{ margin: '6px 0 0' }}>Sent from admin@siliconvalleyai.tech. Replies come back here, and a copy goes to your Gmail.</p>
        </div>
      </div>
    </>
  );
}
