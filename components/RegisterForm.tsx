'use client';
/* SV-01 Register your school, in three steps (remake 12-08; iteration 1 = one-page form, commit de4a564).
   Step 1 is public. After it, the PIN is accepted and steps 2 and 3 are private.
   Draft: nothing is sent yet. The real site checks the PIN with SVAI, emails the code and creates the log in. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Arrow from './Arrow';

const LEAD = [
  'Enter the PIN from your SVAI invitation email, your school name and address, and your name.',
  'Your PIN is accepted. Let’s verify your email and telephone number.',
  'Last step: set up how you will log in.',
  'Welcome to Silicon Valley AI.',
];
const NAMES = ['One', 'Two', 'Three'];

export default function RegisterForm() {
  const [step, setStep] = useState(0); // number of steps complete
  const [pin, setPin] = useState(['4', '8', '2', '7', '1', '9']);
  const [code, setCode] = useState(['', '', '', '', '', '']), [tcode, setTcode] = useState(['', '', '', '', '', '']);
  const [resent, setResent] = useState('');
  const [msg, setMsg] = useState(''), [sentCode, setSentCode] = useState(false);
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [show, setShow] = useState(false);
  const pins = useRef<(HTMLInputElement | null)[]>([]), codes = useRef<(HTMLInputElement | null)[]>([]), tcodes = useRef<(HTMLInputElement | null)[]>([]);
  const school = useRef<HTMLInputElement>(null), addr = useRef<HTMLInputElement>(null), pname = useRef<HTMLInputElement>(null);
  const aff = useRef<HTMLInputElement>(null), affd = useRef<HTMLInputElement>(null), phone = useRef<HTMLInputElement>(null);
  const agree = useRef<HTMLInputElement>(null);

  /* Contact (top right) lines up with the right edge of the form box */
  const regRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = document.querySelector<HTMLElement>('.corner');
    const fit = () => { // layout position, ignoring the slide-in animation
      let el = regRef.current as HTMLElement | null; if (!c || !el) return; const w = el.offsetWidth; let x = 0;
      while (el) { x += el.offsetLeft; el = el.offsetParent as HTMLElement | null; }
      c.style.right = Math.max(0, document.documentElement.clientWidth - (x + w)) + 'px';
    };
    fit(); const t = setTimeout(fit, 400); addEventListener('resize', fit);
    return () => { clearTimeout(t); removeEventListener('resize', fit); if (c) c.style.right = ''; };
  }, []);
  useEffect(() => { dispatchEvent(new CustomEvent('svai-regstep', { detail: step })); setMsg(''); }, [step]);

  const digit = (arr: string[], set: (a: string[]) => void, refs: typeof pins, i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1); const n = [...arr]; n[i] = d; set(n); if (d && refs.current[i + 1]) refs.current[i + 1]!.focus();
  };
  const blank = (r: React.RefObject<HTMLInputElement | null>) => !r.current?.value.trim();

  const step1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.some(x => !x)) return setMsg('Please enter the 6-digit PIN from your invitation email.');
    if (blank(school) || blank(addr) || blank(pname)) return setMsg('Please fill in the school name, address and principal name.');
    setStep(1);
  };
  const sendCode = () => {
    if (blank(aff) || blank(affd)) return setMsg('Please fill in the CBSE affiliation number and date.');
    if (blank(phone)) return setMsg('Please fill in the principal phone number.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMsg('Please enter a correct email address.');
    setMsg(''); setSentCode(true); setTimeout(() => codes.current[0]?.focus(), 50);
  };
  const step2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sentCode) return sendCode();
    if (code.some(x => !x)) return setMsg('Please type the 6-digit code from your email.');
    if (tcode.some(x => !x)) return setMsg('Please type the 6-digit code from the text message.');
    setStep(2);
  };
  const rules = [
    { ok: pw.length >= 8, t: '8 characters or more' },
    { ok: /[A-Z]/.test(pw), t: '1 capital letter' },
    { ok: /[^A-Za-z0-9]/.test(pw), t: '1 symbol, like ! @ # $' },
  ];
  const step3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (rules.some(r => !r.ok)) return setMsg('Your password needs all three things on the list.');
    if (!agree.current?.checked) return setMsg('Please tick that you agree to the Terms and Privacy Policy.');
    setStep(3);
  };

  const Footer = ({ n, label, hi }: { n: number; label: string; hi: string }) => (
    <div className="factions">
      <span className="stepname">Step {NAMES[n]}</span>
      <span className="fmsg" role="alert">{msg}</span>
      <button className="btn gold" type="submit">{label}<span className="hi">{hi}</span> <Arrow /></button>
    </div>
  );
  const Private = () => <div className="private"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Private: only you can see this page</div>;

  return (
    <div className="reg" ref={regRef}>
      <div>
        <h2>Register your <em>school</em> here<span className="hi" style={{ fontSize: 22, marginTop: 8 }}>अपने विद्यालय का पंजीकरण यहाँ करें</span></h2>
        <p className="lead">{LEAD[step]}</p>
        <div className="stepdots" aria-label={'Step ' + Math.min(step + 1, 3) + ' of 3'}>{[0, 1, 2].map(i => <i key={i} className={i < step ? 'ok' : i === step ? 'now' : ''}>{i + 1}</i>)}</div>
        <p className="onlyinv">Only principals invited by SVAI can register.<span className="hi">केवल SVAI द्वारा आमंत्रित प्रधानाचार्य ही पंजीकरण कर सकते हैं।</span></p>
      </div>

      <div className="fcard roll" key={step}>
        {step === 0 && (
          <form onSubmit={step1} noValidate>
            <h3 className="sthead">Step One<small>Your PIN, your school, its address and your name</small></h3>
            <div className="pinrow">
              <div className="f"><span>Registration PIN <span className="hi">पंजीकरण पिन</span></span>
                <div className="pin">{pin.map((v, i) => <input key={i} ref={el => { pins.current[i] = el; }} maxLength={2} inputMode="numeric" aria-label={'PIN digit ' + (i + 1)} value={v} onChange={e => digit(pin, setPin, pins, i, e.target.value)} />)}</div>
              </div>
              <div className="pinnote">From your SVAI invitation email. One PIN is for one school.</div>
            </div>
            <div className="fgrid one">
              <label className="f"><span>School name <span className="hi">विद्यालय का नाम</span></span><input ref={school} name="school" placeholder="Delhi Public School, Bengaluru East" /></label>
              <label className="f"><span>School address <span className="hi">विद्यालय का पता</span></span><input ref={addr} name="addr" placeholder="Sy. No. 43, Sulikunte Post, Bengaluru, Karnataka 562125" /></label>
              <label className="f"><span>Principal name <span className="hi">प्रधानाचार्य का नाम</span></span><input ref={pname} name="pname" placeholder="Dr. Anita Rao" /></label>
            </div>
            <Footer n={0} label="Submit" hi="जमा करें" />
          </form>
        )}

        {step === 1 && (
          <form onSubmit={step2} noValidate>
            <Private />
            <h3 className="sthead">Step Two<small>Your CBSE affiliation and how to reach you. We send one code to your email and one by text message to your phone.</small></h3>
            <div className="fgrid">
              <label className="f"><span>CBSE affiliation number <span className="hi">सीबीएसई संबद्धता संख्या</span></span><input ref={aff} name="aff" placeholder="830XXXX" /></label>
              <label className="f"><span>Date of affiliation <span className="hi">संबद्धता की तिथि</span></span><input ref={affd} name="affd" placeholder="DD / MM / YYYY" /></label>
              <label className="f"><span>Principal phone <span className="hi">फ़ोन नंबर</span></span><input ref={phone} name="phone" placeholder="+91 98450 00000" /></label>
              <label className="f"><span>Principal email <span className="hi">ईमेल</span></span><input type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="principal@school.edu.in" /></label>
            </div>
            <div className={'codebox' + (sentCode ? ' on' : '')}>
              <button type="button" className="btn line small" onClick={sendCode} disabled={sentCode}>{sentCode ? 'Codes sent' : 'Send codes'}</button>
              <div className="f"><span>Email code <span className="hi">ईमेल कोड</span></span>
                <div className="pin">{code.map((v, i) => <input key={i} ref={el => { codes.current[i] = el; }} disabled={!sentCode} maxLength={2} inputMode="numeric" aria-label={'Email code digit ' + (i + 1)} value={v} onChange={e => digit(code, setCode, codes, i, e.target.value)} />)}</div>
                {sentCode && <button type="button" className="again" onClick={() => setResent('Email code sent again.')}>Send email code again</button>}
              </div>
              <div className="f"><span>Text message code <span className="hi">एसएमएस कोड</span></span>
                <div className="pin">{tcode.map((v, i) => <input key={i} ref={el => { tcodes.current[i] = el; }} disabled={!sentCode} maxLength={2} inputMode="numeric" aria-label={'Text code digit ' + (i + 1)} value={v} onChange={e => digit(tcode, setTcode, tcodes, i, e.target.value)} />)}</div>
                {sentCode && <button type="button" className="again" onClick={() => setResent('Text message code sent again.')}>Send text code again</button>}
              </div>
            </div>
            <p className="codenote">{sentCode ? (resent || 'Codes sent to ' + email + ' and by text to your phone. Type them here.') : 'Press Send codes. Then type the code from your email and the code from the text message.'}</p>
            <Footer n={1} label="Submit verification codes" hi="कोड जमा करें" />
          </form>
        )}

        {step === 2 && (
          <form onSubmit={step3} noValidate>
            <Private />
            <h3 className="sthead">Step Three<small>Your email is your username. Create a password only you know.</small></h3>
            <div className="fgrid">
              <label className="f"><span>Username <span className="hi">उपयोगकर्ता नाम</span></span><input value={email} readOnly autoComplete="username" className="ro" /></label>
              <label className="f"><span>Create a password <span className="hi">पासवर्ड बनाएँ</span></span><span className="pw"><input name="pw" type={show ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} autoComplete="new-password" /><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></span></label>
            </div>
            <ul className="pwrules">{rules.map(r => <li key={r.t} className={r.ok ? 'ok' : ''}>{r.t}</li>)}</ul>
            <label className="agree"><input ref={agree} type="checkbox" name="agree" /><span>I agree to the <a href="#" onClick={e => e.preventDefault()}>Terms of Use</a> and <a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a>.<span className="hi">मैं उपयोग की शर्तों और गोपनीयता नीति से सहमत हूँ।</span></span></label>
            <Footer n={2} label="Submit" hi="जमा करें" />
          </form>
        )}

        {step === 3 && (
          <div className="done on" role="status">
            <Private />
            <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
            <h3>Thank you for registering</h3>
            <p>Step Three is complete. Your school is registered and you are now logged in.</p>
            <p>Next time, log in with your email <b>{email}</b> and your password on the main site page.</p>
            <p className="hi" style={{ fontSize: 14 }}>पंजीकरण के लिए धन्यवाद। आपका विद्यालय पंजीकृत हो गया है और आप अब लॉग इन हैं।</p>
            <p style={{ marginTop: 22 }}><Link className="btn gold" href="/principal">Enter school dashboard <Arrow /></Link></p>
          </div>
        )}
      </div>
    </div>
  );
}
