import Panel from '@/components/Panel';

/* Draft only: until SV-03 Log In is built, this page lets reviewers preview each private area. */
export default function Page() {
  return (
    <Panel id="login">
      <span className="tag" style={{ display: 'inline-block', font: '600 13px var(--mf),serif', letterSpacing: '.05em', color: 'var(--gold2)', border: '1px solid rgba(212,175,55,.5)', borderRadius: 3, padding: '4px 10px', marginBottom: 18 }}>Draft preview</span>
      <h2>Log <em>in</em></h2>
      <p className="intro">The real log in (SV-03: email, password and a 6-digit code) comes with the school area. For now, choose an area to preview it with sample data.</p>
      <div className="choose">
        <a href="/principal"><h3>Principal</h3><p>School dashboard: students, test dates, invoice, results.</p></a>
        <a href="/teacher"><h3>Teacher</h3><p>Today&rsquo;s test rooms, opened 30 minutes before the start.</p></a>
        <a href="/svai"><h3>SVAI</h3><p>Every school, payments and the season at a glance.</p></a>
      </div>
      <p className="helpline" style={{ marginTop: 22 }}>Students don&rsquo;t log in here. They log in on test day at a school computer: <a href="/student-login" style={{ color: 'var(--gold2)' }}>see the student test log in</a>.</p>
    </Panel>
  );
}
