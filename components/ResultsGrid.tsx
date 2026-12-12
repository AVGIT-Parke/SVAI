'use client';
/* PRIN-27 Results and Certificates v2 (12-11, 7C T30; v1 T29). Opens once SVAI releases the results (at least 24 h after the test).
   Same spreadsheet look as Students (PRIN-22), but read-only: badge, name, class, section, course, test session,
   score (principal always sees it), result band, and a tick to send that student's certificate.
   Result bands come from the school's own rules (planned for Step 1 / PRIN-21): pass mark, and Good / Excellent marks.
   Ticked certificates are emailed to the principal as one PDF to print and sign. Draft: sample scores. */
import { useMemo, useState } from 'react';
import Arrow from './Arrow';
import { SLOTS, sampleStudents, course, MARKS } from '@/lib/schoolSample';
import { useRole } from '@/lib/useRole';

const OF = 120; // questions
type Row = { badge: string; first: string; last: string; cls: string; sec: string; slot: string; score: number | null };
const band = (s: number | null) => { if (s === null) return 'Absent'; const p = s * 100 / OF; let b = 'Not passed'; MARKS.bands.forEach(x => { if (p >= x.min) b = x.name; }); return b; };
const bandCls = (b: string) => b === 'Absent' ? 'absent' : b === 'Not passed' ? 'notpassed' : 'b' + MARKS.bands.findIndex(x => x.name === b);
const slotLabel = (id: string) => SLOTS.find(s => s.id === id)?.label || '';

function sample(): Row[] {
  return sampleStudents().map((s, i) => ({
    badge: s.badge === '1042' && i === 90 ? '1091' : s.badge, first: s.first || 'Neha', last: s.last, cls: s.cls, sec: s.sec,
    slot: s.slot || 'ABCDE'[i % 5],
    score: i % 47 === 13 ? null : i % 23 === 5 ? 54 + (i % 9) : Math.min(OF, 66 + ((i * 37) % 55)),
  }));
}

