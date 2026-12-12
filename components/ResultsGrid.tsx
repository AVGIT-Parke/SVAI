'use client';
/* PRIN-27 Results and Certificates v1 (12-11, 7C T29). Opens once SVAI releases the results (at least 24 h after the test).
   Same spreadsheet look as Students (PRIN-22), but read-only: badge, name, class, section, course, test session,
   score (principal always sees it), result band, and a tick to send that student's certificate.
   Result bands come from the school's own rules (planned for Step 1 / PRIN-21): pass mark, and Good / Excellent marks.
   Ticked certificates are emailed to the principal as one PDF to print and sign. Draft: sample scores. */
import { useMemo, useState } from 'react';
import Arrow from './Arrow';
import { SLOTS, sampleStudents, course } from '@/lib/schoolSample';

const RULES = { pass: 60, good: 75, excellent: 90 }; // % marks, set by the school (sample)
const OF = 120; // questions
type Row = { badge: string; first: string; last: string; cls: string; sec: string; slot: string; score: number | null };
const band = (s: number | null) => s === null ? 'Absent' : s * 100 / OF >= RULES.excellent ? 'Excellent' : s * 100 / OF >= RULES.good ? 'Good' : s * 100 / OF >= RULES.pass ? 'Pass' : 'Not passed';
const slotLabel = (id: string) => SLOTS.find(s => s.id === id)?.label || '';

function sample(): Row[] {
  return sampleStudents().map((s, i) => ({
    badge: s.badge === '1042' && i === 90 ? '1091' : s.badge, first: s.first || 'Neha', last: s.last, cls: s.cls, sec: s.sec,
    slot: s.slot || 'ABCDE'[i % 5],
    score: i % 47 === 13 ? null : i % 23 === 5 ? 54 + (i % 9) : Math.min(OF, 66 + ((i * 37) % 55)),
  }));
}

export default function ResultsGrid() {
  const rows = useMemo(sample, []);
  const [cert, setCert] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState('all'), [q, setQ] = useState(''), [msg, setMsg] = useState(''), [sent, setSent] = useState(false);
  const passed = rows.filter(r => r.score !== null && band(r.score) !== 'Not passed');
  const failed = rows.filter(r => band(r.score) === 'Not passed').length;
  const absent = rows.filter(r => r.score === null).length;
  const ticked = rows.filter(r => cert[r.badge]).length;
  const tickPassed = () => { const n: Record<string, boolean> = {}; passed.forEach(r => { n[r.badge] = true; }); setCert(n); setMsg(passed.length + ' certificates ticked: everyone who passed.'); };
  const download = () => {
    const csv = 'Badge,First name,Last name,Class,Section,Course,Test session,Score (of ' + OF + '),Percent,Result,Certificate\n' +
      rows.map(r => [r.badge, r.first, r.last, r.cls, r.sec, course(r.cls), slotLabel(r.slot), r.score ?? '', r.score === null ? '' : Math.round(r.score * 100 / OF) + '%', band(r.score), cert[r.badge] ? 'Yes' : ''].join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'SVAI results.csv'; a.click();
  };
  const shown = rows.filter(r => (tab === 'all' || r.cls === tab || (tab === 'pass' && passed.includes(r)) || (tab === 'fail' && band(r.score) === 'Not passed') || (tab === 'cert' && cert[r.badge]))
    && (!q || (r.first + ' ' + r.last + ' ' + r.badge).toLowerCase().includes(q.toLowerCase())));
  const ok = ticked > 0;

  return (
    <div className="sgrid res">
      <div className="sghead">
        <div>
          <h2>Results and <em>certificates</em></h2>
          <p className="welcome">Results released by SVAI on 16 January 2027. Tick each student who should get a certificate.</p>
          <p className="rules">Your school&rsquo;s marks (from Step 1): <b>Pass</b> {RULES.pass}% &middot; <b>Good</b> {RULES.good}% &middot; <b>Excellent</b> {RULES.excellent}% &middot; {OF} questions</p>
          <div className="sgbtns">
            <button className="btn line mini" onClick={tickPassed}>Tick everyone who passed</button>
            <button className="btn line mini" onClick={() => { setCert({}); setMsg('All ticks cleared.'); }}>Clear ticks</button>
            <button className="btn line mini" onClick={download}>Download results (Excel)</button>
          </div>
        </div>
        <div className="sgcount"><b>{rows.length - absent}</b><span>tested</span></div>
        <div className="sgcount"><b className="green">{passed.length}</b><span>passed</span></div>
        <div className="sgcount"><b className={failed ? 'red' : ''}>{failed}</b><span>not passed</span></div>
        <div className="sgcount"><b>{absent}</b><span>absent</span></div>
      </div>

      <div className="sgtools">
        <div className="tabs">
          {[['all', 'All ' + rows.length], ['9', 'Class 9'], ['10', 'Class 10'], ['11', 'Class 11'], ['12', 'Class 12'], ['pass', 'Passed · ' + passed.length], ['fail', 'Not passed · ' + failed], ['cert', 'Certificate ticked · ' + ticked]].map(([k, t]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t}</button>
          ))}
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
                  <td><span className={'band ' + b.replace(' ', '').toLowerCase()}>{b}</span></td>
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
          : ok ? <>✓ {ticked} certificates ticked. Click Send to get them as one PDF to print.</>
          : <>Tick the students who should get a certificate. <i className="tsturn">This will turn green when you&rsquo;re ready.</i></>}</span>
        <span className="fmsg" role="status">{msg}</span>
        <button className="btn gold" onClick={() => ok ? setSent(true) : setMsg('Tick at least one student first.')}>Send certificates (PDF) <Arrow /></button>
      </div>
    </div>
  );
}
