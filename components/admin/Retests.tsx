'use client';
/* SVAI-17c Retests: students who did not pass or were absent get a retest (William 12-11). SVAI offers a date; the principal books the students. */
import { useMemo, useState } from 'react';
import { sampleKids, schoolName } from '@/lib/adminSample';
export default function Retests() {
  const kids = useMemo(() => sampleKids().filter(k => k.taken === 'Absent' || (k.score !== null && k.score < 50)), []);
  const by = Array.from(new Set(kids.map(k => k.school))).map(s => ({ s, abs: kids.filter(k => k.school === s && k.taken === 'Absent').length, low: kids.filter(k => k.school === s && k.taken !== 'Absent').length }));
  const [dates, setDates] = useState<Record<string, string>>({}), [msg, setMsg] = useState('');
  return (
    <>
      <h2>Retests<span className="dayflag">Sample day: 14 Jan</span></h2>
      <p className="welcome">Students who did not pass, or were absent, get one retest. Offer each school a retest date; the principal then books the students into it. Retests use a different version.</p>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>School</th><th>Absent</th><th>Did not pass</th><th>Retest date offered</th><th></th></tr></thead>
          <tbody>{by.map(r => (
            <tr key={r.s}><td>{schoolName(r.s).split(',')[0]}</td><td>{r.abs}</td><td>{r.low}</td>
              <td><select className="pvsel" style={{ height: 28 }} value={dates[r.s] || ''} onChange={e => setDates({ ...dates, [r.s]: e.target.value })}><option value="">choose</option>{['3 Feb', '4 Feb', '5 Feb', '6 Feb'].map(d => <option key={d}>{d}</option>)}</select></td>
              <td><button className="mini2" disabled={!dates[r.s]} onClick={() => setMsg(`Retest on ${dates[r.s]} offered to ${schoolName(r.s).split(',')[0]} for ${r.abs + r.low} students. The principal has been emailed.`)}>Offer to principal</button></td></tr>))}</tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg}</p>
      <p style={{ margin: '4px 0 0', fontSize: 12.5, color: '#8d93b5' }}>Open: does a retest cost the school extra? Is there one shared retest week (e.g. 3 to 6 Feb) or a date per school?</p>
    </>
  );
}
