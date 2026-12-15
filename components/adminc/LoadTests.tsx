'use client';
/* SVAI-13a (Version C) Load tests: 5 versions PER CLASS (Parke 12-15: each class's syllabus is different), 20 versions in all.
   The finished, reviewed versions arrive from the Question Workshop (a separate project). Each file names its reviewer and date;
   the site checks it and keeps that record. Upload and Lock work on screen only (sample). */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type V = { file: string; by: string; when: string; fix: string } | null;
const GRADES = [{ g: '9', c: 'CBSE 417' }, { g: '10', c: 'CBSE 417' }, { g: '11', c: 'CBSE 843' }, { g: '12', c: 'CBSE 843' }];
const QN = 120; // not final: 120 questions, 30 seconds each, 1 hour
// Sample: Class 9 drafts exist (questions thread) but are not reviewed yet, so the site shows "Needs review".
const START: V[][] = GRADES.map(({ g }) => [1, 2, 3, 4, 5].map(v => g === '9' ? { file: `SVAI Test Class 9 Version ${v} (draft, not reviewed).xlsx`, by: '', when: '', fix: 'No reviewer name or date' } : null));
const state = (x: V) => !x ? 'Not loaded' : x.fix ? (x.by ? 'Fix' : 'Needs review') : 'Loaded';

export default function LoadTests() {
  const [g, setG] = useState(START);
  const [open, setOpen] = useState<[number, number] | null>(null);
  const [busy, setBusy] = useState(false);
  const [locked, setLocked] = useState(false);
  const [msg, setMsg] = useState('');
  const x = open ? g[open[0]][open[1]] : null;
  const upload = () => {
    if (!open) return; const [r, v] = open; setBusy(true);
    setTimeout(() => {
      setG(old => old.map((row, i) => i !== r ? row : row.map((y, k) => k !== v ? y : { file: `SVAI Test Class ${GRADES[r].g} Version ${v + 1}.xlsx`, by: 'Reviewer A', when: '15 Dec', fix: '' })));
      setBusy(false); setMsg(`Class ${GRADES[r].g} Version ${v + 1}: ${QN} questions loaded, reviewed by Reviewer A, nothing to fix.`);
    }, 1200);
  };
  const lock = () => {
    if (g.some(r => r.some(y => !y || y.fix))) { setMsg('All 20 versions must be loaded and reviewed before the season can be locked.'); return; }
    setLocked(true); setMsg('All 20 versions locked for the season.');
  };
  const done = g.flat().filter(y => y && !y.fix).length;
  return (
    <>
      <div className="ahead">
        <div><h2>Load <em>tests</em></h2><p className="welcome">Each class has its own test, because each class has its own syllabus, and each test has 5 versions. The finished versions come from the Question Workshop, already reviewed. Click a version to upload it.</p></div>
        <button className="btn gold mini" style={{ whiteSpace: 'nowrap', flexShrink: 0, width: 'auto', minWidth: 'max-content', paddingLeft: 14, paddingRight: 14 }} onClick={lock} disabled={locked}>{locked ? 'Locked for the season' : 'Lock all versions'}</button>
      </div>
      <table className="tbl sm ctr">
        <thead><tr><th style={{ textAlign: 'left' }}>Test</th>{[1, 2, 3, 4, 5].map(v => <th key={v}>Version {v}</th>)}</tr></thead>
        <tbody>{GRADES.map((G, r) => <tr key={G.g}><td style={{ textAlign: 'left', whiteSpace: 'nowrap' }}><b>Class {G.g}</b> <span style={{ color: 'var(--soft)' }}>{G.c}</span></td>
          {g[r].map((y, v) => { const s = locked ? 'Locked' : state(y); return <td key={v}><button className={'vcell ' + (s === 'Loaded' || s === 'Locked' ? 'ok' : s === 'Not loaded' ? '' : 'warn') + (open && open[0] === r && open[1] === v ? ' on' : '')} onClick={() => setOpen([r, v])}>{s}{y?.by && <small>{y.by}, {y.when}</small>}</button></td>; })}</tr>)}</tbody>
      </table>
      <p className="amsg">{msg || `${done} of 20 versions loaded and reviewed. The site checks: 4 choices, exactly 1 correct answer, a unit on every question, no repeats, and a reviewer's name and date.`}</p>
      <SidePanel open={!!open}>
        {open && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>Class {GRADES[open[0]].g} &middot; Version {open[1] + 1}</h3>
          <p>{GRADES[open[0]].c} &middot; {QN} questions</p>
          {x ? <>
            <p>File: <b>{x.file}</b></p>
            <p>{x.by ? <>Reviewed by {x.by}, {x.when}.</> : <>Not reviewed yet: the file has no reviewer name or date.</>}</p>
            {x.fix && <p style={{ color: '#ffb98a' }}>To fix: {x.fix}. Send it back to the Question Workshop for review, then upload the reviewed file.</p>}
          </> : <p>Nothing loaded yet. Upload the reviewed file from the Question Workshop.</p>}
          {!locked && <div className="acts"><button className="btn gold mini" disabled={busy} onClick={upload}>{busy ? 'Checking…' : x ? 'Upload the reviewed file' : 'Upload'}</button><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>}
        </>}
      </SidePanel>
    </>
  );
}
