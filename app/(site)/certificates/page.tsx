import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

const SIX: [string, string][] = [
  ['Proof of real skill', 'It names the CBSE AI course and class passed, tested under exam conditions at school.'],
  ['Anyone can check it', 'Colleges, scholarship panels and employers scan the QR code to see that it is genuine.'],
  ['Known beyond India', 'Issued by Silicon Valley AI in California, where much of the world’s AI is built.'],
  ['Secured by AI', 'Highly secured testing, fully verified results. Every student gets a different version of the test, with the teacher in the room.'],
  ['Grade or pass', 'It shows a grade or a pass, whichever the school chooses.'],
  ['Theirs to keep', 'A printed certificate from the school, and a record online that does not expire. In the future, the record will be there for any HR reference.'],
];

export default function Certificates() {
  return (
    <Panel id="certificates">
      <h2>What the certificate <em>means</em></h2>
      <p className="intro">More than a mark sheet. It is proof, from California, that the student understands artificial intelligence. With parental consent, these AI marks may be shared with international AI companies.</p>
      <p className="consentline" lang="hi">अभिभावक की सहमति से, ये AI अंक अंतरराष्ट्रीय AI कंपनियों के साथ साझा किए जा सकते हैं।</p>
      <div className="six">{SIX.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      <div className="nextrow">
        <Link className="btn line next" href="/testing">Find your test date <Arrow /></Link>
        <Link className="btn line next" href="/certificate-check">Verify certificate number <Arrow /></Link>
      </div>
    </Panel>
  );
}
