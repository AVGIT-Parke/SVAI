import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

export default function Page() {
  return (
    <Panel id="about">
      <div className="soon">
        <span className="tag">Coming next</span>
        <h2>About</h2>
        <p className="intro">Who we are, our mission and the board. This page (SV-08) is specified and comes in the next build.</p>
        <Link className="btn line" href="/">Back to Home <Arrow /></Link>
      </div>
    </Panel>
  );
}
