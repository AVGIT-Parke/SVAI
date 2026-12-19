'use client';
/* Private "Message SVAI" inside a logged-in area. The sender is stamped automatically
   (name, role, school, room), so SVAI knows exactly who wrote. Draft: nothing is sent yet. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';

export default function MessageSVAI({ from, back, topics }: { from: [string, string][]; back: string; topics: string[] }) {
  const [msg, setMsg] = useState(''), [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    if (!f.get('message')) return setMsg('Please write your message.');
    setMsg(''); setSent(true);
  };
  return (
    <div className="reg">
      <div>
        <h2>Message <em>SVAI</em></h2>
        <p className="lead">Your message goes straight to the SVAI team, marked with your name and school. No need to type who you are. We reply by email, usually within one working day.</p>
        <div className="stamp" aria-label="Sent from">
          <h4>Sent from</h4>
          {from.map(([k, v]) => <p key={k}><span>{k}</span>{v}</p>)}
        </div>
      </div>
      <div className={'fcard' + (sent ? ' sent' : '')}>
        <form onSubmit={submit} noValidate>
          <div className="fgrid">
            <label className="f w"><span>About</span><select name="topic" defaultValue={topics[0]}>{topics.map(t => <option key={t}>{t}</option>)}</select></label>
            <label className="f w"><span>Message</span><textarea name="message" placeholder="How can we help?" style={{ height: 170 }} /></label>
          </div>
          <div className="factions">
            <span className="fmsg" role="alert">{msg}</span>
            <button className="btn gold" type="submit">Send to SVAI <Arrow /></button>
          </div>
        </form>
        <div className="done" role="status">
          <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
          <h3>Sent</h3>
          <p>Thank you. SVAI will reply by email.</p>
          <p style={{ marginTop: 22 }}><Link className="btn line small" href={back}>Back to my dashboard</Link></p>
        </div>
      </div>
    </div>
  );
}
