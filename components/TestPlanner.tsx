'use client';
/* PRIN-21 School Numbers and Test Dates v1 (12-11, 7C T13).
   Step 1 of the principal's setup: students per class + test computers per lab,
   then the test sessions. The site proposes sessions (one class per session, labs filled in turn);
   the principal can change any date, time, lab or class. Draft: sample data, nothing is sent. */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Arrow from './Arrow';
import { MARK_SYSTEMS, type Band } from '@/lib/schoolSample';

type Lab = { name: string; pcs: number };
type Sess = { day: string; time: string; lab: number; cls: string };
const CLASSES = ['9', '10', '11', '12'];
const COURSE: Record<string, string> = { '9': 'CBSE 417', '10': 'CBSE 417', '11': 'CBSE 843', '12': 'CBSE 843' };
const DAYS = ['11 Jan', '12 Jan', '13 Jan', '14 Jan', '15 Jan', '16 Jan', '18 Jan', '19 Jan', '20 Jan', '21 Jan', '22 Jan'];
const TIMES = ['9:30', '11:00', '12:30', '2:00'];

function propose(counts: Record<string, number>, labs: Lab[], startDay: string): Sess[] {
  const out: Sess[] = []; let d = DAYS.indexOf(startDay), t = 0;
  for (const c of CLASSES) {
    let left = counts[c] || 0;
    while (left > 0 && labs.length) {
      for (let l = 0; l < labs.length && left > 0; l++) { if (labs[l].pcs > 0) { out.push({ day: DAYS[d], time: TIMES[t], lab: l, cls: c }); left -= labs[l].pcs; } }
      t++; if (t >= 3) { t = 0; d = Math.min(d + 1, DAYS.length - 1); }
    }
  }
  return out;
}

