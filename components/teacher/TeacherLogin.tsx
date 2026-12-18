'use client';
/* TEACH-40 Teacher Log In (7D, 12-17). Sub-screens: 40a Log in (public), 40b First-time sign-up with the code
   the principal's list emails (PRIN-23, works 7 days) (public), 40c Signed up (private). Draft: nothing is checked. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Arrow from '@/components/Arrow';

type S = 'a' | 'b' | 'c';
const PWOK = (p: string) => p.length >= 8 && /[A-Z]/.test(p) && /[^A-Za-z0-9]/.test(p);

export default function TeacherLogin() {
  const router = useRouter();
  const [s, setS] = useState<S>('a');
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [pw2, setPw2] = useState(''), [code, setCode] = useState('');
  const [show, setShow] = useState(false), [agree, setAgree] = useState(false), [msg, setMsg] = useState(''), [shake, setShake] = useState(0);
  useEffect(() => { dispatchEvent(new CustomEvent('teachsub', { detail: s })); }, [s]);
  useEffect(() => () => { dispatchEvent(new CustomEvent('teachsub', { detail: '' })); }, []);
  const wrong = (m: string) => { setMsg(m); setShake(x => x + 1); };
  const go = (n: S) => { setS(n); setMsg(''); setPw(''); setPw2(''); };
  const emailOk = /^\S+@\S+\.\S+$/.test(email.trim());

  const login = (e: React.FormEvent) => { e.preventDefault(); if (!emailOk || pw.length < 8) return wrong('Email or password is not right.'); router.push('/teacher'); };
  const signup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOk) return wrong('Please type the email your principal used.');
    if (code.trim().length !== 6) return wrong('The sign-up code has 6 letters and numbers. It is in the email from SVAI.');
    if (!PWOK(pw)) return wrong('Password: at least 8 characters, 1 capital letter and 1 symbol.');
    if (pw !== pw2) return wrong('The two passwords are not the same.');
    if (!agree) return wrong('Please tick that you agree to the Privacy and Terms.');
    go('c');
  };
  const pwBox = (v: string, set: (x: string) => void, label: string, ac: string) => (
    <label className="f"><span>{label}</span><span className="pw"><input type={show ? 'text' : 'password'} value={v} onChange={e => set(e.target.value)} autoComplete={ac} /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></span></label>
  );

  return (
    <div className={'fcard roll small login tlogin' + (shake ? ' shake' + (shake % 2) : '')} key={s}>
      {s === 'a' && (
        <form onSubmit={login} noValidate>
          <h3 className="sthead">Welcome back<small>Log in to see your test rooms.</small></h3>
          <label className="f"><span>Email</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="teacher@school.edu.in" autoComplete="username" autoFocus /></label>
          {pwBox(pw, setPw, 'Password', 'current-password')}
          <p className="fmsg" role="alert">{msg}</p>
          <button className="btn gold wide" type="submit">Log in <Arrow /></button>
          <p className="lrow"><Link href="/forgot-password" className="plain">Forgot password?</Link></p>
          <div className="lstudent tfirst">First time here? Your principal added you, and SVAI emailed you a sign-up code.
            <button type="button" className="btn line mini" onClick={() => go('b')}>Sign up with my code <Arrow /></button></div>
        </form>
      )}
      {s === 'b' && (
        <form onSubmit={signup} noValidate>
          <h3 className="sthead">First-time sign-up<small>Use the 6-character code from the SVAI email. It works for 7 days.</small></h3>
          <div className="tgrid">
            <label className="f"><span>Email (the one your principal used)</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="teacher@school.edu.in" autoComplete="username" autoFocus /></label>
            <label className="f"><span>Sign-up code</span><input className="tcode" value={code} maxLength={6} onChange={e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="e.g. 7KQ2MD" /></label>
            {pwBox(pw, setPw, 'New password', 'new-password')}
            {pwBox(pw2, setPw2, 'Type it again', 'new-password')}
          </div>
          <p className="trule">8 characters or more, with 1 capital letter and 1 symbol. Your email is your user name.</p>
          <label className="tagree"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} /> I agree to the <Link href="/privacy">Privacy and Terms</Link>.</label>
          <p className="fmsg" role="alert">{msg}</p>
          <button className="btn gold wide" type="submit">Sign up <Arrow /></button>
          <p className="lrow"><button type="button" className="plain" onClick={() => go('a')}>Back to log in</button> &middot; Code not working? Ask your principal to press Resend.</p>
        </form>
      )}
      {s === 'c' && (
        <div className="tdone">
          <h3 className="sthead">You are signed up<small>Mr. Ravi Kumar &middot; Delhi Public School, Bengaluru East</small></h3>
          <p className="lnote">From now on, log in with your email and password. Your principal gives you your test sessions; they show on your dashboard.</p>
          <button className="btn gold wide" type="button" onClick={() => router.push('/teacher')}>Go to my dashboard <Arrow /></button>
        </div>
      )}
    </div>
  );
}
