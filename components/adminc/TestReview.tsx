'use client';
/* SVAI-13c (Version C) Test Q Review: how each question did across all students.
   Parke 12-15: the user sets "too hard" and "too easy" (starting at below 30% and above 70%), because nobody knows yet where the
   numbers will fall; nothing is fixed into the system. Shows every question in a scrolling list. Sample data. */
import { useMemo, useState } from 'react';

type Q = { id: string; cls: string; v: number; t: string; seen: number; right: number };
const STEMS = ['Which of these uses AI?', 'What does a model learn from during training?', 'Which stage of the AI project cycle comes first?', 'A camera reads number plates at a toll booth. Which AI domain is this?',
  'Which of these is numerical data?', 'An AI gives a confident but false answer. This is called:', 'Which chart best shows change across a term?', 'Ravi collects data only from his friends. What is the problem?',
  'Precision is the share of predicted positives that are:', 'In a neural network, a weight is:', 'A large language model predicts the next:', 'Which Python library is used for tables of data?',
  'What does len([4, 7, 9]) return?', 'Which part of a transformer lets each word look at the others?', 'An image is stored as a grid of numbers. Each is a:', 'Which task needs natural language processing?'];
function sample(): Q[] {
  let s = 11; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const out: Q[] = [];
  ['9', '10', '11', '12'].forEach(cls => [1, 2, 3, 4, 5].forEach(v => {
    for (let n = 0; n < 4; n++) {
      const k = Math.floor(r() * STEMS.length), base = 18 + r() * 70 + (r() < .12 ? -15 : 0) + (r() < .12 ? 20 : 0);
      out.push({ id: `G${cls}-V${v}-Q${String(1 + Math.floor(r() * 120)).padStart(3, '0')}`, cls, v, t: STEMS[k], seen: 40 + Math.floor(r() * 30), right: Math.max(3, Math.min(99, Math.round(base))) });
    }
  }));
  return out;
}

export default function TestReview() {
  const all = useMemo(sample, []);
  const [lo, setLo] = useState(30), [hi, setHi] = useState(70);
  const [show, setShow] = useState<'all' | 'hard' | 'mid' | 'easy'>('all');
  const [cls, setCls] = useState('all');
  const [msg, setMsg] = useState('');
  const band = (q: Q) => q.right < lo ? 'hard' : q.right > hi ? 'easy' : 'mid';
  const inCls = all.filter(q => cls === 'all' || q.cls === cls);
  const count = (b: string) => inCls.filter(q => band(q) === b).length;
  const rows = inCls.filter(q => show === 'all' || band(q) === show).sort((a, b) => a.right - b.right);
  const setL = (n: number) => setLo(Math.max(0, Math.min(n, hi - 5)));
  const setH = (n: number) => setHi(Math.min(100, Math.max(n, lo + 5)));
  return (
    <>
      <div className="ahead">
        <div><h2>Test Q <em>Review</em><span className="dayflag">Sample day: 14 Jan</span></h2>
          <p className="welcome">How each question did across all students. You decide what counts as too hard and too easy; change the numbers as the results come in. Send the list to the Question Workshop to fix questions for next season.</p></div>
        <button className="btn line mini" style={{ whiteSpace: 'nowrap', flexShrink: 0, width: 'auto' }} onClick={() => setMsg('Downloaded as Excel for the Question Workshop: every question with its % right and band. (Sample: no file in the draft.)')}>Download for the workshop</button>
      </div>
      <div className="trbar">
        <label>Too hard below <input type="number" value={lo} min={0} max={95} step={5} onChange={e => setL(+e.target.value)} />%</label>
        <label>Too easy above <input type="number" value={hi} min={5} max={100} step={5} onChange={e => setH(+e.target.value)} />%</label>
        <select value={cls} onChange={e => setCls(e.target.value)} aria-label="Class"><option value="all">All classes</option>{['9', '10', '11', '12'].map(c => <option key={c} value={c}>Class {c}</option>)}</select>
        <span className="trchips">{([['all', 'All', inCls.length], ['hard', 'Too hard', count('hard')], ['mid', 'Middle', count('mid')], ['easy', 'Too easy', count('easy')]] as const).map(([k, l, n]) =>
          <button key={k} className={'invchip' + (show === k ? ' on' : '')} onClick={() => setShow(k)}>{l} ({n})</button>)}</span>
      </div>
      <div className="listbox" style={{ height: 'calc(100vh - 372px)', minHeight: 140 }}>
        <table className="tbl sm">
          <thead><tr><th>Question</th><th>Class</th><th>Version</th><th style={{ width: '42%' }}>Text</th><th>Students</th><th>% right</th><th>Band</th></tr></thead>
          <tbody>{rows.map(q => { const b = band(q); return (
            <tr key={q.id}><td>{q.id}</td><td>{q.cls}</td><td>{q.v}</td><td>{q.t}</td><td>{q.seen}</td>
              <td style={{ whiteSpace: 'nowrap' }}><span className="qbar"><i style={{ width: q.right + '%', background: b === 'mid' ? '#4caf6a' : '#e6a23a' }} /></span> {q.right}%</td>
              <td style={{ color: b === 'mid' ? 'var(--soft)' : '#ffb98a' }}>{b === 'hard' ? 'Too hard' : b === 'easy' ? 'Too easy' : 'Middle'}</td></tr>); })}</tbody>
        </table>
      </div>
      <p className="amsg">{msg || `Showing ${rows.length} of ${inCls.length} sample questions, hardest first. In the season every question of all 20 versions will be listed.`}</p>
    </>
  );
}
