'use client';
/* PRIN-23 Teachers v1 (12-11, 7C T19). Step 3 of the principal setup.
   A: add each teacher (name, email, phone optional, course). The site emails each one a sign-up code.
   B: choose a supervising teacher for every test session from Step 1. Checks: course matches the class,
   one teacher cannot be in two rooms at the same time. Draft: sample data, nothing is sent. */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Arrow from './Arrow';
import { useRole, ADMIN } from '@/lib/useRole';

type Teacher = { name: string; email: string; phone: string; course: string; status: 'Signed up' | 'Code sent' };
type Sess = { day: string; time: string; lab: string; cls: string; who: number };
const COURSES = ['CBSE 417 (Class 9-10)', 'CBSE 843 (Class 11-12)', 'Both'];
const COURSE_OF: Record<string, string> = { '9': '417', '10': '417', '11': '843', '12': '843' };
const T0: Teacher[] = [
  { name: 'Mrs. Kavita Nair', email: 'kavita.nair@dpsbe.edu.in', phone: '', course: COURSES[0], status: 'Signed up' },
  { name: 'Mr. Rohan Mehta', email: 'rohan.mehta@dpsbe.edu.in', phone: '98450 11223', course: COURSES[0], status: 'Signed up' },
  { name: 'Ms. Priya Sharma', email: 'priya.sharma@dpsbe.edu.in', phone: '', course: COURSES[1], status: 'Signed up' },
  { name: 'Mr. Suresh Menon', email: 'suresh.menon@dpsbe.edu.in', phone: '', course: COURSES[2], status: 'Code sent' },
];
const S0: Sess[] = [
  { day: '14 Jan', time: '9:00', lab: 'Computer Lab 1', cls: '9', who: 0 }, { day: '14 Jan', time: '9:00', lab: 'Computer Lab 2', cls: '9', who: 1 },
  { day: '14 Jan', time: '11:00', lab: 'Computer Lab 1', cls: '10', who: 0 }, { day: '14 Jan', time: '11:00', lab: 'Computer Lab 2', cls: '10', who: 1 },
  { day: '14 Jan', time: '1:00', lab: 'Computer Lab 1', cls: '11', who: 2 }, { day: '14 Jan', time: '1:00', lab: 'Computer Lab 2', cls: '11', who: 3 },
  { day: '15 Jan', time: '9:00', lab: 'Computer Lab 1', cls: '12', who: -1 },
];
const fits = (t: Teacher | undefined, cls: string) => !!t && (t.course === 'Both' || t.course.includes(COURSE_OF[cls]));

