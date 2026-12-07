import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

export default function Page() {
  return (
    <Panel id="login">
      <div className="soon">
        <span className="tag">Coming next</span>
        <h2>Log in</h2>
        <p className="intro">Principals, teachers and SVAI staff log in here. This page (SV-03) comes with the school area.</p>
        <Link className="btn line" href="/">Back to Home <Arrow /></Link>
      </div>
    </Panel>
  );
}
