import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

export default function ForSchools() {
  return (
    <Panel id="schools">
      <h2>For schools</h2>
      <p className="intro">A recognised AI certificate for your students, run on the laptops you already have, with your own teachers in the room. You choose the dates, the teachers and the students. Silicon Valley AI provides the tests, checks the results and issues the certificates.</p>
      <div className="two">
        <div><h3>What your school gets</h3><ul className="ticks"><li>A certificate for every student who passes</li><li>A different version of the test for each student</li><li>Results checked by Silicon Valley AI before release</li><li>Test dates and time slots that fit your lab</li></ul></div>
        <div><h3>What your school needs</h3><ul className="ticks"><li>A computer lab with working laptops</li><li>One teacher in each test room</li><li>Test software that Silicon Valley AI sets up</li><li>Parent consent, confirmed by the principal</li></ul></div>
      </div>
      <Link className="btn line next" href="/certificates">What the certificate means <Arrow /></Link>
    </Panel>
  );
}
