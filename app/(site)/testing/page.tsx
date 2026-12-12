import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';
import DaysLeft from '@/components/DaysLeft';

const CLASSES: [string, string][] = [['Class 9', 'AI, CBSE 417'], ['Class 10', 'AI, CBSE 417'], ['Class 11', 'AI, CBSE 843'], ['Class 12', 'AI, CBSE 843']];

export default function Testing() {
  return (
    <Panel id="testing" inner="testing">
      <div>
        <h2 className="big">Testing opens<br /><span>10 January 2027</span></h2>
        <p className="intro" style={{ margin: '20px 0 0' }}>Places for the first season are limited. Register your school to choose your dates.</p>
        <div className="days" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} style={{ animationDelay: 300 + i * 30 + 'ms' }} />)}</div>
        <div className="daylabels"><span>10 Jan</span><span>32 testing days</span><span>10 Feb</span></div>
        <Link className="btn line next" href="/register-your-school">It&rsquo;s time to register <Arrow /></Link>
      </div>
      <div>
        <div className="classes">{CLASSES.map(([c, s]) => <div key={c}><b>{c}</b><span>{s}<br />60-minute test</span></div>)}</div>
        <DaysLeft />
      </div>
    </Panel>
  );
}
