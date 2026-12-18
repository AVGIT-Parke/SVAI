'use client';
/* T40 Teacher Log In (7D; split 12-18 at William's request): email + password only. First-time teachers go to
   T40b Generate Your Password (/teacher/password), then come back here to log in. Draft: nothing is checked. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Arrow from '@/components/Arrow';


export default function TeacherLogin() {
  const router = useRouter();
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [show, setShow] = useState(false);
  const [msg, setMsg] = useState(''), [shake, setShake] = useState(0), [made, setMade] = useState(false);
  useEffect(() => { try { if (sessionStorage.getItem('teachPwMade') === '1') { setMade(true); sessionStorage.removeItem('teachPwMade'); } } catch {} }, []);
  const wrong = (m: string) => { setMsg(m); setShake(x => x + 1); };
  const login = (e: React.FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email.trim()) || pw.length < 8) return wrong('Email or password is not right.'); router.push('/teacher'); };
  return (
    <div className={'fcard roll small login tlogin' + (shake ? ' shake' + (shake % 2) : '')}>
      <form onSubmit={login} noValidate>
        {made && <p className="tmade">Your password is made. Log in now with your email and new password.</p>}
        <label className="f"><span>Email</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="teacher@school.edu.in" autoComplete="username" autoFocus /></label>
        <label className="f"><span>Password</span><span className="pw"><input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></span></label>
        <p className="fmsg" role="alert">{msg}</p>
        <button className="btn gold wide" type="submit">Log in <Arrow /></button>
        <p className="lrow"><Link href="/forgot-password" className="plain">Forgot password?</Link></p>
        <div className="lstudent tfirst">First time here? Your principal added you, and SVAI emailed you a code.
          <Link className="btn line mini" href="/teacher/password">Use your code to generate your password <Arrow /></Link></div>
      </form>
    </div>
  );
}
