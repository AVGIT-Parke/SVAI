import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';
import ComingLater from '@/components/ComingLater';
import { StepStrip } from '@/components/teacher/TestSteps';
import FirstSession from '@/components/teacher/FirstSession';
import SetupCard from '@/components/teacher/SetupCard';

/* TEACH-41 Teacher Dashboard (was TEACH-40 until 12-17) (sample: test day, first room ready to open, the afternoon room not yet) */
export default function TeacherDashboard() {
  return (
    <Panel id="teach-41" inner="area">
      <div className="t41head"><h2>Today&rsquo;s <em>tests</em></h2><SetupCard /></div>
      <p className="welcome">Thursday 14 January 2027. Each test is 4 steps. The room opens 30 minutes before the start time.</p>
      <StepStrip />
      <div className="sessions">
        <FirstSession />
        <div className="scard2">
          <div className="time">2:00 to 3:00</div>
          <p className="meta"><b>Computer Lab 2</b> &middot; 40 students &middot; Class 10 &middot; AI, CBSE 417</p>
          <span className="btn grey">The room opens at 1:30</span>
        </div>
      </div>
      <div className="t40row">
        <div className="box">
          <h4>My other sessions</h4>
          <table className="tbl">
            <tbody>
              <tr><td>Fri 15 Jan</td><td>11:00 to 12:00</td><td>Lab 1</td><td>Class 10</td></tr>
              <tr><td>Mon 18 Jan</td><td>9:30 to 10:30</td><td>Lab 2</td><td>Class 9</td></tr>
            </tbody>
          </table>
        </div>
        <ComingLater title="Give a quick quiz">
          <p>A 10-question quiz for your class, picked by chapter. Marked for you in seconds.</p>
        </ComingLater>
        <ComingLater title="My class's progress">
          <svg className="t40chart" viewBox="0 0 220 64" aria-label="Sample chart: quiz scores rising from September to February">
            <g className="grid"><line x1="22" y1="6" x2="216" y2="6" /><line x1="22" y1="20" x2="216" y2="20" /><line x1="22" y1="34" x2="216" y2="34" /><line x1="22" y1="48" x2="216" y2="48" /></g>
            <text x="2" y="9">100</text><text x="8" y="51">0</text>
            <g className="bars">{[18, 22, 27, 30, 35, 39].map((h, i) => <rect key={i} x={30 + i * 31} y={48 - h} width="16" height={h} rx="1.5" />)}</g>
            <polyline className="me" points="38,36 69,33 100,26 131,24 162,17 193,10" />
            <line className="axis" x1="22" y1="48" x2="216" y2="48" />
            {['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'].map((m, i) => <text key={m} x={30 + i * 31} y="61">{m}</text>)}
          </svg>
          <p>Quiz scores over the year, showing class and individual improvement.</p>
        </ComingLater>
      </div>
      <p className="helpline">Test-day help line: <b>+91 80 0000 0000</b> &middot; or <Link href="/teacher/message" style={{ color: 'var(--gold2)' }}>message SVAI</Link></p>
    </Panel>
  );
}
