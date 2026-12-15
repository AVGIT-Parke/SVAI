'use client';
/* SVAI-14b Who got which test: how many students got each version, school by school, and a badge lookup. Sample day 14 Jan. */
import { useMemo, useState } from 'react';
import { SCHOOLS, sampleKids } from '@/lib/adminSample';
export default function WhoGotWhich() {
  const kids = useMemo(sampleKids, []);
  const [q, setQ] = useState('');
  const course = (g: string) => 'Class ' + g; // 5 versions per class (Parke 12-15)
  const hit = q.trim() ? kids.find(k => k.badge.toLowerCase() === q.trim().toLowerCase()) : null;
  const rows = SCHOOLS.map(s => {
    const mine = kids.filter(k => k.school === s.id && k.date);
    return { s, c: ['9', '10', '11', '12'].map(g => [1, 2, 3, 4, 5].map(v => mine.filter(k => k.grade === g && k.version === v).length)) };
  });
  return (
    <>
      <div className="ahead">
        <div><h2>Who got which <em>test</em><span className="dayflag">Sample day: 14 Jan</span></h2><p className="welcome">Each booked student is given one of the five versions of their class’s test. The site spreads them evenly, so neighbours rarely share a version.</p></div>
      </div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 330px)' }}>
        <table className="tbl sm ctr">
          <thead><tr><th rowSpan={2}>School</th>{['9', '10', '11', '12'].map(g => <th key={g} colSpan={5}>Class {g}</th>)}</tr><tr>{['9', '10', '11', '12'].map(g => [1, 2, 3, 4, 5].map(v => <th key={g + v} style={{ fontSize: 11 }}>V{v}</th>))}</tr></thead>
          <tbody>{rows.map(r => <tr key={r.s.id}><td>{r.s.name.split(',')[0]}</td>{r.c.flat().map((n, i) => <td key={i} style={{ color: n ? 'var(--ivory)' : '#5d638a' }}>{n || '—'}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="box" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <h4 style={{ margin: 0 }}>Find a student</h4>
        <input className="find" placeholder="Badge, e.g. DPS-1004" value={q} onChange={e => setQ(e.target.value)} />
        <span style={{ fontSize: 14, color: 'var(--soft)' }}>{hit ? <>{hit.name} &middot; Class {hit.grade} &middot; <b style={{ color: 'var(--ivory)' }}>{course(hit.grade)} Version {hit.version}</b> &middot; {hit.date ? `${hit.date}, ${hit.slot}` : 'not booked yet'}</> : q.trim() ? 'No student with that badge.' : 'Type a badge number to see which version that student got.'}</span>
      </div>
    </>
  );
}
