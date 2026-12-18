'use client';
/* T40b Generate Your Password (7D, 12-18): its own page. The principal adds the teacher (PRIN-23); SVAI emails a
   6-character code (works 7 days, once). The teacher uses it to generate a password, then goes back to T40 Log In. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Arrow from '@/components/Arrow';
const PWOK = (p: string) => p.length >= 8 && /[A-Z]/.test(p) && /[^A-Za-z0-9]/.test(p);

export default function TeacherPassword() {
  const router = useRouter();
  const [email, setEmail] = useState(''), [code, setCode] = useState(''), [pw, setPw] = useState(''), [pw2, setPw2] = useState('');
  const [show, setShow] = useState(false), [agree, setAgree] = useState(false), [msg, setMsg] = useState(''), [shake, setShake] = useState(0);
  const wrong = (m: string) => { setMsg(m); setShake(x => x + 1); };
  const make = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return wrong('Please type the email your principal used.');
    if (code.trim().length !== 6) return wrong('The code has 6 letters and numbers. It is in the email from SVAI.');
    if (!PWOK(pw)) return wrong('Password: at least 8 characters, 1 capital letter and 1 symbol.');
    if (pw !== pw2) return wrong('The two passwords are not the same.');
    if (!agree) return wrong('Please tick that you agree to the Privacy and Terms.');
    try { sessionStorage.setItem('teachPwMade', '1'); } catch {}
    router.push('/teacher/login');
  };
  const box = (v: string, set: (x: string) => void, label: string) => (
    <label className="f"><span>{label}</span><span className="pw"><input type={show ? 'text' : 'password'} value={v} onChange={e => set(e.target.value)} autoComplete="new-password" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></span></label>
  );
  return (
    <div className={'fcard roll small login tlogin' + (shake ? ' shake' + (shake % 2) : '')}>
      <form onSubmit={make} noValidate>
        <p className="tintro">Use the 6-character code from the SVAI email. It works once, for 7 days.</p>
        <div className="tgrid">
          <label className="f"><span>Email (the one your principal used)</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="teacher@school.edu.in" autoComplete="username" autoFocus /></label>
          <label className="f"><span>Code from the email</span><input className="tcode" value={code} maxLength={6} onChange={e => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} placeholder="e.g. 7KQ2MD" /></label>
          {box(pw, setPw, 'New password')}
          {box(pw2, setPw2, 'Type it again')}
        </div>
        <p className="trule">8 characters or more, with 1 capital letter and 1 symbol. Your email is your user name.</p>
        <label className="tagree"><input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} /> I agree to the <Link href="/privacy">Privacy and Terms</Link>.</label>
        <p className="fmsg" role="alert">{msg}</p>
        <button className="btn gold wide" type="submit">Generate my password <Arrow /></button>
        <p className="lrow"><Link href="/teacher/login" className="plain">Back to log in</Link> &middot; Code not working? Ask your principal to press Resend.</p>
      </form>
    </div>
  );
}
