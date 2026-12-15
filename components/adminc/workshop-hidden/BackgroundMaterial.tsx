'use client';
/* SVAI-13a (Version C) Background material: the reference books and syllabus maps the questions are written from.
   Reference only: questions are written new, never copied. Sample data mirrors the questions thread (SVAI-6). */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type M = { id: string; name: string; test: string; kind: string; pages: string; st: 'Loaded' | 'Waiting on your OK' | 'OK' | 'Missing'; added: string; about: string; units?: [string, number][] };
const START: M[] = [
  { id: 'h9', name: 'Class IX Facilitator Handbook 2025', test: 'CBSE 417', kind: 'Handbook', pages: '137', st: 'Loaded', added: '6 Dec', about: 'Official CBSE handbook for Class 9. Used to see what each unit teaches and the style of its questions.' },
  { id: 'h10', name: 'Class X Facilitator Handbook 2025', test: 'CBSE 417', kind: 'Handbook', pages: '181', st: 'Loaded', added: '6 Dec', about: 'Official CBSE handbook for Class 10. Used to see what each unit teaches and the style of its questions.' },
  { id: 'm910', name: 'Syllabus map, Classes 9 and 10', test: 'CBSE 417', kind: 'Syllabus map', pages: 'v1', st: 'Waiting on your OK', added: '6 Dec', about: 'How many questions come from each unit, by the hours CBSE gives it. The test is built to match.',
    units: [['AI reflection, project cycle and ethics', 22], ['Data literacy', 18], ['Maths for AI', 14], ['Generative AI', 12], ['Computer vision', 12], ['Natural language processing', 12], ['Evaluating models', 10]] },
  { id: 'h11', name: 'Class XI unit files 1 to 8', test: 'CBSE 843', kind: 'Handbook', pages: '147', st: 'Loaded', added: '7 Dec', about: 'Official CBSE Class 11 material, eight units.' },
  { id: 'h12', name: 'Class XII Student Handbook 2025-26', test: 'CBSE 843', kind: 'Handbook', pages: '169', st: 'Loaded', added: '7 Dec', about: 'Official CBSE and IBM handbook for Class 12, eight units.' },
  { id: 'ck', name: 'Projects Cookbook, Classes XI and XII', test: 'CBSE 843', kind: 'Cookbook', pages: '—', st: 'Loaded', added: '7 Dec', about: 'Project ideas for Classes 11 and 12. Used for scenario ideas only.' },
  { id: 'm1112', name: 'Syllabus map, Classes 11 and 12', test: 'CBSE 843', kind: 'Syllabus map', pages: 'v2', st: 'Waiting on your OK', added: '7 Dec', about: 'How many questions come from each unit, by CBSE marks and handbook pages.',
    units: [['Python for AI', 18], ['Data and statistics', 16], ['Machine learning', 18], ['Neural networks', 14], ['Computer vision', 12], ['Large language models', 12], ['Ethics and data storytelling', 10]] },
];
const pill = (s: M['st']) => 'pill ' + (s === 'OK' || s === 'Loaded' ? 'yes' : s === 'Missing' ? 'no' : 'book');

export default function BackgroundMaterial() {
  const [rows, setRows] = useState(START);
  const [open, setOpen] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const m = rows.find(r => r.id === open);
  const ok = (id: string) => { setRows(rows.map(r => r.id === id ? { ...r, st: 'OK' } : r)); setMsg('Syllabus map marked OK. Question writing follows it.'); };
  return (
    <>
      <div className="ahead">
        <div><h2>Background <em>material</em></h2><p className="welcome">The books and syllabus maps our questions are written from. Reference only: every question is written new, never copied.</p></div>
        <button className="btn line mini" onClick={() => setMsg('Add material: pick a PDF or Excel file. (Sample: no file in the draft.)')}>Add material</button>
      </div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 330px)' }}>
        <table className="tbl sm">
          <thead><tr><th>Material</th><th>Test</th><th>Kind</th><th>Pages</th><th>Added</th><th>Status</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r.id} className={'click' + (r.id === open ? ' on' : '')} onClick={() => setOpen(r.id)}>
            <td>{r.name}</td><td>{r.test}</td><td>{r.kind}</td><td>{r.pages}</td><td>{r.added}</td><td><span className={pill(r.st)}>{r.st}</span></td></tr>)}</tbody>
        </table>
      </div>
      <p className="amsg">{msg || `${rows.filter(r => r.kind === 'Syllabus map' && r.st !== 'OK').length} syllabus maps waiting on your OK. Click a row to see it.`}</p>
      <SidePanel open={!!m} wide>
        {m && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>{m.name}</h3>
          <p>{m.test} &middot; {m.kind} &middot; added {m.added}</p>
          <p>{m.about}</p>
          {m.units && <>
            <table className="tbl sm"><thead><tr><th>Unit</th><th>Share of the test</th></tr></thead>
              <tbody>{m.units.map(([u, n]) => <tr key={u}><td>{u}</td><td>{n}%</td></tr>)}</tbody></table>
            <div className="acts">{m.st === 'OK' ? <span className="pill yes">Marked OK</span> : <button className="btn gold mini" onClick={() => ok(m.id)}>Mark this map OK</button>}<button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
          </>}
          {!m.units && <div className="acts"><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>}
        </>}
      </SidePanel>
    </>
  );
}
