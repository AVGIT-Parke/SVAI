'use client';
/* SVAI-12b (Version C) Completed Student Tests (Parke 12-14): only students whose test session has finished.
   Test status: Tested / Absent / Incomplete (cut short, or answers not arrived). Certificate: Released / Not released.
   Matches SVAI-12a sample: Army Public + KV 9:30 released, KV 11:00 on hold, DPS held (3 answers waiting at 11:00). */
import SidePanel from '@/components/admin/SidePanel';
import { useMemo, useState } from 'react';
import { SCHOOLS, sampleKids, schoolName } from '@/lib/adminSample';

type TS = 'Tested' | 'Absent' | 'Incomplete';
type Row = { badge: string; name: string; school: string; grade: string; date: string; slot: string; version: number; ts: TS; score: number | null; cert: 'Released' | 'Not released'; arrived: string; why: string };
const pill: Record<TS, string> = { Tested: 'yes', Absent: 'abs', Incomplete: 'book' };

function build(): Row[] {
  let waiting = 0;
  return sampleKids().filter(k => k.taken === 'Yes' || k.taken === 'Absent').map(k => {
    let ts: TS = k.taken === 'Absent' ? 'Absent' : 'Tested', score = k.score, arrived = k.sent, why = '';
    if (ts === 'Tested' && k.school === 'dps' && k.slot === '11:00' && waiting < 3) { waiting++; ts = 'Incomplete'; score = null; arrived = ''; why = 'Computer 14 lost Wi-Fi: the answers are saved on that computer and have not arrived yet.'; }
    const sessionOut = k.school === 'aps' || (k.school === 'kvh' && k.slot === '9:30');
    return { badge: k.badge, name: k.name, school: k.school, grade: k.grade, date: k.date, slot: k.slot, version: k.version, ts, score, arrived, why, cert: sessionOut && ts === 'Tested' ? 'Released' : 'Not released' };
  });
}

export default function CompletedStudents() {
  const all = useMemo(build, []);
  const [sc, setSc] = useState('all'), [gr, setGr] = useState('all'), [dt, setDt] = useState('all'), [st, setSt] = useState('all'), [ce, setCe] = useState('all'), [q, setQ] = useState('');
  const [open, setOpen] = useState<Row | null>(null), [dl, setDl] = useState('');
  const dates = Array.from(new Set(all.map(k => k.date)));
  const rows = all.filter(k => (sc === 'all' || k.school === sc) && (gr === 'all' || k.grade === gr) && (dt === 'all' || k.date === dt) && (st === 'all' || k.ts === st) && (ce === 'all' || k.cert === ce)
    && (!q || (k.name + ' ' + k.badge).toLowerCase().includes(q.toLowerCase())));
  const n = (t: TS) => rows.filter(k => k.ts === t).length;
  const download = () => {
    const head = 'Student,Badge,School,Class,Test date,Slot,Version,Test status,Score,Certificate';
    const csv = [head, ...rows.map(k => [k.name, k.badge, '"' + schoolName(k.school) + '"', k.grade, k.date, k.slot, 'V' + k.version, k.ts, k.score ?? '', k.cert].join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'SVAI completed student tests (sample).csv'; a.click();
    setDl(`Downloaded ${rows.length} rows (opens in Excel).`);
  };
  return (
    <>
      <div className="ahead">
        <div><h2>Completed <em>Student Tests</em><span className="dayflag">Sample day: 14 Jan, 3 PM</span></h2><p className="welcome">The status and data of every student in every school who logged in and tested. Absent and incomplete students stay on the list so they get a retest.</p></div>
        <button className="btn line mini" onClick={download}>Download list</button>
      </div>
      <div className="filt">
        <select aria-label="School" value={sc} onChange={e => setSc(e.target.value)}><option value="all">All schools</option>{SCHOOLS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <select aria-label="Class" value={gr} onChange={e => setGr(e.target.value)}><option value="all">All classes</option>{['9', '10', '11', '12'].map(g => <option key={g} value={g}>Class {g}</option>)}</select>
        <select aria-label="Test date" value={dt} onChange={e => setDt(e.target.value)}><option value="all">All test dates</option>{dates.map(d => <option key={d}>{d}</option>)}</select>
        <select aria-label="Test status" value={st} onChange={e => setSt(e.target.value)}><option value="all">Any test status</option>{['Tested', 'Absent', 'Incomplete'].map(s => <option key={s}>{s}</option>)}</select>
        <select aria-label="Certificate" value={ce} onChange={e => setCe(e.target.value)}><option value="all">Any certificate</option><option>Released</option><option>Not released</option></select>
        <input className="find" placeholder="Search name or badge" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="listbox">
        <table className="tbl sm">
          <thead><tr><th>Student</th><th>Badge #</th><th>School</th><th>Class</th><th>Test date + slot</th><th>Version</th><th>Test status</th><th>Score</th><th>Certificate</th></tr></thead>
          <tbody>{rows.slice(0, 400).map(k => (
            <tr key={k.badge} className={'click' + (open?.badge === k.badge ? ' on' : '')} onClick={() => setOpen(k)}>
              <td>{k.name}</td><td>{k.badge}</td><td>{schoolName(k.school).split(',')[0]}</td><td>{k.grade}</td>
              <td>{k.date} · {k.slot}</td><td>V{k.version}</td>
              <td><span className={'pill ' + pill[k.ts]}>{k.ts}</span></td>
              <td>{k.score === null ? '—' : k.score + '%'}</td><td style={{ color: k.cert === 'Released' ? '#9fe0b2' : 'var(--soft)' }}>{k.cert}</td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={9} style={{ color: 'var(--soft)' }}>No students match.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="totals">{sc === 'all' ? 'All schools' : schoolName(sc)}: <b>{rows.length}</b> students, <b>{n('Tested')}</b> tested, <b>{n('Absent')}</b> absent, <b>{n('Incomplete')}</b> incomplete. {dl && <span style={{ color: '#9fe0b2', marginLeft: 10 }}>{dl}</span>}</div>
      <SidePanel open={!!open}>
        {open && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{open.name}</h3>
          <p>{schoolName(open.school)}<br />Class {open.grade} &middot; Badge {open.badge}</p>
          <p>Test: {open.date}, {open.slot} &middot; Version {open.version}</p>
          <p>Test status: <b style={{ color: 'var(--ivory)' }}>{open.ts}</b>{open.score !== null && <> &middot; Score <b style={{ color: 'var(--ivory)' }}>{open.score}%</b></>}</p>
          {open.arrived && <p>Answers arrived: {open.arrived}</p>}
          {open.why && <p style={{ color: '#ffb98a' }}>{open.why}</p>}
          {open.ts === 'Absent' && <p>Booked but did not come. Will be offered a retest (SVAI-12d).</p>}
          <p>Needs a look: {open.ts === 'Tested' && open.badge.endsWith('7') ? 'left the test screen once (2 sec), teacher noted it' : 'nothing'}</p>
          <p>Certificate: <b style={{ color: open.cert === 'Released' ? '#9fe0b2' : 'var(--ivory)' }}>{open.cert}</b>{open.cert === 'Not released' && open.ts === 'Tested' ? ' (the session is not released yet: see Completed School Tests)' : ''}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '14px 0 4px' }}>SVAI note</h4>
          <textarea placeholder="Private note (only SVAI sees it). Student details are changed by the principal." />
          <p style={{ fontSize: 12.5 }}>Principals see scores only after SVAI releases the session.</p>
        </>}
      </SidePanel>
    </>
  );
}
