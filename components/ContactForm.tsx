'use client';
/* SV-02 form. Draft: nothing is sent yet; the real site emails the SVAI business inbox. After Send: "Sent" for 2.5 s, then Home. */
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Arrow from './Arrow';

export default function ContactForm() {
  const router = useRouter();
  const [msg, setMsg] = useState(''), [sent, setSent] = useState(false);
  useEffect(() => { if (!sent) return; const t = setTimeout(() => router.push('/'), 2500); return () => clearTimeout(t); }, [sent, router]); // back to Home by itself
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    if (!f.get('name') || !f.get('email') || !f.get('message')) return setMsg('Please add your name, email and message.');
    if (!f.get('human')) return setMsg('Please tick "I am not a robot".');
    setMsg(''); setSent(true);
  };
  return (
    <div className={'fcard' + (sent ? ' sent' : '')}>
      <form onSubmit={submit} noValidate>
        <div className="fgrid">
          <label className="f"><span>Your name</span><input name="name" placeholder="Your full name" /></label>
          <label className="f"><span>Email address</span><input name="email" type="email" placeholder="you@example.com" /></label>
          <label className="f"><span>I am a</span><select name="role" defaultValue="Principal"><option>Principal</option><option>Teacher</option><option>Student</option><option>Parent</option><option>Other</option></select></label>
          <label className="f"><span>School name <small style={{ fontWeight: 400, color: '#8d93b5' }}>(optional)</small></span><input name="school" placeholder="Your school" /></label>
          <label className="f w"><span>Message</span><textarea name="message" placeholder="How can we help?" /></label>
        </div>
        <div className="factions">
          <label className="robot"><input type="checkbox" name="human" />I am not a robot</label>
          <span className="fmsg" role="alert">{msg}</span>
          <button className="btn gold" type="submit">Send <Arrow /></button>
        </div>
      </form>
      <div className="done" role="status">
        <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
        <h3>Sent</h3>
        <p>Thank you. SVAI will reply by email.</p>
        <p className="demo-note">Taking you back to Home&hellip;</p>
      </div>
    </div>
  );
}
