import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

export default function Page() {
  return (
    <Panel id="student-vision-2027">
      <div className="soon">
        <span className="tag">Coming next</span>
        <h2>Student Vision 2027</h2>
        <p className="intro">Where AI learning goes next, in English and Hindi. This page (SV-07) is specified and comes in the next build.</p>
        <Link className="btn line" href="/">Back to Home <Arrow /></Link>
      </div>
    </Panel>
  );
}
