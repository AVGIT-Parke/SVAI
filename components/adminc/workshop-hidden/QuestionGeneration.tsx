'use client';
/* SVAI-13b (Version C) Question generation: questions are written in batches (questions thread, SVAI-6);
   a reviewer marks each one OK, Fix or Drop. This page shows the batches and the bank's progress. Sample data. */
import { useState } from 'react';
import SidePanel from '@/components/admin/SidePanel';

type Q = { t: string; a: string; m: '' | 'OK' | 'Fix' | 'Drop' };
type B = { id: string; test: string; cls: string; unit: string; qs: Q[]; extra: { ok: number; fix: number; drop: number; open: number }; by: string };
const mk = (t: string, a: string, m: Q['m'] = ''): Q => ({ t, a, m });
const START: B[] = [
  { id: 'G9-U1', test: 'CBSE 417', cls: '9', unit: 'AI reflection and project cycle', by: 'Reviewer A', extra: { ok: 17, fix: 0, drop: 0, open: 0 }, qs: [mk('Priya’s shop wants to guess next week’s rice sales. Which stage of the AI project cycle is “deciding what to predict”?', 'Problem scoping', 'OK'), mk('Which of these is an example of AI in daily life in India?', 'A phone suggesting the next word in Hindi', 'OK'), mk('An AI system gives a confident but false answer. This is called:', 'A hallucination', 'OK')] },
  { id: 'G9-U2', test: 'CBSE 417', cls: '9', unit: 'Data literacy', by: 'Reviewer A', extra: { ok: 14, fix: 2, drop: 1, open: 0 }, qs: [mk('A school records each student’s height. What kind of data is this?', 'Numerical data', 'OK'), mk('Which is the best way to show how marks change across a term?', 'A line graph', 'Fix'), mk('Ravi collects data only from his friends. What is the problem?', 'The data is biased', 'OK')] },
  { id: 'G10-U3', test: 'CBSE 417', cls: '10', unit: 'Computer vision', by: 'Reviewer A', extra: { ok: 6, fix: 0, drop: 0, open: 11 }, qs: [mk('A camera at a toll booth reads number plates. Which AI domain is this?', 'Computer vision'), mk('An image is stored as a grid of numbers. Each number is a:', 'Pixel value'), mk('Which task needs computer vision?', 'Counting cars in a traffic photo')] },
  { id: 'G11-U1', test: 'CBSE 843', cls: '11', unit: 'Python for AI', by: 'Reviewer B', extra: { ok: 15, fix: 1, drop: 1, open: 0 }, qs: [mk('What does len([4, 7, 9]) return in Python?', '3', 'OK'), mk('Which Python library is mostly used for tables of data?', 'pandas', 'OK'), mk('What is the output of print(10 // 3)?', '3', 'Drop')] },
  { id: 'G12-U7', test: 'CBSE 843', cls: '12', unit: 'Large language models', by: '—', extra: { ok: 0, fix: 0, drop: 0, open: 17 }, qs: [mk('A large language model predicts the next:', 'Token'), mk('Which part of a transformer lets each word look at the other words?', 'Attention'), mk('A chatbot is given a few examples in its prompt. This is called:', 'Few-shot prompting')] },
];
const count = (b: B) => {
  const c = { ok: b.extra.ok, fix: b.extra.fix, drop: b.extra.drop, open: b.extra.open };
  b.qs.forEach(q => { if (q.m === 'OK') c.ok++; else if (q.m === 'Fix') c.fix++; else if (q.m === 'Drop') c.drop++; else c.open++; });
  return c;
};
const TARGET: Record<string, number> = { 'CBSE 417': 300, 'CBSE 843': 300 };

export default function QuestionGeneration() {
  const [bs, setBs] = useState(START);
  const [open, setOpen] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const b = bs.find(x => x.id === open);
  const mark = (i: number, m: Q['m']) => setBs(bs.map(x => x.id !== open ? x : { ...x, by: x.by === '—' ? 'W. Parke Cole' : x.by, qs: x.qs.map((q, k) => k === i ? { ...q, m } : q) }));
  const bank = (t: string) => bs.filter(x => x.test === t).reduce((n, x) => n + count(x).ok, 0);
  return (
    <>
      <div className="ahead">
        <div><h2>Question <em>generation</em></h2><p className="welcome">Questions are written in batches of about 20, one unit at a time, inside the syllabus. A reviewer marks each one OK, Fix or Drop. Only OK questions go into the bank.</p></div>
        <button className="btn line mini" onClick={() => setMsg('Question bank downloaded as Excel. (Sample: no file in the draft.)')}>Download question bank</button>
      </div>
      <div style={{ display: 'flex', gap: 10, margin: '0 0 8px' }}>{Object.keys(TARGET).map(t => {
        const n = bank(t), pc = Math.round(100 * n / TARGET[t]);
        return <div key={t} className="box" style={{ flex: 1, padding: '8px 12px' }}><b>{t}</b> bank: {n} of {TARGET[t]} questions OK
          <div style={{ height: 6, background: 'rgba(160,172,220,.2)', borderRadius: 4, marginTop: 6 }}><div style={{ width: pc + '%', height: 6, background: 'var(--gold)', borderRadius: 4 }} /></div></div>;
      })}</div>
      <div className="listbox" style={{ height: 'auto', maxHeight: 'calc(100vh - 392px)' }}>
        <table className="tbl sm ctr">
          <thead><tr><th>Batch</th><th>Test</th><th>Class</th><th style={{ textAlign: 'left' }}>Unit</th><th>Written</th><th>OK</th><th>Fix</th><th>Drop</th><th>Not marked</th><th>Reviewer</th></tr></thead>
          <tbody>{bs.map(x => { const c = count(x); return <tr key={x.id} className={'click' + (x.id === open ? ' on' : '')} onClick={() => setOpen(x.id)}>
            <td>{x.id}</td><td>{x.test}</td><td>{x.cls}</td><td style={{ textAlign: 'left' }}>{x.unit}</td><td>{c.ok + c.fix + c.drop + c.open}</td><td>{c.ok}</td><td>{c.fix}</td><td>{c.drop}</td>
            <td>{c.open ? <span className="pill book">{c.open}</span> : 0}</td><td>{x.by}</td></tr>; })}</tbody>
        </table>
      </div>
      <p className="amsg">{msg || 'Click a batch to read its questions and mark them.'}</p>
      <SidePanel open={!!b} wide>
        {b && <>
          <button className="x" onClick={() => setOpen(null)} aria-label="Close">&times;</button>
          <h3>Batch {b.id}: {b.unit}</h3>
          <p>{b.test}, Class {b.cls}. Showing 3 sample questions of the batch. Correct answer in gold.</p>
          {b.qs.map((q, i) => <div key={i} style={{ border: '1px solid rgba(160,172,220,.2)', borderRadius: 6, padding: '8px 10px', margin: '0 0 8px' }}>
            <p style={{ margin: '0 0 4px', color: 'var(--ivory)' }}>{q.t}</p>
            <p style={{ margin: '0 0 6px', color: 'var(--gold2)' }}>{q.a}</p>
            <div style={{ display: 'flex', gap: 6 }}>{(['OK', 'Fix', 'Drop'] as const).map(m => <button key={m} className={'invchip' + (q.m === m ? ' on' : '')} onClick={() => mark(i, m)}>{m}</button>)}</div>
          </div>)}
          <div className="acts"><button className="btn line mini" onClick={() => setOpen(null)}>Close</button></div>
        </>}
      </SidePanel>
    </>
  );
}
