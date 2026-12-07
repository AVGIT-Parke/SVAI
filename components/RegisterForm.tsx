'use client';
/* SV-01 form. Draft: nothing is sent yet; the real site checks the PIN with SVAI and emails a code. */
import Link from 'next/link';
import { useRef, useState } from 'react';
import Arrow from './Arrow';

export default function RegisterForm() {
  const [pin, setPin] = useState(['4', '8', '2', '7', '1', '9']);
  const [show, setShow] = useState(false), [msg, setMsg] = useState(''), [sent, setSent] = useState(false);
  const pins = useRef<(HTMLInputElement | null)[]>([]), pw = useRef<HTMLInputElement>(null), agree = useRef<HTMLInputElement>(null);
  const setDigit = (i: number, v: string) => { const d = v.replace(/\D/g, '').slice(-1); const n = [...pin]; n[i] = d; setPin(n); if (d && pins.current[i + 1]) pins.current[i + 1]!.focus(); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.some(x => !x)) return setMsg('Please enter the 6-digit PIN from your invite email.');
    if ((pw.current?.value.length ?? 0) < 10) return setMsg('Please create a password of at least 10 characters.');
    if (!agree.current?.checked) return setMsg('Please tick that you agree to the Terms and Privacy Policy.');
    setMsg(''); setSent(true);
  };
  return (
    <div className={'fcard' + (sent ? ' sent' : '')}>
      <form onSubmit={submit} noValidate>
        <div className="pinrow">
          <div className="f"><span>Registration PIN <span className="hi">पंजीकरण पिन</span></span>
            <div className="pin">{pin.map((v, i) => <input key={i} ref={el => { pins.current[i] = el; }} maxLength={2} inputMode="numeric" aria-label={'PIN digit ' + (i + 1)} value={v} onChange={e => setDigit(i, e.target.value)} />)}</div>
          </div>
          <div className="pinnote">From your SVAI invitation email. One PIN is for one school.</div>
        </div>
        <div className="fgrid">
          <label className="f"><span>School name <span className="hi">विद्यालय का नाम</span></span><input placeholder="Delhi Public School, Bengaluru East" /></label>
          <label className="f"><span>CBSE affiliation number <span className="hi">सीबीएसई संबद्धता संख्या</span></span><input placeholder="830XXXX" /></label>
          <label className="f w"><span>School address <span className="hi">विद्यालय का पता</span></span><input placeholder="Sy. No. 43, Sulikunte Post, Bengaluru, Karnataka 562125" /></label>
          <label className="f"><span>Date of CBSE affiliation <span className="hi">संबद्धता की तिथि</span></span><input placeholder="DD / MM / YYYY" /></label>
          <label className="f"><span>Principal name <span className="hi">प्रधानाचार्य का नाम</span></span><input placeholder="Dr. Anita Rao" /></label>
          <label className="f"><span>Principal phone <span className="hi">फ़ोन नंबर</span></span><input placeholder="+91 98450 00000" /></label>
          <label className="f"><span>Principal email <span className="hi">ईमेल</span><span className="fuser">= your username</span></span><input type="email" placeholder="principal@school.edu.in" autoComplete="username" /></label>
          <label className="f"><span>Create a password <span className="hi">पासवर्ड बनाएँ</span></span><span className="pw"><input ref={pw} type={show ? 'text' : 'password'} placeholder="10 or more characters" autoComplete="new-password" /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
          <div className="f"><span>&nbsp;</span><p className="pwnote" style={{ margin: '4px 0 0', fontSize: 13, color: '#8d93b5', lineHeight: 1.4 }}>Use one you don&rsquo;t use anywhere else. You will log in with your email and this password.</p></div>
        </div>
        <div className="factions">
          <label className="agree"><input ref={agree} type="checkbox" /><span>I agree to the <a href="#" onClick={e => e.preventDefault()}>Terms of Use</a> and <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>.<span className="hi">मैं उपयोग की शर्तों और गोपनीयता नीति से सहमत हूँ।</span></span></label>
          <span className="fmsg" role="alert">{msg}</span>
          <button className="btn gold" type="submit">Submit<span className="hi">जमा करें</span> <Arrow /></button>
        </div>
      </form>
      <div className="done" role="status">
        <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
        <h3>Received</h3>
        <p>Thank you. Check your email for your code to confirm your account.</p>
        <p className="hi" style={{ fontSize: 14 }}>धन्यवाद। अपने खाते की पुष्टि के लिए ईमेल में भेजा गया कोड देखें।</p>
        <p style={{ marginTop: 22 }}><Link className="btn line small" href="/">Back to Home</Link></p>
      </div>
    </div>
  );
}
