'use client';
/* SVAI-12 School-Student List: every student in every school. Sample season day 14 Jan. */
import SidePanel from '@/components/admin/SidePanel';
import { useMemo, useState } from 'react';
import { SCHOOLS, sampleKids, schoolName, Kid } from '@/lib/adminSample';
import type { HeadProps } from '@/components/adminc/CHead';

const pillOf = (t: Kid['taken']) => t === 'Yes' ? 'yes' : t === 'Absent' ? 'abs' : t === 'Booked' ? 'book' : '';

export default function StudentList({ head, lead, noCerts }: HeadProps & { noCerts?: boolean } = {}) {
  const all = useMemo(sampleKids, []);
  const [sc, setSc] = useState('all'), [gr, setGr] = useState('all'), [dt, setDt] = useState('all'), [st, setSt] = useState('all'), [q, setQ] = useState('');
  const [open, setOpen] = useState<Kid | null>(null), [dl, setDl] = useState('');
  const dates = Array.from(new Set(all.map(k => k.date).filter(Boolean)));
  const rows = all.filter(k => (sc === 'all' || k.school === sc) && (gr === 'all' || k.grade === gr) && (dt === 'all' || k.date === dt) && (st === 'all' || k.taken === st)
    && (!q || (k.name + ' ' + k.badge).toLowerCase().includes(q.toLowerCase())));
  const tested = rows.filter(k => k.taken === 'Yes').length, absent = rows.filter(k => k.taken === 'Absent').length;
  const download = () => {
    const head = 'Student,Badge,School,Grade,Test date,Slot,Version,Taken,Score,Certificate';
    const csv = [head, ...rows.map(k => [k.name, k.badge, '"' + schoolName(k.school) + '"', k.grade, k.date, k.slot, k.version, k.taken, k.score ?? '', k.cert].join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'SVAI students (sample).csv'; a.click();
    setDl(`Downloaded ${rows.length} rows. Logged: William Parke, 14 Jan, 3:12 PM.`);
  };
  return (
    <>
      <div className="ahead">
        <div>{head || <h2>All <em>students</em><span className="dayflag">Sample day: 14 Jan</span></h2>}{lead ? <p className="welcome">{lead}</p> : <p className="welcome">Every student in every school: who is booked, who has tested, scores and certificates.</p>}</div>
        <button className="btn line mini" onClick={download}>Download list</button>
      </div>
      <div className="filt">
        <select aria-label="School" value={sc} onChange={e => setSc(e.target.value)}><option value="all">All schools</option>{SCHOOLS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <select aria-label="Grade" value={gr} onChange={e => setGr(e.target.value)}><option value="all">All classes</option>{['9', '10', '11', '12'].map(g => <option key={g} value={g}>Class {g}</option>)}</select>
        <select aria-label="Test date" value={dt} onChange={e => setDt(e.target.value)}><option value="all">All test dates</option>{dates.map(d => <option key={d}>{d}</option>)}</select>
        <select aria-label="Status" value={st} onChange={e => setSt(e.target.value)}><option value="all">Any status</option>{['Yes', 'Absent', 'Booked', 'Not booked'].map(s => <option key={s} value={s}>{s === 'Yes' ? 'Tested' : s}</option>)}</select>
        <input className="find" placeholder="Search name or badge" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="listbox">
        <table className="tbl sm">
          <thead><tr><th>Student</th><th>Badge #</th><th>School</th><th>Class</th><th>Test date + slot</th><th>Version</th><th>Taken</th><th>Score</th><th>Certificate</th></tr></thead>
          <tbody>{rows.slice(0, 400).map(k => (
            <tr key={k.badge} className={'click' + (open?.badge === k.badge ? ' on' : '')} onClick={() => setOpen(k)}>
              <td>{k.name}</td><td>{k.badge}</td><td>{schoolName(k.school).split(',')[0]}</td><td>{k.grade}</td>
              <td>{k.date ? `${k.date} · ${k.slot}` : '—'}</td><td>{k.date ? 'V' + k.version : '—'}</td>
              <td><span className={'pill ' + pillOf(k.taken)}>{k.taken === 'Yes' ? 'Tested' : k.taken}</span></td>
              <td>{k.score === null ? '—' : k.score + '%'}</td><td>{k.cert || '—'}</td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={9} style={{ color: 'var(--soft)' }}>No students match.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="totals">{sc === 'all' ? 'All schools' : schoolName(sc)}: <b>{rows.length}</b> students, <b>{tested}</b> tested, <b>{absent}</b> absent. {dl && <span style={{ color: '#9fe0b2', marginLeft: 10 }}>{dl}</span>}</div>
      <SidePanel open={!!open}>
        {open && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{open.name}</h3>
          <p>{schoolName(open.school)}<br />Class {open.grade} &middot; Badge {open.badge}</p>
          <p>{open.date ? `Test: ${open.date}, ${open.slot} · Version ${open.version}` : 'No test slot yet'}</p>
          <p>Taken: <b style={{ color: 'var(--ivory)' }}>{open.taken === 'Yes' ? 'Tested' : open.taken}</b>{open.score !== null && <> &middot; Score <b style={{ color: 'var(--ivory)' }}>{open.score}%</b></>}</p>
          {open.sent && <p>Answers arrived: {open.sent}</p>}
          <p>Alerts from the test room: {open.taken === 'Yes' && open.badge.endsWith('7') ? 'left full screen once (2 sec), teacher noted it' : 'none'}</p>
          <p>Certificate: {open.cert || 'not made yet'}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '14px 0 4px' }}>SVAI note</h4>
          <textarea placeholder="Private note (only SVAI sees it). Details are changed by the principal." />
          <p style={{ fontSize: 12.5 }}>PINs are never shown here. Principals see scores only after SVAI releases them.</p>
        </>}
      </SidePanel>
    </>
  );
}
