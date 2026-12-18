'use client';
/* PRIN-24 Review and Submit v1 (12-11, 7C T15). Step 4 of the principal setup.
   Shows steps 1 to 3 (green when done), the required parent/guardian permission tick
   (who + when recorded) and SUBMIT TO SVAI, which only works when 1 to 3 are done and the box is ticked.
   Draft: sample data; "Preview: show all steps done" lets reviewers see the finished state. */
import Link from 'next/link';
import { useState } from 'react';
import Arrow from './Arrow';
import { useRole } from '@/lib/useRole';

const STEPS = [
  { n: '1', t: 'School numbers and test dates', big: '7', of: 'sessions', note: '186 students, 60 test computers in 2 labs. Every class has a seat for every student.', fix: '', href: '/principal/test-dates', go: 'Test dates', done: true },
  { n: '2', t: 'Enter your students', big: '186', of: 'of 186', note: 'All students entered, every student has a session.', fix: '3 rows need fixing. 14 students have no test session yet.', href: '/principal/students', go: 'Students', done: false },
  { n: '3', t: 'Enter your teachers', big: '4', of: 'entered', note: 'Every session has a supervising teacher.', fix: 'A supervisor is chosen for 6 of 7 sessions.', href: '/principal/teachers', go: 'Teachers', done: false },
];

export default function ReviewSubmit() {
  const [all, setAll] = useState(false);
  const [role] = useRole(); const adm = role === 'admin';
  const [share, setShare] = useState(false), [tick, setTick] = useState(false), [stamp, setStamp] = useState(''), [sent, setSent] = useState(false), [msg, setMsg] = useState('');
  const steps = STEPS.map(s => ({ ...s, done: all || s.done }));
  const left = steps.filter(s => !s.done);
  const submit = () => {
    if (left.length) return setMsg('');
    if (!tick) return setMsg('');
    setSent(true); setMsg('');
  };
  return (
    <div className="rsub">
      <h2>Review <em>and submit</em></h2>
      <p className="welcome">{adm ? 'Step 4. Only the principal can tick permission and submit. You can check that steps 1, 2 and 3 are green.' : 'Step 4. When steps 1, 2 and 3 are all green, tick the permission box and submit your school to SVAI.'}</p>
      {left.length
        ? <p className="dashnote rsready wait">Not ready yet: finish step {left.map(s => s.n).join(' and ')} below. When all three are green, you&rsquo;re ready to submit.</p>
        : <p className="dashnote green rsready">You&rsquo;ve now completed it, and you&rsquo;re ready to submit.</p>}
      <div className="track rs3">
        {steps.map(x => (
          <div key={x.n} className={'tk ' + (x.done ? 'ok' : 'now')}>
            <span className="n">{x.n}</span>
            <h3>{x.t}</h3>
            <p className="big"><b>{x.big}</b> {x.of}</p>
            <div className="bar"><i style={{ width: (x.done ? 100 : 80) + '%' }} /></div>
            <p className="tnote">{x.done ? x.note : x.fix}</p>
            <Link className={'btn line mini' + (x.done ? ' isdone' : '')} href={x.href}>{x.done ? 'Done: ' + x.go : 'Finish ' + x.go} <Arrow /></Link>
          </div>
        ))}
      </div>
      <div className="box rsbox">
        <label className="agree"><input type="checkbox" checked={tick} disabled={sent || adm} onChange={e => { setTick(e.target.checked); setStamp(e.target.checked ? new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''); }} />
          <span>The school holds verifiable permission from a parent or legal guardian for every student to be enrolled. <b className="req">Required</b></span></label>
        {tick && <small className="tickrec">Ticked by Dr. Anita Rao, Principal &middot; {stamp}. SVAI keeps a record of who ticked and when.</small>}
        <label className="agree opt"><input type="checkbox" checked={share} disabled={sent || adm} onChange={e => setShare(e.target.checked)} />
          <span>Share our students&rsquo; certificates with US and international AI companies for HR and recruitment reference, where the parent or guardian agreed. <b className="optl">Optional</b></span></label>
        <p className="rsnote">After you submit, your list is locked and SVAI emails your payment link. To change anything later, use Message SVAI.</p>
      </div>
      <div className="sgfoot rsfoot">
        {!sent && adm && <span className={'tsgate ' + (left.length ? 'bad' : 'ok')}>{left.length ? <><b>Finish steps 1 to 3.</b> Then the principal ticks permission and submits.</> : '✓ Steps 1 to 3 are done. Waiting for the principal to submit.'}</span>}
        {!sent && !adm && <span className={'tsgate ' + (!left.length && tick ? 'ok' : 'bad')}>{!left.length && tick
          ? '✓ Ready. Your school data will be submitted to SVAI.'
          : <><b>Finish steps 1 to 3, then tick permission.</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>}
        <span className="fmsg" role="status">{msg}</span>
        {sent
          ? <span className="sentnote">Submitted to SVAI. Your payment link will come by email.</span>
          : adm ? <button className="btn gold" disabled title="Only the principal can submit">Principal submits <Arrow /></button>
          : <button className="btn gold" onClick={submit}>Submit to SVAI <Arrow /></button>}
      </div>
      <button className="mini2 rsprev" onClick={() => setAll(a => !a)}>{all ? 'Preview: show real progress' : 'Preview: show all steps done'}</button>
    </div>
  );
}
