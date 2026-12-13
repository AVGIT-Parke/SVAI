'use client';
/* SVAI-13b (Version B) Test question review: read each question of each version, approve it or flag it. Sample questions. */
import { useState } from 'react';
const Q = [
  { n: 1, t: 'Which of these is an example of supervised learning?', a: ['Grouping customers with no labels', 'Predicting house prices from labelled sales', 'A robot learning by trial and error', 'Compressing an image'], k: 1, s: 'ok' },
  { n: 2, t: 'What does an AI model learn from during training?', a: ['Its own source code', 'Data', 'The internet only', 'The user’s password'], k: 1, s: 'ok' },
  { n: 3, t: 'A chatbot gives a confident but false answer. This is called:', a: ['A bug report', 'A hallucination', 'Overclocking', 'Encryption'], k: 1, s: 'flag' },
  { n: 4, t: 'Which is NOT one of the three domains of AI in the CBSE 417 syllabus?', a: ['Data science', 'Computer vision', 'Natural language processing', 'Robotics hardware'], k: 3, s: 'new' },
  { n: 5, t: 'In the AI project cycle, which stage comes first?', a: ['Modelling', 'Evaluation', 'Problem scoping', 'Data exploration'], k: 2, s: 'new' },
];
export default function QReview() {
  const [qs, setQs] = useState(Q), [i, setI] = useState(2);
  const q = qs[i];
  const set = (s: string) => { setQs(qs.map((x, k) => k === i ? { ...x, s } : x)); if (i < qs.length - 1) setI(i + 1); };
  return (
    <>
      <h2>Test question <em>review</em></h2>
      <p className="welcome">Read every question before the versions are locked. Approve it, or flag it for a second look. Sample: CBSE 417, Version 1.</p>
      <div className="qrev">
        <div className="listbox" style={{ height: 'auto' }}>
          <table className="tbl sm"><thead><tr><th>#</th><th>Question</th><th>Status</th></tr></thead>
            <tbody>{qs.map((x, k) => <tr key={x.n} className={'click' + (k === i ? ' on' : '')} onClick={() => setI(k)}><td>{x.n}</td><td>{x.t.length > 52 ? x.t.slice(0, 52) + '…' : x.t}</td><td><span className={'pill ' + (x.s === 'ok' ? 'yes' : x.s === 'flag' ? 'book' : '')}>{x.s === 'ok' ? 'Approved' : x.s === 'flag' ? 'Flagged' : 'Not read'}</span></td></tr>)}</tbody></table>
          <p className="amsg" style={{ margin: '6px 10px' }}>Showing 5 of 120 questions · 612 of 1,200 approved across all versions</p>
        </div>
        <div className="box">
          <h4>Question {q.n} of 120 &middot; 30 seconds</h4>
          <p style={{ fontSize: 16, color: 'var(--ivory)', margin: '4px 0 10px' }}>{q.t}</p>
          <ol type="A" style={{ margin: '0 0 12px', paddingLeft: 22, fontSize: 14, lineHeight: 1.7 }}>{q.a.map((a, k) => <li key={a} style={{ color: k === q.k ? '#9be3a8' : undefined }}>{a}{k === q.k ? '  ✓ answer' : ''}</li>)}</ol>
          <p style={{ fontSize: 12.5, color: 'var(--soft)', margin: '0 0 10px' }}>Syllabus: CBSE 417 Unit 1, Introduction to AI</p>
          <button className="btn gold small" onClick={() => set('ok')}>Approve</button>{' '}
          <button className="btn line small" onClick={() => set('flag')}>Flag for a second look</button>
        </div>
      </div>
    </>
  );
}
