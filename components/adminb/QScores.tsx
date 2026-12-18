'use client';
import { useState } from 'react';
/* SVAI-13d (Version B) Question scores: how each question did across all students so far. Very low or very high % right = check the question. Sample data. */
const Q = [
  { v: 'Class 9 V2', n: 37, t: 'Which sensor would a self-driving car use to measure distance?', right: 9, seen: 58, flag: 'too hard?' },
  { v: 'Class 10 V4', n: 102, t: 'An example of a classification problem is:', right: 12, seen: 61, flag: 'too hard?' },
  { v: 'Class 11 V1', n: 14, t: 'Bias in training data can cause:', right: 98, seen: 47, flag: 'too easy?' },
  { v: 'Class 9 V1', n: 3, t: 'A chatbot gives a confident but false answer. This is called:', right: 96, seen: 60, flag: 'too easy?' },
  { v: 'Class 10 V3', n: 66, t: 'Which of these is NOT a step of data cleaning?', right: 14, seen: 59, flag: 'check answer key' },
  { v: 'Class 9 V5', n: 81, t: 'Precision is the share of predicted positives that are:', right: 41, seen: 57, flag: '' },
  { v: 'Class 12 V2', n: 20, t: 'In a neural network, a weight is:', right: 63, seen: 45, flag: '' },
];

export default function QScores({ workshop }: { workshop?: boolean }) {
  const [sent, setSent] = useState('');
  return (
    <>
      <div className="ahead">
        <div><h2>Question <em>scores</em><span className="dayflag">Sample day: 14 Jan</span></h2>
          <p className="welcome">{workshop ? 'How every question is doing so far. Under 15% right may be wrong or too hard; over 95% may be too easy. Send the list to the Question Workshop to fix them for next season.' : 'How every question is doing so far. Under 15% right may be wrong or too hard; over 95% may be too easy. Click one to open it in Test Q review.'}</p></div>
        {workshop && <button className="btn line mini" style={{ whiteSpace: 'nowrap', flexShrink: 0, width: 'auto', minWidth: 'max-content' }} onClick={() => setSent('Downloaded as Excel for the Question Workshop: every question with its % right and flag. (Sample: no file in the draft.)')}>Download for the workshop</button>}
      </div>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>Version</th><th>#</th><th>Question</th><th>Students</th><th>% right</th><th>Check</th></tr></thead>
          <tbody>{Q.map(q => (
            <tr key={q.v + q.n}><td>{q.v}</td><td>{q.n}</td><td>{q.t}</td><td>{q.seen}</td>
              <td><span className="qbar"><i style={{ width: q.right + '%', background: q.flag ? '#e6a23a' : '#4caf6a' }} /></span> {q.right}%</td>
              <td style={{ color: q.flag ? '#ffb98a' : 'var(--soft)' }}>{q.flag || 'fine'}</td></tr>))}</tbody>
        </table>
      </div>
      <p className="amsg">{sent || 'Showing the 7 most unusual of 2,400 questions (4 classes x 5 versions x 120). 294 students tested so far.'}</p>
    </>
  );
}