export default function TestPlanner() {
  const [counts, setCounts] = useState<Record<string, number>>({ '9': 60, '10': 60, '11': 40, '12': 26 });
  const [labs, setLabs] = useState<Lab[]>([{ name: 'Computer Lab 1', pcs: 30 }, { name: 'Computer Lab 2', pcs: 30 }]);
  const [start, setStart] = useState('14 Jan');
  const [sess, setSess] = useState<Sess[]>(() => propose({ '9': 60, '10': 60, '11': 40, '12': 26 }, [{ name: 'Computer Lab 1', pcs: 30 }, { name: 'Computer Lab 2', pcs: 30 }], '14 Jan'));
  const [msg, setMsg] = useState('');
  const [sys, setSys] = useState('pge');
  const [bands, setBands] = useState<Band[]>(MARK_SYSTEMS.pge.bands);
  const [show, setShow] = useState('band');
  const pickSys = (k: string) => { setSys(k); setBands(MARK_SYSTEMS[k].bands); };
  const setB = (i: number, k: keyof Band, v: string) => setBands(bs => bs.map((b, j) => j === i ? { ...b, [k]: k === 'min' ? Number(v) : v } : b));
  const bandsOk = bands.every((b, i) => b.name && b.min > 0 && b.min <= 100 && (i === 0 || b.min > bands[i - 1].min));

  const total = CLASSES.reduce((a, c) => a + (counts[c] || 0), 0), pcs = labs.reduce((a, l) => a + (l.pcs || 0), 0);
  const seats = useMemo(() => { const s: Record<string, number> = {}; sess.forEach(x => { s[x.cls] = (s[x.cls] || 0) + (labs[x.lab]?.pcs || 0); }); return s; }, [sess, labs]);
  const clash = useMemo(() => { const k: Record<string, number> = {}; sess.forEach(x => { const key = x.day + x.time + x.lab; k[key] = (k[key] || 0) + 1; }); return k; }, [sess]);
  const short = CLASSES.filter(c => (counts[c] || 0) > (seats[c] || 0));
  const clashes = sess.filter(x => clash[x.day + x.time + x.lab] > 1).length;
  const ok = total > 0 && pcs > 0 && !short.length && !clashes && bandsOk;
  const setS = (i: number, k: keyof Sess, v: string) => setSess(ss => { const n = [...ss]; n[i] = { ...n[i], [k]: k === 'lab' ? Number(v) : v }; return n; });

  return (
    <div className="tplan">
      <h2>School numbers <em>and test dates</em></h2>
      <p className="welcome">Step 1. Tell us your students and test computers; we suggest the sessions, and you can change any of them.</p>
      <div className="tpgrid">
        <div className="box tpnums">
          <h4>A. Students in each class</h4>
          <table className="tpt"><tbody>
            {CLASSES.map(c => (
              <tr key={c}><td>Class {c} <small>{COURSE[c]}</small></td>
                <td><input type="number" min={0} value={counts[c] || ''} onChange={e => setCounts({ ...counts, [c]: Number(e.target.value) })} aria-label={'Students in class ' + c} /></td></tr>
            ))}
            <tr className="sum"><td>Total students</td><td><b>{total}</b></td></tr>
          </tbody></table>
          <h4>B. Test computers in each lab</h4>
          <table className="tpt"><tbody>
            {labs.map((l, i) => (
              <tr key={i}><td><input className="lname" value={l.name} onChange={e => setLabs(ls => ls.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} aria-label={'Lab name ' + (i + 1)} /></td>
                <td><input type="number" min={0} value={l.pcs || ''} onChange={e => setLabs(ls => ls.map((x, j) => j === i ? { ...x, pcs: Number(e.target.value) } : x))} aria-label={'Computers in lab ' + (i + 1)} /></td></tr>
            ))}
            <tr className="sum"><td>Total test computers <button className="mini2" onClick={() => setLabs([...labs, { name: 'Computer Lab ' + (labs.length + 1), pcs: 0 }])}>+ lab</button></td><td><b>{pcs}</b></td></tr>
          </tbody></table>
          <div className="tpprop">
            <label>First test day <select value={start} onChange={e => setStart(e.target.value)}>{DAYS.map(d => <option key={d}>{d}</option>)}</select></label>
            <button className="btn line mini" onClick={() => { setSess(propose(counts, labs, start)); setMsg('New sessions suggested from your numbers.'); }}>Suggest sessions</button>
          </div>
        </div>

        <div className="box tpsess">
          <h4>C. Test sessions <span>60 minutes each &middot; one class per session &middot; season 10 Jan to 10 Feb</span></h4>
          <div className="tpchecks">
            {CLASSES.map(c => { const need = counts[c] || 0, have = seats[c] || 0, good = have >= need; return (
              <span key={c} className={good ? 'ok' : 'bad'}>Class {c}: {need} students, {have} seats {good ? '✓' : '(' + (need - have) + ' short)'}</span>); })}
          </div>
          <div className="tpwrap"><table className="sg tps">
            <thead><tr><th>#</th><th>Date</th><th>Start</th><th>Lab</th><th>Class</th><th>Seats</th><th></th></tr></thead>
            <tbody>{sess.map((x, i) => (
              <tr key={i} className={clash[x.day + x.time + x.lab] > 1 ? 'bad' : ''}>
                <td className="rn">{i + 1}</td>
                <td><select value={x.day} onChange={e => setS(i, 'day', e.target.value)}>{DAYS.map(d => <option key={d}>{d}</option>)}</select></td>
                <td><select value={x.time} onChange={e => setS(i, 'time', e.target.value)}>{TIMES.map(d => <option key={d}>{d}</option>)}</select></td>
                <td><select value={x.lab} onChange={e => setS(i, 'lab', e.target.value)}>{labs.map((l, j) => <option key={j} value={j}>{l.name}</option>)}</select></td>
                <td><select value={x.cls} onChange={e => setS(i, 'cls', e.target.value)}>{CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}</select></td>
                <td className="auto">{labs[x.lab]?.pcs || 0}</td>
                <td className="x"><button title="Remove this session" onClick={() => setSess(ss => ss.filter((_, j) => j !== i))}>×</button></td>
              </tr>))}
            </tbody></table></div>
          <button className="mini2 tpadd" onClick={() => setSess([...sess, { day: start, time: TIMES[0], lab: 0, cls: '9' }])}>+ Add a session</button>
        </div>
      </div>
      <div className="box tpmarks">
        <h4>D. Your school&rsquo;s marks <span>used for results and certificates &middot; you can change these until the first test day</span></h4>
        <div className="mkrow">
          <label>Grading <select value={sys} onChange={e => pickSys(e.target.value)}>{Object.entries(MARK_SYSTEMS).map(([k, v]) => <option key={k} value={k}>{v.t}</option>)}</select></label>
          <div className="mkbands">
            <span className="mkb fail">Not passed <small>below {bands[0]?.min}%</small></span>
            {bands.map((b, i) => (
              <span className="mkb" key={i}>
                {sys === 'own' ? <input className="mkname" value={b.name} onChange={e => setB(i, 'name', e.target.value)} aria-label={'Band ' + (i + 1) + ' name'} /> : <b>{b.name}</b>}
                <small>from</small><input type="number" min={1} max={100} value={b.min || ''} onChange={e => setB(i, 'min', e.target.value)} aria-label={b.name + ' starts at percent'} /><small>%</small>
              </span>
            ))}
            {sys === 'own' && bands.length < 4 && <button className="mini2" onClick={() => setBands([...bands, { name: '', min: Math.min(100, (bands[bands.length - 1]?.min || 50) + 10) }])}>+ band</button>}
            {sys === 'own' && bands.length > 1 && <button className="mini2" onClick={() => setBands(bands.slice(0, -1))}>&minus; band</button>}
          </div>
          <label>Students see <select value={show} onChange={e => setShow(e.target.value)}><option value="band">Their band</option><option value="pf">Pass or not passed only</option></select></label>
        </div>
        {!bandsOk && <p className="mkerr">Each band needs a name and a higher % than the one before.</p>}
        <p className="tshint">You always see each student&rsquo;s actual score. The certificate shows the band.</p>
      </div>
      <div className="sgfoot">
        <span className={'tsgate ' + (ok ? 'ok' : 'bad')}>{ok ? '✓ Every class has a seat for every student (' + sess.length + ' sessions). You can go on to Step 2.' : <>You can&rsquo;t go on to Step 2 until every class has a seat for every student. <b>{!bandsOk ? 'Check your school\'s marks (box D).' : clashes ? 'Two sessions use the same lab at the same time (in red).' : short.map(c => 'Class ' + c + ' is ' + ((counts[c] || 0) - (seats[c] || 0)) + ' seats short').join(' · ') + '. Add a session or click Suggest sessions.'}</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <span className="fmsg" role="status">{msg}</span>
        {ok ? <Link className="btn gold" href="/principal/students">Save and go to Step 2: Students <Arrow /></Link>
          : <button className="btn gold" onClick={() => setMsg('')}>Save and go to Step 2: Students <Arrow /></button>}
      </div>
    </div>
  );
}
