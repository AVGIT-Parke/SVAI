'use client';
/* SVAI-11d Messages: one inbox for the Contact form (SV-02), Message SVAI from principals (PRIN-28) and teachers (TEACH-43). */
import { useState } from 'react';
import type { HeadProps } from '@/components/adminc/CHead';
type M = { from: string; kind: 'Contact form' | 'Principal' | 'Teacher'; subject: string; when: string; text: string; done: boolean };
const START: M[] = [
  { from: 'Mr. K. Reddy, Sri Chaitanya School', kind: 'Principal', subject: 'Students list: upload problem', when: '11 Dec, 6:20 PM', text: 'Our class 11 list will not upload. It says row 3 has no badge number, but it does. Can you look?', done: false },
  { from: 'Ms. R. Menon, National Public School', kind: 'Principal', subject: 'Can we add a fifth session?', when: '11 Dec, 2:05 PM', text: 'We have 210 students and only 40 computers. Can we add a session on 21 January afternoon?', done: false },
  { from: 'Anand Kulkarni (parent)', kind: 'Contact form', subject: 'Is my son’s school taking part?', when: '10 Dec, 8:44 PM', text: 'My son studies at Ryan International, Whitefield. Is his school part of the AI certificate this year?', done: false },
  { from: 'Mr. Ravi Kumar, Delhi Public School', kind: 'Teacher', subject: 'Sign-up code expired', when: '9 Dec, 10:12 AM', text: 'My sign-up code says expired. The principal sent it last week.', done: true },
];
export default function Messages({ head, lead }: HeadProps = {}) {
  const [list, setList] = useState(START), [open, setOpen] = useState(0), [reply, setReply] = useState(''), [msg, setMsg] = useState('');
  const m = list[open];
  return (
    <>
      {head || <h2>Messages</h2>}
      {lead ? <p className="welcome">{lead}</p> : <p className="welcome">One inbox: the public Contact form, and Message SVAI from principals and teachers. Each sender is stamped automatically.</p>}
      <div className="cols2" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)' }}>
        <div className="box inbox">
          {list.map((x, i) => <button key={x.subject} className={'regrow' + (i === open ? ' on' : '') + (x.done ? ' done2' : '')} onClick={() => { setOpen(i); setReply(''); setMsg(''); }}>
            <b>{!x.done && <span className="newdot" />}{x.subject}</b><small>{x.kind} · {x.from.split(',')[0]} · {x.when}</small></button>)}
        </div>
        <div className="box">
          <h4>{m.subject}</h4>
          <p style={{ margin: '0 0 4px', fontSize: 13, color: '#8d93b5' }}>{m.kind} · {m.from} · {m.when}</p>
          <p style={{ margin: '0 0 10px', fontSize: 15 }}>{m.text}</p>
          <textarea className="replybox" value={reply} onChange={e => setReply(e.target.value)} placeholder="Type your reply. It goes to their email and shows in their Message SVAI page." />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button className="btn gold mini" disabled={!reply.trim()} onClick={() => { setList(list.map((x, i) => i === open ? { ...x, done: true } : x)); setMsg('Reply sent to ' + m.from.split(',')[0] + '.'); setReply(''); }}>Send reply</button>
            <button className="btn line mini" onClick={() => setList(list.map((x, i) => i === open ? { ...x, done: !x.done } : x))}>{m.done ? 'Mark as new' : 'Mark done'}</button>
          </div>
          <p className="amsg" role="status">{msg}</p>
        </div>
      </div>
    </>
  );
}
