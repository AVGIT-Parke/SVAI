'use client';
/* SV-05. Draft with sample records. The real site looks the number up (20 checks a minute per computer)
   and shows only what is printed on the certificate. */
import { useEffect, useState } from 'react';
import Arrow from './Arrow';

type Rec = { name: string; school: string; cls: string; test: string; date: string; result: string; cancelled?: boolean };
const SAMPLE: Record<string, Rec> = {
  'SVAI-27-000123': { name: 'Rohit Sharma', school: 'Delhi Public School, Bengaluru East', cls: 'Class XII', test: 'SVAI Artificial Intelligence Test, CBSE 843', date: '14 January 2027', result: 'Excellent' },
  'SVAI-27-000999': { name: 'Sample Student', school: 'Sample School, Pune', cls: 'Class X', test: 'SVAI Artificial Intelligence Test, CBSE 417', date: '15 January 2027', result: 'Pass', cancelled: true },
};
const norm = (s: string) => s.toUpperCase().replace(/\s+/g, '').replace(/^SVAI(\d)/, 'SVAI-$1');

export default function CertCheck() {
  const [num, setNum] = useState(''), [res, setRes] = useState<null | 'none' | Rec>(null), [k, setK] = useState(0);
  const check = (n: string) => { const v = norm(n); if (!v) return; setRes(SAMPLE[v] || 'none'); setK(x => x + 1); };
  useEffect(() => { const n = new URLSearchParams(location.search).get('n'); if (n) { setNum(n); check(n); } }, []);
  return (
    <div className="fcard small">
      <form onSubmit={e => { e.preventDefault(); check(num); }} noValidate>
        <label className="f"><span>Certificate number</span>
          <span className="checkrow"><input value={num} onChange={e => setNum(e.target.value)} placeholder="SVAI-27-000123" spellCheck={false} /><button className="btn gold" type="submit">Check <Arrow /></button></span>
        </label>
      </form>
      {res === 'none' && <p className="certres bad" key={k}>No certificate with this number. Check the number and try again.</p>}
      {res && res !== 'none' && (
        <div className={'certres ' + (res.cancelled ? 'bad' : 'good')} key={k}>
          {res.cancelled ? (
            <p className="verdict">This certificate is no longer valid. Contact SVAI.</p>
          ) : (<>
            <div className="vhead">
              <div className="seal"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
              <div><b>Valid SVAI certificate</b><span>This is a genuine SVAI certificate.</span></div>
            </div>
            <dl>
              <dt>Student</dt><dd>{res.name}</dd>
              <dt>School</dt><dd>{res.school}</dd>
              <dt>Class</dt><dd>{res.cls}</dd>
              <dt>Test</dt><dd>{res.test}</dd>
              <dt>Date of test</dt><dd>{res.date}</dd>
              <dt>Result</dt><dd>{res.result}</dd>
              <dt>Number</dt><dd>{norm(num)}</dd>
            </dl>
          </>)}
        </div>
      )}
    </div>
  );
}
