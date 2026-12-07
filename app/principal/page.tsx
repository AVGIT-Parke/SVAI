import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* PRIN-20 School Dashboard (sample data: steps 1 and 2 done, invoice sent, not yet paid) */
export default function PrincipalDashboard() {
  return (
    <Panel id="prin-20" inner="area">
      <h2>School <em>dashboard</em></h2>
      <p className="welcome">Your invoice has been emailed. Test times are confirmed when payment arrives.</p>
      <div className="steps4">
        <div className="sbox ok"><span className="n">Step 1</span><h3>Enter students</h3><p>120 students entered, Classes 9 and 10.</p><Link className="btn line mini" href="/principal/students">Students <Arrow /></Link></div>
        <div className="sbox ok"><span className="n">Step 2</span><h3>Set test dates</h3><p>3 time slots on 14 January 2027.</p><Link className="btn line mini" href="/principal/test-dates">Test dates <Arrow /></Link></div>
        <div className="sbox now"><span className="n">Step 3</span><h3>Invoice</h3><p>Sent 8 December 2026.<br />Not paid yet. Final date 5 January.</p><Link className="btn gold mini" href="/principal/invoice">See invoice <Arrow /></Link></div>
        <div className="sbox wait"><span className="n">Step 4</span><h3>Ready to test</h3><p>Opens when your payment arrives.</p></div>
      </div>
      <div className="box">
        <h4>Next test date &middot; 14 January 2027</h4>
        <table className="tbl">
          <thead><tr><th>Time</th><th>Room</th><th>Class</th><th>Students</th><th>Teacher</th></tr></thead>
          <tbody>
            <tr><td>9:30 to 10:30</td><td>Computer Lab 1</td><td>Class 9 &middot; CBSE 417</td><td>40</td><td>Mr. Ravi Kumar</td></tr>
            <tr><td>11:00 to 12:00</td><td>Computer Lab 1</td><td>Class 10 &middot; CBSE 417</td><td>40</td><td>Ms. Priya Nair</td></tr>
            <tr><td>2:00 to 3:00</td><td>Computer Lab 2</td><td>Class 10 &middot; CBSE 417</td><td>40</td><td>Mr. Ravi Kumar</td></tr>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