export default function ResultsGrid() {
  const [role] = useRole();
  const rows = useMemo(sample, []);
  const [cert, setCert] = useState<Record<string, boolean>>({});
  const [cls, setCls] = useState('all'), [res, setRes] = useState('all'), [q, setQ] = useState(''), [msg, setMsg] = useState(''), [sent, setSent] = useState(false);
  const passed = rows.filter(r => r.score !== null && band(r.score) !== 'Not passed');
  const failed = rows.filter(r => band(r.score) === 'Not passed').length;
  const absent = rows.filter(r => r.score === null).length;
  const ticked = rows.filter(r => cert[r.badge]).length;
  const noCert = passed.filter(r => !cert[r.badge]).length;
  const download = () => {
    const csv = 'Badge,First name,Last name,Class,Section,Course,Test session,Score (of ' + OF + '),Percent,Result,Certificate\n' +
      rows.map(r => [r.badge, r.first, r.last, r.cls, r.sec, course(r.cls), slotLabel(r.slot), r.score ?? '', r.score === null ? '' : Math.round(r.score * 100 / OF) + '%', band(r.score), cert[r.badge] ? 'Yes' : ''].join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'SVAI results.csv'; a.click();
  };
  const shown = rows.filter(r => (cls === 'all' || r.cls === cls) && (res === 'all' || (res === 'pass' && passed.includes(r)) || (res === 'fail' && band(r.score) === 'Not passed') || (res === 'cert' && cert[r.badge]))
    && (!q || (r.first + ' ' + r.last + ' ' + r.badge).toLowerCase().includes(q.toLowerCase())));
  const tickShown = () => { const can = shown.filter(r => r.score !== null); setCert(c => { const n = { ...c }; can.forEach(r => { n[r.badge] = true; }); return n; }); setMsg(can.length + ' students on screen ticked.'); };
  const ok = noCert === 0 && ticked > 0;
  const report = () => {
    const w = window.open('', '_blank'); if (!w) return;
    const byCls = ['9', '10', '11', '12'].map(c => { const rs = rows.filter(r => r.cls === c); return '<tr><td>Class ' + c + ' (' + course(c) + ')</td><td>' + rs.filter(r => r.score !== null).length + '</td>' + ['Not passed', ...MARKS.bands.map(b => b.name)].map(b => '<td>' + rs.filter(r => band(r.score) === b).length + '</td>').join('') + '<td>' + rs.filter(r => r.score === null).length + '</td></tr>'; }).join('');
    const list = rows.map(r => '<tr><td>' + r.badge + '</td><td>' + r.first + ' ' + r.last + '</td><td>' + r.cls + r.sec + '</td><td>' + (r.score ?? '–') + (r.score === null ? '' : ' (' + Math.round(r.score * 100 / OF) + '%)') + '</td><td>' + band(r.score) + '</td><td>' + (cert[r.badge] ? '✓' : '') + '</td></tr>').join('');
    w.document.write('<!DOCTYPE html><html><head><title>SVAI Results Report</title><style>body{font:12px Georgia,serif;color:#081030;margin:30px}h1{font-size:22px;margin:0}h2{font-size:15px;margin:22px 0 6px;color:#9a7414}p{margin:4px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9a64a;padding:3px 6px;text-align:left}th{background:#f6efd9}</style></head><body><h1>Silicon Valley AI &middot; Test Results Report</h1><p>Delhi Public School, Bengaluru East &middot; Principal Dr. Anita Rao</p><p>Tests 14 to 15 January 2027 &middot; Results released 16 January 2027 &middot; ' + OF + ' questions</p><p>School marks: ' + MARKS.bands.map(b => b.name + ' ' + b.min + '%').join(' &middot; ') + '</p><h2>Summary by class</h2><table><tr><th>Class</th><th>Tested</th>' + ['Not passed', ...MARKS.bands.map(b => b.name)].map(b => '<th>' + b + '</th>').join('') + '<th>Absent</th></tr>' + byCls + '</table><h2>Students</h2><table><tr><th>Badge</th><th>Name</th><th>Class</th><th>Score</th><th>Result</th><th>Certificate</th></tr>' + list + '</table></body></html>');
    w.document.close(); w.focus(); w.print();
  };

  if (role === 'admin') return (
    <div className="rsub resadm">
      <h2>Results and <em>certificates</em></h2>
      <div className="box"><p><b>Only the principal can see results and certificates.</b> SVAI sends them to the principal&rsquo;s login. If you need something, ask your principal or use Message SVAI.</p></div>
    </div>);
  return (
    <div className="sgrid res">
      <div className="sghead">
        <div>
          <h2>Results and <em>certificates</em></h2>
          <p className="welcome">Results released by SVAI on 16 January 2027. Tick each student who should get a certificate. Not passed or absent? SVAI offers a retest.</p>
          <p className="rules">Your school&rsquo;s marks (from Step 1): {MARKS.bands.map(b => <span key={b.name}><b>{b.name}</b> {b.min}% &middot; </span>)}{OF} questions</p>
          <div className="sgbtns">
            <button className="btn line mini" onClick={tickShown}>Tick all shown</button>
            <button className="btn line mini" onClick={() => { setCert({}); setMsg('All ticks cleared.'); }}>Clear ticks</button>
            <button className="btn line mini" onClick={report}>Print report</button>
            <button className="btn line mini" onClick={download}>Download results (Excel)</button>
          </div>
        </div>
        <div className="sgcount"><b>{rows.length - absent}</b><span>tested</span></div>
        <div className="sgcount"><b className="green">{passed.length}</b><span>passed</span></div>
        <div className="sgcount"><b className={failed ? 'red' : ''}>{failed}</b><span>not passed</span></div>
        <div className="sgcount"><b>{absent}</b><span>absent</span></div>
      </div>

      <div className="sgtools">
        <div className="tabs"><span className="tlab">Class</span>
          {[['all', 'All'], ['9', '9'], ['10', '10'], ['11', '11'], ['12', '12']].map(([k, t]) => (
            <button key={k} className={cls === k ? 'on' : ''} onClick={() => setCls(k)}>{t}</button>
          ))}
          <span className="tlab">Result</span>
          {[['all', 'All'], ['pass', 'Passed'], ['fail', 'Not passed'], ['cert', 'Certificate ticked · ' + ticked]].map(([k, t]) => (
            <button key={k} className={res === k ? 'on' : ''} onClick={() => setRes(k)}>{t}</button>
          ))}
          <span className="tlab">{shown.length} shown</span>
        </div>
        <input className="find" placeholder="Find a name or badge" value={q} onChange={e => setQ(e.target.value)} />
      </div>

      <div className="sgwrap">
        <table className="sg rest">
          <thead><tr><th className="rn">#</th><th>Badge no.</th><th>First name</th><th>Last name</th><th>Class</th><th>Section</th><th>Course</th><th>Test session</th><th className="num">Score</th><th>Result</th><th className="cc">Certificate</th></tr></thead>
          <tbody>
            {shown.map(r => {
              const b = band(r.score);
              return (
                <tr key={r.badge}>
                  <td className="rn">{rows.indexOf(r) + 1}</td><td>{r.badge}</td><td>{r.first}</td><td>{r.last}</td><td>{r.cls}</td><td>{r.sec}</td>
                  <td className="auto">{course(r.cls)}</td><td className="auto">{slotLabel(r.slot)}</td>
                  <td className="num">{r.score === null ? '–' : <>{r.score}<small> / {OF} &middot; {Math.round(r.score * 100 / OF)}%</small></>}</td>
                  <td><span className={'band ' + bandCls(b)}>{b}</span></td>
                  <td className="cc"><input type="checkbox" disabled={r.score === null || sent} checked={!!cert[r.badge]} onChange={e => setCert(c => ({ ...c, [r.badge]: e.target.checked }))} aria-label={'Certificate for ' + r.first + ' ' + r.last} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="sgfoot">
        <span className={'tsgate ' + (sent ? 'ok' : ok ? 'ok' : 'bad')}>{sent
          ? '✓ ' + ticked + ' certificates sent to your email as one PDF, ready to print and sign.'
          : ok ? <>✓ Everyone who passed is ticked ({ticked}). Send them as one PDF to print.</>
          : <><b>{noCert} who passed still need a certificate tick.</b> <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <span className="fmsg" role="status">{msg}</span>
        <button className="btn gold" onClick={() => ticked ? setSent(true) : setMsg('Tick at least one student first.')}>Send certificates (PDF) <Arrow /></button>
      </div>
    </div>
  );
}
