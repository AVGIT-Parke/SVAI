import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* TEACH-40 Teacher Dashboard (sample: test day, first room ready to open, the afternoon room not yet) */
export default function TeacherDashboard() {
  return (
    <Panel id="teach-40" inner="area">
      <h2>Today&rsquo;s <em>tests</em></h2>
      <p className="welcome">Thursday 14 January 2027. Open the room up to 30 minutes before the start time.</p>
      <div className="sessions">
        <div className="scard2">
          <div className="time">9:30 to 10:30</div>
          <p className="meta"><b>Computer Lab 1</b> &middot; 40 students &middot; Class 9 &middot; AI, CBSE 417</p>
          <Link className="btn green" href="/teacher">Open room <Arrow /></Link>
        </div>
        <div className="scard2">
          <div className="time">2:00 to 3:00</div>
          <p className="meta"><b>Computer Lab 2</b> &middot; 40 students &middot; Class 10 &middot; AI, CBSE 417</p>
          <span className="btn grey">The room opens at 1:30</span>
        </div>
      </div>
      <div className="box" style={{ maxWidth: 720 }}>
        <h4>My other sessions</h4>
        <table className="tbl">
          <tbody>
            <tr><td>Friday 15 January</td><td>11:00 to 12:00</td><td>Computer Lab 1</td><td>Class 10</td></tr>
            <tr><td>Monday 18 January</td><td>9:30 to 10:30</td><td>Computer Lab 2</td><td>Class 9</td></tr>
          </tbody>
        </table>
      </div>
      <p className="helpline">Test-day help line: <b>+91 80 0000 0000</b> &middot; or <Link href="/teacher/message" style={{ color: 'var(--gold2)' }}>message SVAI</Link></p>
    </Panel>
  );
}
