'use client';
/* SVAI-13c (Version C) Load questions: upload the question bank Excel from the questions thread (SVAI-6).
   The site checks the file and shows a summary. No retyping. Upload works on screen only (sample). */
import { useState } from 'react';

type T = { test: string; file: string; when: string; rows: number; checks: [string, boolean, string][] };
const START: T[] = [
  { test: 'CBSE 417', file: 'SVAI-6 Question Bank 417.xlsx', when: '14 Dec, 4:10 PM', rows: 212, checks: [['Every question has 4 choices', true, ''], ['Exactly 1 correct answer', true, ''], ['Every question has a unit', true, ''], ['No repeated questions', false, '2 look the same: rows 88 and 141']] },
  { test: 'CBSE 843', file: 'SVAI-6 Question Bank 843.xlsx', when: '12 Dec, 11:30 AM', rows: 96, checks: [['Every question has 4 choices', true, ''], ['Exactly 1 correct answer', true, ''], ['Every question has a unit', true, ''], ['No repeated questions', true, '']] },
];

export default function LoadQuestions() {
  const [ts, setTs] = useState(START);
  const [busy, setBusy] = useState(-1);
  const [msg, setMsg] = useState('');
  const upload = (i: number) => {
    setBusy(i); setMsg('');
    setTimeout(() => {
      setTs(old => old.map((t, k) => k !== i ? t : { ...t, when: 'Just now', rows: t.rows + 20, checks: t.checks.map(([n]) => [n, true, ''] as [string, boolean, string]) }));
      setBusy(-1); setMsg(`${ts[i].test}: file checked. ${ts[i].rows + 20} OK questions loaded, nothing to fix.`);
    }, 1300);
  };
  return (
    <>
      <div className="ahead">
        <div><h2>Load <em>questions</em></h2><p className="welcome">Upload the question bank Excel from the questions thread. The site checks every row and shows what it found. Only questions marked OK are loaded.</p></div>
        <button className="btn line mini" onClick={() => setMsg('Template downloaded: question, choice A, B, C, D, correct letter, unit, class. (Sample: no file in the draft.)')}>Download template</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {ts.map((t, i) => <div key={t.test} className="box">
          <h4>{t.test}</h4>
          <p style={{ margin: '2px 0 8px' }}>Last file: <b>{t.file}</b><br />{t.when} &middot; {t.rows} OK questions loaded</p>
          <table className="tbl sm"><tbody>{t.checks.map(([n, good, why]) => <tr key={n}><td style={{ width: 22, color: good ? '#7fd49a' : '#ffb98a' }}>{good ? '✓' : '!'}</td><td>{n}{why && <><br /><small style={{ color: '#ffb98a' }}>{why}</small></>}</td></tr>)}</tbody></table>
          <div className="acts"><button className="btn gold mini" disabled={busy >= 0} onClick={() => upload(i)}>{busy === i ? 'Checking…' : 'Upload new file'}</button></div>
        </div>)}
      </div>
      <p className="amsg">{msg || 'A problem never stops the upload: the site loads the good rows and lists the rest to fix.'}</p>
    </>
  );
}
