'use client';
/* SVAI-13d (Version C) Create tests: the site builds 5 versions of each test from the loaded questions, balanced by unit.
   A reviewer spot-checks 10 random questions per version and signs it off; then all versions are locked. Sample data. */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type V = { test: string; v: number; built: boolean; spot: number; by: string };
const SPOT = [
  'Which stage of the AI project cycle comes first?', 'A school records each student’s height. What kind of data is this?', 'Which task needs computer vision?',
  'Ravi collects data only from his friends. What is the problem?', 'Which of these is an example of AI in daily life in India?', 'An image is stored as a grid of numbers. Each number is a:',
  'Which is the best way to show how marks change across a term?', 'An AI system gives a confident but false answer. This is called:', 'A camera at a toll booth reads number plates. Which AI domain is this?', 'What does a model learn from during training?',
];
const START: V[] = ['CBSE 417', 'CBSE 843'].flatMap((test, t) => [1, 2, 3, 4, 5].map(v => ({ test, v, built: t === 0, spot: t === 0 && v <= 2 ? 10 : 0, by: t === 0 && v <= 2 ? 'Reviewer A, 14 Dec' : '' })));
const QN = 120; // not final (SVAI-6): 120 questions, 30 seconds each, 1 hour

export default function CreateTests() {
  const [vs, setVs] = useState(START);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<boolean[]>([]);
  const [name, setName] = useState('');
  const [locked, setLocked] = useState(false);
  const [msg, setMsg] = useState('');
  const x = open === null ? null : vs[open];
  const status = (v: V) => locked ? 'Locked' : v.by ? 'Signed off' : v.built ? 'Built: needs check' : 'Not built';
  const build = (test: string) => { setVs(vs.map(v => v.test === test ? { ...v, built: true } : v)); setMsg(`${test}: 5 versions built, ${QN} questions each, balanced by unit.`); };
  const openV = (i: number) => { if (!vs[i].built) { setMsg('Build this test’s versions first.'); return; } setOpen(i); setSeen(SPOT.map(() => vs[i].spot === 10)); setName(''); };
  const sign = () => { setVs(vs.map((v, i) => i === open ? { ...v, spot: 10, by: name.trim() + ', 15 Dec' } : v)); setMsg(`${x!.test} Version ${x!.v} signed off by ${name.trim()}.`); setOpen(null); };
  const lock = () => { if (vs.some(v => !v.by)) { setMsg('Every version needs a sign-off before the season can be locked.'); return; } setLocked(true); setMsg('All 10 versions locked for the season.'); };
  return (
    <>
      <div className="ahead">
        <div><h2>Create <em>tests</em></h2><p className="welcome">The site builds 5 versions of each test from the loaded questions, balanced by unit. A reviewer checks 10 random questions in each version and signs it off.</p></div>
        <button className="btn gold mini" style={{ whiteSpace: 'nowrap', flexShrink: 0, width: 'auto', minWidth: 'max-content', paddingLeft: 14, paddingRight: 14 }} onClick={lock} disabled={locked}>{locked ? 'Locked for the season' : 'Lock all versions'}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>{['CBSE 417', 'CBSE 843'].map(test => { const built = vs.find(v => v.test === test)!.built; return <div key={test}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '0 0 4px', minHeight: 30 }}><b style={{ color: 'var(--gold2)' }}>{test}</b>
          {built ? <span style={{ color: 'var(--soft)', fontSize: 13 }}>{QN} questions per version &middot; balanced by unit ✓</span> : <button className="btn line mini" onClick={() => build(test)}>Build 5 versions</button>}</div>
        <table className="tbl sm ctr">
          <thead><tr><th>Version</th><th>Spot check</th><th>Signed off by</th><th>Status</th></tr></thead>
          <tbody>{vs.map((v, i) => v.test !== test ? null : <tr key={i} className="click" onClick={() => openV(i)}>
            <td>Version {v.v}</td><td>{v.built ? `${v.spot} of 10` : '—'}</td><td>{v.by || '—'}</td>
            <td><span className={'pill ' + (v.by ? 'yes' : v.built ? 'book' : '')}>{status(v)}</span></td></tr>)}</tbody>
        </table>
      </div>; })}</div>
      <p className="amsg">{msg || 'Click a version to do its spot check and sign it off.'}</p>
      <SidePanel open={!!x} wide>
        {x && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{x.test} Version {x.v}: spot check</h3>
          <p>Read these 10 random questions. Tick each one that reads well. If one is wrong, report it: it goes back to Question generation.</p>
          <div style={{ maxHeight: 'calc(100vh - 380px)', overflow: 'auto' }}>
            <table className="tbl sm"><tbody>{SPOT.map((q, i) => <tr key={i}><td style={{ width: 26 }}><input type="checkbox" checked={!!seen[i]} onChange={() => setSeen(seen.map((s, k) => k === i ? !s : s))} aria-label={'Checked question ' + (i + 1)} /></td><td>{q}</td>
              <td style={{ width: 70 }}><button className="mini2" onClick={() => setMsg(`Question reported for ${x.test} Version ${x.v}. It goes back to Question generation.`)}>Report</button></td></tr>)}</tbody></table>
          </div>
          <p style={{ margin: '8px 0 4px' }}>{seen.filter(Boolean).length} of 10 checked</p>
          {x.by ? <p>Signed off by {x.by}.</p> : <>
            <input className="invfind" placeholder="Reviewer’s name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', margin: '0 0 6px' }} />
            <div className="acts"><button className="btn gold mini" disabled={seen.filter(Boolean).length < 10 || !name.trim()} onClick={sign}>Sign off this version</button><button className="btn line mini" onClick={() => setOpen(null)}>Cancel</button></div>
          </>}
        </>}
      </SidePanel>
    </>
  );
}
