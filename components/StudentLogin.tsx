'use client';
/* STUD-30 as a SALES DEMO (sample data, nothing checked):
   Step A log in (school code, teacher, badge number; no PIN: the teacher checks who is who), Step B locked test downloads then "waiting for your teacher", Step C test code unlocks the test.
   No menu and no links out: the student must not leave this page. */
import { useEffect, useRef, useState } from 'react';
import Arrow from './Arrow';

type Step = 'A' | 'B' | 'C' | 'go';

export default function StudentLogin() {
  const [step, setStep] = useState<Step>('A');
  const [pct, setPct] = useState(0), [teacher, setTeacher] = useState(false);
  const [msg, setMsg] = useState(''), [help, setHelp] = useState(false), [online, setOnline] = useState(true);
  const code = useRef<HTMLInputElement>(null);

  useEffect(() => { document.body.classList.add('stud'); return () => document.body.classList.remove('stud'); }, []);
  useEffect(() => {
    const up = () => setOnline(navigator.onLine); up(); addEventListener('online', up); addEventListener('offline', up);
    return () => { removeEventListener('online', up); removeEventListener('offline', up); };
  }, []);
  // Step B: the locked test downloads (about 1 to 2 minutes on test day; a few seconds in this demo)
  useEffect(() => {
    if (step !== 'B') return;
    let p = 0; const t = setInterval(() => { p = Math.min(100, p + 4 + Math.random() * 6); setPct(p); if (p >= 100) { clearInterval(t); setTimeout(() => setTeacher(true), 2500); } }, 220);
    return () => clearInterval(t);
  }, [step]);
  useEffect(() => { if (teacher) { setStep('C'); setTimeout(() => code.current?.focus(), 50); } }, [teacher]);

  const start = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    if (!f.get('school') || !f.get('teacher') || !f.get('badge')) return setMsg('School code, teacher or badge number is not right. Try again.');
    setMsg(''); setStep('B');
  };
  const begin = (e: React.FormEvent) => {
    e.preventDefault(); const v = (code.current?.value || '').trim();
    if (!/^[A-Za-z]{6}$/.test(v)) return setMsg('That code is not right. Check the board.');
    setMsg(''); setStep('go');
  };

  return (
    <>
      <header className="stud-top">
        <img src="/img/banner.webp" alt="Silicon Valley AI" />
        <div className="where">Delhi Public School, Bengaluru East<small>Computer Lab 2 &middot; 10 January 2027, 9:30 AM</small></div>
      </header>

      <div className="stud-main">
        <div className="fcard scard">
          {step === 'A' && (
            <form onSubmit={start} noValidate>
              <h2>Student test log in</h2>
              <p className="sub">Type your school code, choose your teacher and type your badge number.</p>
              <label className="f"><span>School code</span><input name="school" autoComplete="off" defaultValue="DPS-BLR-E" /></label>
              <label className="f"><span>Teacher</span><select name="teacher" defaultValue=""><option value="" disabled>Choose your teacher</option><option>Mrs. Priya Sharma</option><option>Mr. Rahul Verma</option><option>Ms. Kavita Iyer</option></select></label>
              <label className="f"><span>Badge number</span><input name="badge" inputMode="numeric" autoComplete="off" placeholder="e.g. 1042" /></label>
              <p className="smsg" role="alert">{msg}</p>
              <button className="btn gold" type="submit" style={{ marginTop: 8 }}>Start <Arrow /></button>
            </form>
          )}

          {step === 'B' && (
            <div>
              <p className="hello"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>Hello, Ananya</p>
              <p className="notyou">Not you? Put your hand up and tell your teacher.</p>
              <div className="dl" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}><b style={{ width: pct + '%' }} /></div>
              <p className="dlnote">{pct < 100 ? 'Getting your test ready on this computer…' : 'Your test is ready and locked on this computer.'}</p>
              {pct >= 100 && <p className="ready">Ready. Waiting for your teacher.</p>}
              <p className="testline">Test: Artificial Intelligence, CBSE 417, Class 9-10</p>
            </div>
          )}

          {step === 'C' && (
            <form onSubmit={begin} noValidate>
              <p className="hello"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>Hello, Ananya</p>
              <p className="sub">Your teacher has opened the room. Type the test code from the board.</p>
              <label className="f codebox"><span>Test code</span><input ref={code} maxLength={6} autoComplete="off" placeholder="______" /></label>
              <p className="smsg" role="alert">{msg}</p>
              <button className="btn green" type="submit" style={{ marginTop: 8 }}>Begin test <Arrow /></button>
            </form>
          )}

          {step === 'go' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <h2>Your test is starting</h2>
              <p className="sub">The question page (STUD-31) comes in the next build.</p>
              <button className="btn line small" style={{ width: 'auto' }} onClick={() => { setStep('A'); setPct(0); setTeacher(false); }}>Start the demo again</button>
            </div>
          )}
        </div>
      </div>

      <footer className="stud-base">
        <span className={'dot' + (online ? '' : ' off')}><i />{online ? 'Online' : 'No internet, but your test is safe on this computer.'}</span>
        <button className={'helpbtn' + (help ? ' on' : '')} onClick={() => setHelp(true)}>{help ? 'Your teacher is coming' : 'Help'}</button>
      </footer>
      <div className="demo">Sales demo: any school code, teacher and badge work. Test code: any 6 letters.</div>
    </>
  );
}
