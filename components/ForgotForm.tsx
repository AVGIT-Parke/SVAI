'use client';
/* SV-04 Forgot password, 4 screens in one card: SV-04a email, 04b check your email, 04c new password (opened from the email link), 04d saved. Draft: nothing is sent yet. The real site emails a one-time link (30 minutes) and ends other log ins after a reset. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';

export default function ForgotForm() {
  const [step, setStep] = useState(0); // 0 email, 1 link sent, 2 new password, 3 saved
  const [msg, setMsg] = useState(''), [pw, setPw] = useState(''), [pw2, setPw2] = useState(''), [show, setShow] = useState(false);
  const rules = [
    { ok: pw.length >= 8, t: '8 characters or more' },
    { ok: /[A-Z]/.test(pw), t: '1 capital letter' },
    { ok: /[^A-Za-z0-9]/.test(pw), t: '1 symbol, like ! @ # $' },
  ];
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const em = String(new FormData(e.currentTarget).get('email') || '').trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) return setMsg('Please enter a correct email address.');
    setMsg(''); setStep(1);
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (rules.some(r => !r.ok)) return setMsg('Your password needs all three things on the list.');
    if (pw !== pw2) return setMsg('The two passwords are not the same.');
    setMsg(''); setStep(3);
  };
  return (
    <div className="fcard roll small login" key={step}>
      {step === 0 && (
        <form onSubmit={send} noValidate>
          <h3 className="sthead">Forgot your password?<small>For principals, teachers and SVAI staff. Type the email you log in with and we will email you a link.</small></h3>
          <label className="f"><span>Email</span><input name="email" type="email" placeholder="principal@school.edu.in" autoComplete="email" /></label>
          <div className="factions">
            <Link className="plain" href="/login">Back to log in</Link>
            <span className="fmsg" role="alert">{msg}</span>
            <button className="btn gold" type="submit">Send link <Arrow /></button>
          </div>
          <p className="lstudent">Students: your teacher resets a lost PIN.</p>
        </form>
      )}
      {step === 1 && (
        <div className="done on" role="status">
          <div className="seal"><svg viewBox="0 0 24 24"><path d="M4 7h16v10H4z M4 7l8 6 8-6" /></svg></div>
          <h3>Check your email</h3>
          <p>If that email is registered, a reset link is on its way. It works once, for 30 minutes.</p>
          <p className="demo-note">Draft preview: <button className="plain" onClick={() => setStep(2)}>open the email link</button></p>
        </div>
      )}
      {step === 2 && (
        <form onSubmit={save} noValidate>
          <h3 className="sthead">Make a new password<small>Then log in with it.</small></h3>
          <label className="f"><span>New password</span><span className="pw"><input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} autoComplete="new-password" /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
          <ul className="pwrules">{rules.map(r => <li key={r.t} className={r.ok ? 'ok' : ''}>{r.t}</li>)}</ul>
          <label className="f"><span>Type it again</span><input type={show ? 'text' : 'password'} value={pw2} onChange={e => setPw2(e.target.value)} autoComplete="new-password" /></label>
          <div className="factions">
            <Link className="plain" href="/login">Back to log in</Link>
            <span className="fmsg" role="alert">{msg}</span>
            <button className="btn gold" type="submit">Save <Arrow /></button>
          </div>
        </form>
      )}
      {step === 3 && (
        <div className="done on" role="status">
          <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
          <h3>Password saved</h3>
          <p>Please log in with your new password. We also sent you an email: &ldquo;Your password was changed&rdquo;.</p>
          <p style={{ marginTop: 22 }}><Link className="btn gold" href="/login">Back to log in <Arrow /></Link></p>
        </div>
      )}
    </div>
  );
}
