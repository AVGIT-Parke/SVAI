'use client';
/* SVAI-13d (Version C) Test Live Monitor, as end-of-test REPORTS (Parke 12-15: nobody will watch live screens, and the school should
   tell us how its test went). When a session ends, the site writes its own report (who started, finished, dropped, alerts) and the
   teacher sends a short report (all fine / a problem). Anything needing SVAI shows here; SVAI emails or calls the school. Sample data. */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type R = { id: string; school: string; lab: string; when: string; st: 'Testing now' | 'Finished'; booked: number; started: number; done: number; absent: number; dropped: number; events: string[]; teacher: '' | 'All fine' | 'Problem'; note: string; mailed?: string };
const START: R[] = [
  { id: 's1', school: 'Delhi Public School', lab: 'Computer Lab 1', when: '14 Jan, 9:00', st: 'Finished', booked: 40, started: 39, done: 39, absent: 1, dropped: 0, events: [], teacher: 'All fine', note: 'Went smoothly.' },
  { id: 's2', school: 'Delhi Public School', lab: 'Computer Lab 2', when: '14 Jan, 11:00', st: 'Finished', booked: 40, started: 40, done: 37, absent: 0, dropped: 3, events: ['3 computers lost Wi-Fi for 4 to 9 minutes; answers arrived later', 'Badge DPS-1150 left the test screen twice'], teacher: 'Problem', note: 'Wi-Fi dropped in the back row around 11:30. Three students restarted.' },
  { id: 's3', school: 'Army Public School', lab: 'Lab 1', when: '14 Jan, 11:00', st: 'Finished', booked: 36, started: 34, done: 34, absent: 2, dropped: 0, events: [], teacher: 'All fine', note: '' },
  { id: 's4', school: 'Kendriya Vidyalaya', lab: 'Lab A', when: '14 Jan, 11:00', st: 'Finished', booked: 35, started: 33, done: 33, absent: 2, dropped: 0, events: ['Room started 14 minutes late'], teacher: '', note: '' },
  { id: 's5', school: 'National Public School', lab: 'Computer Lab 3', when: '14 Jan, 1:00', st: 'Testing now', booked: 38, started: 38, done: 0, absent: 0, dropped: 0, events: [], teacher: '', note: '' },
  { id: 's6', school: 'Army Public School', lab: 'Lab 2', when: '14 Jan, 1:00', st: 'Testing now', booked: 30, started: 27, done: 0, absent: 3, dropped: 0, events: [], teacher: '', note: '' },
];
const needs = (r: R) => r.st === 'Finished' && !r.mailed && (r.teacher === 'Problem' || r.events.length > 0 || r.teacher === '');

export default function TestReports() {
  const [rs, setRs] = useState(START);
  const [open, setOpen] = useState<string | null>(null);
  const [show, setShow] = useState<'all' | 'look' | 'now'>('all');
  const [msg, setMsg] = useState('');
  const r = rs.find(x => x.id === open);
  const list = rs.filter(x => show === 'all' || (show === 'look' ? needs(x) : x.st === 'Testing now'));
  const mail = () => { setRs(rs.map(x => x.id === open ? { ...x, mailed: '14 Jan, 2:40 PM' } : x)); setMsg(`Email sent to ${r!.school}: “About your test on ${r!.when}”. It also goes to India if you copy them.`); setOpen(null); };
  return (
    <>
      <div className="ahead">
        <div><h2>Test Live <em>Monitor</em><span className="dayflag">Sample test day: 14 Jan</span></h2>
          <p className="welcome">You don’t watch tests live. When each session ends, the site writes its own report and the teacher sends a short one. Anything that needs you shows here, and you get one email at the end of the day.</p></div>
      </div>
      <div className="trbar"><span className="trchips">{([['all', 'All sessions', rs.length], ['look', 'Needs a look', rs.filter(needs).length], ['now', 'Testing now', rs.filter(x => x.st === 'Testing now').length]] as const).map(([k, l, n]) =>
        <button key={k} className={'invchip' + (show === k ? ' on' : '')} onClick={() => setShow(k)}>{l} ({n})</button>)}</span></div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 360px)' }}>
        <table className="tbl sm ctr">
          <thead><tr><th style={{ textAlign: 'left' }}>School</th><th>Lab</th><th>Session</th><th>Status</th><th>Started</th><th>Finished</th><th>Absent</th><th>Site report</th><th>Teacher report</th></tr></thead>
          <tbody>{list.map(x => <tr key={x.id} className={'click' + (x.id === open ? ' on' : '')} onClick={() => setOpen(x.id)}>
            <td style={{ textAlign: 'left' }}>{x.school}</td><td>{x.lab}</td><td>{x.when}</td><td>{x.st}</td><td>{x.started} of {x.booked}</td><td>{x.st === 'Finished' ? x.done : '—'}</td><td>{x.absent}</td>
            <td>{x.st !== 'Finished' ? '—' : x.events.length ? <span className="pill book">{x.events.length} to look at</span> : <span className="pill yes">Clean</span>}</td>
            <td>{x.st !== 'Finished' ? '—' : x.mailed ? <span className="pill">Emailed</span> : x.teacher === 'All fine' ? <span className="pill yes">All fine</span> : x.teacher === 'Problem' ? <span className="pill book">Problem</span> : <span className="pill book">Not sent</span>}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="amsg">{msg || 'Click a session to read both reports.'}</p>
      <SidePanel open={!!r} wide>
        {r && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{r.school} &middot; {r.lab}</h3>
          <p>{r.when} &middot; {r.st}</p>
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '10px 0 4px' }}>Site report</h4>
          <p style={{ margin: 0 }}>{r.started} of {r.booked} started{r.st === 'Finished' ? `, ${r.done} finished` : ''}, {r.absent} absent{r.dropped ? `, ${r.dropped} lost their connection` : ''}.</p>
          {r.events.length ? <ul style={{ margin: '4px 0 0 18px' }}>{r.events.map(e => <li key={e}>{e}</li>)}</ul> : r.st === 'Finished' && <p style={{ margin: '4px 0 0' }}>Nothing unusual.</p>}
          <h4 style={{ font: '600 13px var(--mf),serif', color: 'var(--gold2)', margin: '12px 0 4px' }}>Teacher report</h4>
          <p style={{ margin: 0 }}>{r.st !== 'Finished' ? 'Arrives when the session ends.' : r.teacher ? <><b>{r.teacher}.</b> {r.note}</> : 'Not sent yet. The teacher is asked for it when the test ends.'}</p>
          {r.mailed && <p style={{ marginTop: 8 }}>Emailed the school {r.mailed}.</p>}
          <div className="acts">{r.st === 'Finished' && !r.mailed && <button className="btn gold mini" onClick={mail}>Email the school</button>}<button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
        </>}
      </SidePanel>
    </>
  );
}
