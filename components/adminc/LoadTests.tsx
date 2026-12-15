'use client';
/* SVAI-13a (Version C) Load tests: the finished, reviewed test versions arrive from the Question Workshop (a separate project).
   Each file names its reviewer and date; the site checks it and keeps that record. Upload and Lock work on screen only (sample). */
import { useState } from 'react';

type V = { file: string; by: string; when: string; good: boolean; note: string };
const TESTS = ['CBSE 417', 'CBSE 843'];
const QN = 120; // not final (SVAI-6): 120 questions, 30 seconds each, 1 hour
const START: (V | null)[][] = [
  [1, 2, 3, 4, 5].map(v => v <= 3 ? { file: `417 Version ${v}.xlsx`, by: 'Reviewer A', when: '14 Dec', good: true, note: '' } : null),
  [1, 2, 3, 4, 5].map(v => v === 1 ? { file: '843 Version 1.xlsx', by: 'Reviewer B', when: '14 Dec', good: false, note: 'row 17' } : null),
];

export default function LoadTests() {
  const [g, setG] = useState(START);
  const [busy, setBusy] = useState('');
  const [locked, setLocked] = useState(false);
  const [msg, setMsg] = useState('');
  const upload = (t: number, v: number) => {
    setBusy(t + '-' + v); setMsg('');
    setTimeout(() => {
      setG(old => old.map((r, i) => i !== t ? r : r.map((x, k) => k !== v ? x : { file: `${TESTS[t].slice(5)} Version ${v + 1}.xlsx`, by: t ? 'Reviewer B' : 'Reviewer A', when: '15 Dec', good: true, note: '' })));
      setBusy(''); setMsg(`${TESTS[t]} Version ${v + 1}: ${QN} questions loaded, reviewed by ${t ? 'Reviewer B' : 'Reviewer A'}, nothing to fix.`);
    }, 1200);
  };
  const lock = () => {
    if (g.some(r => r.some(x => !x || !x.good))) { setMsg('Every version must be loaded with nothing to fix before the season can be locked.'); return; }
    setLocked(true); setMsg('All 10 versions locked for the season.');
  };
  return (
    <>
      <div className="ahead">
        <div><h2>Load <em>tests</em></h2><p className="welcome">The finished tests come from the Question Workshop, already written and reviewed. Upload each version here. The site checks every question and keeps who reviewed it and when.</p></div>
        <button className="btn gold mini" style={{ whiteSpace: 'nowrap', flexShrink: 0, width: 'auto', minWidth: 'max-content', paddingLeft: 14, paddingRight: 14 }} onClick={lock} disabled={locked}>{locked ? 'Locked for the season' : 'Lock all versions'}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>{TESTS.map((T, t) => <div key={T}>
        <b style={{ color: 'var(--gold2)' }}>{T}</b> <span style={{ color: 'var(--soft)', fontSize: 13 }}>{t ? 'Classes 11 and 12' : 'Classes 9 and 10'} &middot; {QN} questions per version</span>
        <table className="tbl sm" style={{ marginTop: 4 }}>
          <thead><tr><th>Version</th><th>Reviewed by</th><th>Check</th><th></th></tr></thead>
          <tbody>{g[t].map((x, v) => <tr key={v}><td style={{ whiteSpace: 'nowrap' }}>Version {v + 1}</td><td style={{ whiteSpace: 'nowrap' }}>{x ? `${x.by}, ${x.when}` : '—'}</td>
            <td>{!x ? <span className="pill">Not loaded</span> : x.good ? <span className="pill yes">{locked ? 'Locked' : 'Loaded'}</span> : <span className="pill book" title={'Fix ' + x.note + ': no correct answer'}>Fix {x.note}</span>}</td>
            <td style={{ textAlign: 'right' }}>{!locked && <button className="mini2" disabled={!!busy} onClick={() => upload(t, v)}>{busy === t + '-' + v ? 'Checking…' : x ? 'Replace' : 'Upload'}</button>}</td></tr>)}</tbody>
        </table>
      </div>)}</div>
      <p className="amsg">{msg || 'The site checks: 4 choices, exactly 1 correct answer, a unit on every question, no repeats, and a reviewer’s name and date.'}</p>
    </>
  );
}
