'use client';
/* SVAI-17b Certificates and emails: per school, after release. SVAI makes the certificates and emails the results; the principal picks who receives one (PRIN-27). */
import { useState } from 'react';
const START = [
  { school: 'Army Public School', tested: 144, passed: 118, made: 144, picked: '118 ticked', mail: '13 Jan' },
  { school: 'Kendriya Vidyalaya', tested: 79, passed: 66, made: 0, picked: 'waiting for release', mail: '' },
  { school: 'Delhi Public School', tested: 76, passed: 0, made: 0, picked: 'testing continues 15 Jan', mail: '' },
];
export default function CertEmails() {
  const [rows, setRows] = useState(START), [msg, setMsg] = useState('');
  const up = (i: number, p: object) => setRows(rows.map((r, k) => k === i ? { ...r, ...p } : r));
  return (
    <>
      <h2>Certificates and <em>emails</em><span className="dayflag">Sample day: 14 Jan</span></h2>
      <p className="welcome">After release: make one certificate (with QR code) for every tested student, email the principal the results, and see whom each principal has picked to receive one.</p>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>School</th><th>Tested</th><th>Passed</th><th>Certificates made</th><th>Principal&rsquo;s picks (PRIN-27)</th><th>Results email</th><th></th></tr></thead>
          <tbody>{rows.map((r, i) => (
            <tr key={r.school}><td>{r.school}</td><td>{r.tested}</td><td>{r.passed || '—'}</td><td>{r.made} of {r.tested}</td><td style={{ color: 'var(--soft)' }}>{r.picked}</td><td>{r.mail || '—'}</td>
              <td style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{r.school === 'Kendriya Vidyalaya' ? <>
                <button className="mini2" disabled={r.made > 0} onClick={() => { up(i, { made: r.tested }); setMsg(`${r.tested} certificates made for ${r.school}.`); }}>Make certificates</button>{' '}
                <button className="mini2" disabled={!r.made || !!r.mail} onClick={() => { up(i, { mail: '14 Jan', picked: 'principal emailed, picking now' }); setMsg(`Results emailed to the principal of ${r.school}.`); }}>Email results</button></> : null}</td></tr>))}</tbody>
        </table>
      </div>
      <p className="amsg" role="status">{msg || 'Kendriya Vidyalaya is the sample to try: release it on Check and release first in real life; here both buttons work.'}</p>
      <div className="box" style={{ marginTop: 8 }}><h4>Sample certificate</h4><p style={{ margin: 0, fontSize: 14, color: 'var(--soft)' }}>The final design comes from SVAI-5. Each certificate number is random and unique; the QR code opens the public Certificate check page (SV-05).</p></div>
    </>
  );
}
