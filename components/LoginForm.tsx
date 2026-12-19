'use client';
/* SV-03 Log In for everyone (decided 26-12-10): four boxes, then one sub-screen per person.
   SV-03a Principal -> PRIN-20, SV-03b Teacher -> TEACH-40, SV-03c Student -> STUD-30, SV-03d SVAI -> SVAI-10.
   Email + password only, no second-step code. Draft: nothing is checked yet. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Arrow from './Arrow';

type Who = 'principal' | 'teacher' | 'student' | 'svai';
const WHO: { k: Who; t: string; p: string; go: string; ph: string }[] = [
  { k: 'principal', t: 'Principal', p: 'Your school dashboard: students, test dates, payment, results.', go: '/principal', ph: 'principal@school.edu.in' },
  { k: 'teacher', t: 'Teacher', p: 'Your test rooms on test day.', go: '/teacher', ph: 'teacher@school.edu.in' },
  { k: 'student', t: 'Student', p: 'Your test, on a school computer.', go: '/student-login', ph: '' },
  { k: 'svai', t: 'SVAI', p: 'Silicon Valley AI staff.', go: '/svai', ph: 'name@siliconvalleyai.tech' },
];

export default function LoginForm() {
  const router = useRouter();
  const [who, setWho] = useState<Who | null>(null);
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [show, setShow] = useState(false);
  const [msg, setMsg] = useState(''), [shake, setShake] = useState(0), [tries, setTries] = useState(0);
  const w = WHO.find(x => x.k === who);
  useEffect(() => { document.querySelector('.clogin')?.classList.toggle('sub', !!who); }, [who]); // hide "Choose your box" on the sub-screens
  const wrong = (m: string) => { setMsg(m); setShake(s => s + 1); };
  const pick = (k: Who) => { setWho(k); setMsg(''); setEmail(''); setPw(''); };

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (tries >= 5) return wrong('Too many tries. Please wait 15 minutes.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || pw.length < 8) { setTries(t => t + 1); return wrong('Email or password is not right.'); }
    router.push(w!.go);
  };

  if (!w) return (
    <div className="lchoose roll" key="choose">
      {WHO.map(x => (
        <button key={x.k} type="button" onClick={() => pick(x.k)}>
          <h3>{x.t}</h3><p>{x.p}</p><span className="lgo">Log in <Arrow /></span>
        </button>
      ))}
    </div>
  );

  return (
    <div className={'fcard roll small login' + (shake ? ' shake' + (shake % 2) : '')} key={w.k}>
      {w.k === 'student' ? (
        <div>
          <h3 className="sthead">Student log in<small>Students take the SVAI test at school, on a school computer.</small></h3>
          <p className="lnote">On test day your teacher opens the SVAI Test. You type the school code, badge number and PIN from your school slip.</p>
          <button className="btn gold wide" type="button" onClick={() => router.push(w.go)}>Go to Student Test Log In <Arrow /></button>
          <p className="lrow"><button type="button" className="plain" onClick={() => setWho(null)}>Back</button></p>
        </div>
      ) : (
        <form onSubmit={login} noValidate>
          <h3 className="sthead">{w.t} log in<small>{w.p}</small></h3>
          <label className="f"><span>Email</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={w.ph} autoComplete="username" autoFocus /></label>
          <label className="f"><span>Password</span><span className="pw"><input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></span></label>
          <p className="fmsg" role="alert">{msg}</p>
          <button className="btn gold wide" type="submit">Log in <Arrow /></button>
          <p className="lrow"><button type="button" className="plain" onClick={() => setWho(null)}>Back</button><span className="lsep">·</span><Link className="plain" href="/forgot-password">Forgot password?</Link></p>
          <p className="demo-note">Draft preview: any email and an 8+ letter password work.</p>
        </form>
      )}
    </div>
  );
}