export default function TeacherSetup() {
  const [ts, setTs] = useState<Teacher[]>(T0);
  const [ss, setSs] = useState<Sess[]>(S0);
  const [f, setF] = useState({ name: '', email: '', phone: '', course: COURSES[0] });
  const [msg, setMsg] = useState('');
  const [role] = useRole();
  const [adm, setAdm] = useState<{ name: string; email: string; status: string } | null>({ ...ADMIN, status: 'Signed up' });
  const [af, setAf] = useState({ name: '', email: '' });
  const invite = () => {
    if (!af.name.trim() || !/^\S+@\S+\.\S+$/.test(af.email)) return setMsg('Please type the administrator’s name and a working email.');
    setAdm({ name: af.name.trim(), email: af.email, status: 'Code sent' }); setAf({ name: '', email: '' }); setMsg('Sign-up code sent to ' + af.email + '. It works for 7 days.');
  };

  const busy = useMemo(() => { const k: Record<string, number> = {}; ss.forEach(s => { if (s.who >= 0) { const key = s.day + s.time + s.who; k[key] = (k[key] || 0) + 1; } }); return k; }, [ss]);
  const rowBad = (s: Sess) => s.who < 0 || busy[s.day + s.time + s.who] > 1 || !fits(ts[s.who], s.cls);
  const covered = ss.filter(s => s.who >= 0).length, bad = ss.filter(rowBad).length;
  const ok = !bad && ts.length > 0;
  const count = (i: number) => ss.filter(s => s.who === i).length;

  const add = () => {
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) return setMsg('Please type the teacher’s name and a working email.');
    if (ts.some(t => t.email.toLowerCase() === f.email.toLowerCase())) return setMsg('That email is already on the list.');
    setTs([...ts, { ...f, name: f.name.trim(), status: 'Code sent' }]); setF({ name: '', email: '', phone: '', course: COURSES[0] });
    setMsg('Sign-up code sent to ' + f.email + '.');
  };
  const remove = (i: number) => {
    if (count(i)) return setMsg(ts[i].name + ' supervises ' + count(i) + ' session' + (count(i) > 1 ? 's' : '') + '. Choose someone else for those first.');
    setSs(x => x.map(s => ({ ...s, who: s.who > i ? s.who - 1 : s.who }))); setTs(ts.filter((_, j) => j !== i)); setMsg('');
  };
  const note = (s: Sess) => s.who < 0 ? 'Choose' : busy[s.day + s.time + s.who] > 1 ? 'Two rooms at once' : !fits(ts[s.who], s.cls) ? 'Other course' : '✓';

  return (
    <div className="tplan tset">
      <h2>Your <em>teachers</em></h2>
      <p className="welcome">Step 3. Add each teacher (we email a sign-up code), then choose one for every session.</p>
      <div className="tpgrid tsgrid">
        <div className="box">
          <h4>A. Add a teacher</h4>
          <div className="tsform">
            <input placeholder="Teacher's name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} aria-label="Teacher name" />
            <input placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} aria-label="Email" />
            <input placeholder="Phone (optional)" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} aria-label="Phone" />
            <select value={f.course} onChange={e => setF({ ...f, course: e.target.value })} aria-label="Course">{COURSES.map(c => <option key={c}>{c}</option>)}</select>
            <button className="btn line mini" onClick={add}>Add teacher and send code</button>
          </div>
          <h4>Teachers <span className={'tsup ' + (ts.every(t => t.status === 'Signed up') ? 'ok' : 'bad')}>{ts.filter(t => t.status === 'Signed up').length} of {ts.length} signed up {ts.every(t => t.status === 'Signed up') ? '✓' : ''}</span></h4>
          <table className="tst"><tbody>
            {ts.map((t, i) => (
              <tr key={t.email}>
                <td><b>{t.name}</b><small>{t.email}</small></td>
                <td className="crs">{t.course.replace(/ \(.*\)/, '')}</td>
                <td><span className={'st ' + (t.status === 'Signed up' ? 'ok' : 'wait')}>{t.status}</span>{t.status !== 'Signed up' && <button className="mini2" onClick={() => setMsg('New sign-up code sent to ' + t.email + '. The old one no longer works.')}>Resend</button>}</td>
                <td className="x"><button title="Remove this teacher" onClick={() => remove(i)}>×</button></td>
              </tr>))}
          </tbody></table>
          <h4 className="admh">Your administrator</h4>
          {adm ? <table className="tst"><tbody><tr>
              <td><b>{adm.name}</b><small>{adm.email}</small></td>
              <td><span className={'st ' + (adm.status === 'Signed up' ? 'ok' : 'wait')}>{adm.status}</span></td>
              <td className="x">{role === 'principal' && <button title="Remove the administrator" onClick={() => { setAdm(null); setMsg('Administrator removed. Their log in no longer works.'); }}>×</button>}</td>
            </tr></tbody></table>
            : role === 'principal' ? <div className="tsform adm">
              <input placeholder="Administrator's name" value={af.name} onChange={e => setAf({ ...af, name: e.target.value })} aria-label="Administrator name" />
              <input placeholder="Email" value={af.email} onChange={e => setAf({ ...af, email: e.target.value })} aria-label="Administrator email" />
              <button className="btn line mini" onClick={invite}>Send invite</button></div>
            : <p className="tshint">No administrator yet. Only the principal can add one.</p>}
        </div>

        <div className="box tpsess">
          <h4>B. Who supervises each session <span>from Step 1 &middot; one teacher per room</span></h4>
          <div className="tpchecks">
            <span className={covered === ss.length ? 'ok' : 'bad'}>{covered} of {ss.length} sessions have a teacher {covered === ss.length ? '✓' : ''}</span>
            {bad > 0 && covered === ss.length && <span className="bad">{bad} need a change</span>}
          </div>
          <div className="tpwrap"><table className="sg tps">
            <thead><tr><th>#</th><th>When</th><th>Lab</th><th>Class</th><th>Supervising teacher</th><th>Check</th></tr></thead>
            <tbody>{ss.map((s, i) => (
              <tr key={i} className={rowBad(s) ? 'bad' : ''}>
                <td className="rn">{i + 1}</td><td>{s.day} &middot; {s.time}</td><td>{s.lab.replace('Computer ', '')}</td><td>{s.cls}</td>
                <td><select value={s.who} onChange={e => setSs(x => x.map((y, j) => j === i ? { ...y, who: Number(e.target.value) } : y))}>
                  <option value={-1}>Choose a teacher</option>{ts.map((t, j) => <option key={j} value={j}>{t.name}</option>)}</select></td>
                <td className={'chk ' + (rowBad(s) ? 'bad' : 'ok')}>{note(s)}</td>
              </tr>))}
            </tbody></table></div>
          <p className="tshint">A teacher can supervise several sessions, but not two rooms at the same time. You may list yourself as a teacher.</p>
        </div>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (ok ? 'ok' : 'bad')}>{ok ? '✓ Every session has a supervising teacher. You can go on to Step 4.' : <>You can&rsquo;t go on to Step 4 until every session has a teacher. <b>{covered < ss.length ? (ss.length - covered) + ' session' + (ss.length - covered > 1 ? 's still need' : ' still needs') + ' one.' : bad + ' session' + (bad > 1 ? 's need' : ' needs') + ' a different teacher (in red).'}</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <span className="fmsg" role="status">{msg}</span>
        {ok ? <Link className="btn gold" href="/principal/submit">Save and go to Step 4: Review <Arrow /></Link>
          : <button className="btn gold" onClick={() => setMsg('')}>Save and go to Step 4: Review <Arrow /></button>}
      </div>
    </div>
  );
}
