'use client';
/* SVAI-13a (Version C) Test Loading: 5 versions PER CLASS (each class has its own syllabus), 20 versions in all.
   Parke 12-15: this is where the site first meets a test, so a loaded test counts as reviewed: Not loaded or Loaded only.
   Every file must follow the SVAI Test File Format (one fixed layout); a file that breaks it is not loaded. Sample data. */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

const GRADES = [{ g: '9', c: 'CBSE 417' }, { g: '10', c: 'CBSE 417' }, { g: '11', c: 'CBSE 843' }, { g: '12', c: 'CBSE 843' }];
const QN = 120; // not final: 120 questions, 30 seconds each, 1 hour
export const FORMAT: [string, string][] = [
  ['Question ID', 'Unique, e.g. G9-12-F05-V3'], ['Class', '9, 10, 11 or 12'], ['Version', '1 to 5'], ['Unit', 'Syllabus unit number and name'],
  ['Difficulty', 'Easy, Medium or Hard'], ['Question', 'The question text'], ['Choice A', ''], ['Choice B', ''], ['Choice C', ''], ['Choice D', ''], ['Correct', 'A, B, C or D'],
];
type V = { file: string; when: string } | null;
const START: V[][] = GRADES.map(({ g }) => [1, 2, 3, 4, 5].map(v => g === '9' && v <= 3 ? { file: `SVAI Test Class 9 Version ${v}.xlsx`, when: '15 Dec' } : null));

export default function LoadTests() {
  const [g, setG] = useState(START);
  const [open, setOpen] = useState<[number, number] | 'format' | null>(null);
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [locked, setLocked] = useState(false);
  const [ask, setAsk] = useState(false);
  const [msg, setMsg] = useState<{ t: string; warn?: boolean }>({ t: '' });
  const cell = Array.isArray(open) ? open : null;
  const x = cell ? g[cell[0]][cell[1]] : null;
  const upload = () => {
    if (!cell) return; const [r, v] = cell; setBusy(true);
    setTimeout(() => {
      setBusy(false);
      // sample: the first upload of Class 12 Version 5 shows what a file that breaks the format looks like
      if (r === 3 && v === 4 && !tried) { setTried(true); setMsg({ t: 'Class 12 Version 5 was NOT loaded: row 17 has no correct answer, row 40 has only 3 choices. Fix the file and upload it again.', warn: true }); return; }
      setG(old => old.map((row, i) => i !== r ? row : row.map((y, k) => k !== v ? y : { file: `SVAI Test Class ${GRADES[r].g} Version ${v + 1}.xlsx`, when: '15 Dec' })));
      setMsg({ t: `Class ${GRADES[r].g} Version ${v + 1}: ${QN} questions loaded.` }); setOpen(null);
    }, 1200);
  };
  const unload = () => {
    if (!cell) return; const [r, v] = cell;
    setG(old => old.map((row, i) => i !== r ? row : row.map((y, k) => k !== v ? y : null)));
    setMsg({ t: `Class ${GRADES[r].g} Version ${v + 1} unloaded. No student gets this version until a file is loaded again.` }); setAsk(false); setOpen(null);
  };
  const lock = () => {
    if (g.some(r => r.some(y => !y))) { setMsg({ t: 'All 20 versions must be loaded before the season can be locked.', warn: true }); return; }
    setLocked(true); setMsg({ t: 'All 20 versions locked for the season.' });
  };
  const done = g.flat().filter(Boolean).length;
  return (
    <>
      <div className="ahead">
        <div><h2>Test <em>Loading</em></h2><p className="welcome">Each class has its own test and each test has 5 versions: 20 in all. Tests arrive finished and reviewed, in the SVAI Test File Format. A file that breaks the format is not loaded. Click a version to load or unload it. Lock all versions only at the very end, when every test is final.</p></div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button className="btn line mini" style={{ whiteSpace: 'nowrap', width: 'auto' }} onClick={() => setOpen('format')}>File format</button>
          <button className="btn gold mini" style={{ whiteSpace: 'nowrap', width: 'auto', paddingLeft: 14, paddingRight: 14 }} onClick={lock} disabled={locked}>{locked ? 'Locked for the season' : 'Lock all versions'}</button>
        </div>
      </div>
      <table className="tbl sm ctr">
        <thead><tr><th style={{ textAlign: 'left' }}>Test</th>{[1, 2, 3, 4, 5].map(v => <th key={v}>Version {v}</th>)}</tr></thead>
        <tbody>{GRADES.map((G, r) => <tr key={G.g}><td style={{ textAlign: 'left', whiteSpace: 'nowrap' }}><b>Class {G.g}</b> <span style={{ color: 'var(--soft)' }}>{G.c}</span></td>
          {g[r].map((y, v) => { const s = locked ? 'Locked' : y ? 'Loaded' : 'Not loaded'; return <td key={v}><button className={'vcell ' + (y ? 'ok' : '') + (cell && cell[0] === r && cell[1] === v ? ' on' : '')} onClick={() => { setAsk(false); setOpen([r, v]); }}>{s}{y && <small>{y.when}</small>}</button></td>; })}</tr>)}</tbody>
      </table>
      <p className="amsg" style={msg.warn ? { color: '#ffb98a' } : undefined}>{msg.t || `${done} of 20 versions loaded.`}</p>
      <SidePanel open={!!open} wide={open === 'format'}>
        {open === 'format' && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>SVAI Test File Format</h3>
          <p>One Excel file per version, named like <b>SVAI Test Class 9 Version 1.xlsx</b>. One sheet. Row 1 holds these column names, then one row per question: {QN} rows.</p>
          <table className="tbl sm"><thead><tr><th>Column</th><th>What goes in it</th></tr></thead><tbody>{FORMAT.map(([c, w]) => <tr key={c}><td>{c}</td><td>{w}</td></tr>)}</tbody></table>
          <p style={{ marginTop: 8 }}>The site checks every row: 4 choices, exactly 1 correct letter, a unit, no repeated questions, and the class and version matching the file name.</p>
          <div className="acts"><button className="btn line mini" onClick={() => setMsg({ t: 'Template downloaded: SVAI Test File Format template.xlsx. (Sample: no file in the draft.)' })}>Download template</button><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
        </>}
        {cell && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>Class {GRADES[cell[0]].g} &middot; Version {cell[1] + 1}</h3>
          <p>{GRADES[cell[0]].c} &middot; {QN} questions</p>
          {x ? <p>Loaded {x.when} from <b>{x.file}</b>. Loading a new file replaces it.</p> : <p>Not loaded yet. Pick the file <b>SVAI Test Class {GRADES[cell[0]].g} Version {cell[1] + 1}.xlsx</b>.</p>}
          {msg.warn && <p style={{ color: '#ffb98a' }}>{msg.t}</p>}
          {!locked && ask && <p style={{ color: '#ffb98a' }}>Unload this version? Students can't get it until a file is loaded again.</p>}
          {!locked && ask && <div className="acts"><button className="btn gold mini" onClick={unload}>Yes, unload it</button><button className="btn line mini" onClick={() => setAsk(false)}>Keep it</button></div>}
          {locked && <p>The season is locked, so this version can't be changed or unloaded.</p>}
          {!locked && !ask && <div className="acts"><button className="btn gold mini" disabled={busy} onClick={upload}>{busy ? 'Checking…' : x ? 'Load a new file' : 'Load file'}</button>{x && <button className="btn line mini" onClick={() => setAsk(true)}>Unload</button>}<button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>}
        </>}
      </SidePanel>
    </>
  );
}
