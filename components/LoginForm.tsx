'use client';
/* SV-03 Log In (staff only: SVAI, principals, teachers). Draft: no back end yet.
   Step 1 email + password; Step 2 the 6-digit code (SVAI and principals); then each person goes to their own dashboard.
   Draft sample: any email with "svai" goes to SVAI-10, with "teacher" to TEACH-40 (no code), anything else to PRIN-20. */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import Arrow from './Arrow';

export default function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0 email+password, 1 code
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [show, setShow] = useState(false);
  const [msg, setMsg] = useState(''), [note, setNote] = useState(''), [shake, setShake] = useState(0), [tries, setTries] = useState(0);
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const dest = (em: string) => /svai/i.test(em) ? '/svai' : /teacher/i.test(em) ? '/teacher' : '/principal';
  const wrong = (m: string) => { setMsg(m); setShake(s => s + 1); };

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (tries >= 5) return wrong('Too many tries. Please wait 15 minutes.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim()) || pw.length < 8) { setTries(t => t + 1); return wrong('Email or password is not right.'); }
    setMsg('');
    if (dest(email) === '/teacher') return router.push('/teacher'); // teachers: no code (see spec question)
    setStep(1); setTimeout(() => boxes.current[0]?.focus(), 50);
  };
  const digit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1); const n = [...code]; n[i] = d; setCode(n);
    if (d && boxes.current[i + 1]) boxes.current[i + 1]!.focus();
  };
  const back = (i: number, e: React.KeyboardEvent) => { if (e.key === 'Backspace' && !code[i] && i > 0) boxes.current[i - 1]?.focus(); };
  const paste = (e: React.ClipboardEvent) => {
    const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6); if (!d) return;
    e.preventDefault(); setCode([...d.padEnd(6, ' ')].map(c => c.trim()));
  };
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.some(c => !c)) return wrong('Please type all 6 numbers of the code.');
    setMsg(''); router.push(dest(email));
  };

  return (
    <div className={'fcard roll small login' + (shake ? ' shake' + (shake % 2) : '')} key={step}>
      {step === 0 && (
        <form onSubmit={login} noValidate>
          <h3 className="sthead">Staff log in<small>For SVAI, principals and teachers.</small></h3>
          <label className="f"><span>Email</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="principal@school.edu.in" autoComplete="username" /></label>
          <label className="f"><span>Password</span><span className="pw"><input type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button></span></label>
          <p className="fmsg" role="alert">{msg}</p>
          <button className="btn gold wide" type="submit">Log in <Arrow /></button>
          <p className="lrow"><Link className="plain" href="/forgot-password">Forgot password?</Link></p>
          <p className="lstudent">Student? Tests start from the SVAI Test icon on your school computer.</p>
        </form>
      )}
      {step === 1 && (
        <form onSubmit={check} noValidate>
          <h3 className="sthead">Enter the code we sent you<small>We sent a 6-digit code to {email}. It works for 10 minutes.</small></h3>
          <div className="pin big" onPaste={paste}>{code.map((v, i) => (
            <input key={i} ref={el => { boxes.current[i] = el; }} maxLength={2} inputMode="numeric" aria-label={'Code number ' + (i + 1)} value={v} onChange={e => digit(i, e.target.value)} onKeyDown={e => back(i, e)} />
          ))}</div>
          <p className="fmsg" role="alert">{msg}</p>
          <button className="btn gold wide" type="submit">Log in <Arrow /></button>
          <div className="lagain">
            <button type="button" className="again" onClick={() => setNote('A new code is on its way to your email.')}>Send code again</button>
            <button type="button" className="again" onClick={() => setNote('Thank you. SVAI will phone you with your code.')}>Didn&rsquo;t get it? Ask SVAI to call</button>
          </div>
          {note && <p className="codenote" role="status">{note}</p>}
          <p className="lrow"><button type="button" className="plain" onClick={() => { setStep(0); setCode(['', '', '', '', '', '']); setNote(''); setMsg(''); }}>Back</button></p>
        </form>
      )}
    </div>
  );
}
