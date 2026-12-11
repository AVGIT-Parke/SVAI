import Link from 'next/link';
import Panel from './Panel';
import Arrow from './Arrow';
export default function ComingNext({ id, title, text, back }: { id: string; title: string; text: string; back: string }) {
  return (
    <Panel id={id}>
      <div className="soon">
        <span className="tag">Coming next</span>
        <h2>{title}</h2>
        <p className="intro">{text}</p>
        <Link className="btn line" href={back}>Back to dashboard <Arrow /></Link>
      </div>
    </Panel>
  );
}
