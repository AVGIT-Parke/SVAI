/* SVAI-12c (Version B) Scores sent: has each principal been emailed its school's results, and opened them? Sample data. */
const ROWS = [
  { school: 'Army Public School, Pune', released: '12 Jan', sent: '13 Jan', opened: '13 Jan', students: 144 },
  { school: 'Kendriya Vidyalaya, Hebbal', released: '13 Jan', sent: '', opened: '', students: 79 },
  { school: 'Delhi Public School, Bengaluru East', released: '', sent: '', opened: '', students: 186 },
  { school: 'National Public School, Indiranagar', released: '', sent: '', opened: '', students: 210 },
  { school: 'Sri Chaitanya School, Mysuru', released: '', sent: '', opened: '', students: 64 },
];
export default function ScoresSent() {
  return (
    <>
      <h2>Scores <em>sent</em><span className="dayflag">Sample day: 14 Jan</span></h2>
      <p className="welcome">After you release a school&rsquo;s results, its principal gets an email and sees the scores on PRIN-27. This shows who has them.</p>
      <div className="listbox" style={{ height: 'auto' }}>
        <table className="tbl sm">
          <thead><tr><th>School</th><th>Students</th><th>Released</th><th>Scores emailed</th><th>Principal opened</th><th></th></tr></thead>
          <tbody>{ROWS.map(r => (
            <tr key={r.school}><td>{r.school}</td><td>{r.students}</td><td>{r.released || '—'}</td><td>{r.sent ? <span className="pill yes">{r.sent}</span> : r.released ? <span className="pill book">not yet</span> : '—'}</td><td>{r.opened || '—'}</td>
              <td style={{ textAlign: 'right' }}>{r.released && !r.sent ? <button className="mini2">Email scores</button> : null}</td></tr>))}</tbody>
        </table>
      </div>
      <p className="amsg">Scores are emailed only after release, and never sooner than 24 hours after the test.</p>
    </>
  );
}
