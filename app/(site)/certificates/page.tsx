import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

const SIX: [string, string][] = [
  ['Proof of real skill', 'It names the CBSE AI course and class passed, tested under exam conditions at school.'],
  ['Anyone can check it', 'Colleges, scholarship panels and employers scan the QR code to see that it is genuine.'],
  ['Known beyond India', 'Issued by Silicon Valley AI in California, where much of the world’s AI is built.'],
  ['Earned honestly', 'Every student gets a different version of the test, with a teacher in the room.'],
  ['Grade or pass', 'It shows a grade or a pass, whichever the school chooses.'],
  ['Theirs to keep', 'A printed certificate from the school, and a record online that does not expire.'],
];

export default function Certificates() {
  return (
    <Panel id="certificates">
      <h2>What the certificate <em>means</em></h2>
      <p className="intro">More than a mark sheet. It is proof, from California, that the student understands artificial intelligence.</p>
      <p className="consentline" lang="hi">सहमति से, विद्यार्थी का प्रमाणपत्र भविष्य में एचआर और भर्ती संदर्भ के लिए अमेरिकी और अंतरराष्ट्रीय एआई कंपनियों के साथ साझा किया जा सकता है।</p>
      <div className="six">{SIX.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      <div className="nextrow">
        <Link className="btn line next" href="/testing">Find your test date <Arrow /></Link>
        <Link className="btn line next" href="/certificate-check">Verify certificate number <Arrow /></Link>
      </div>
    </Panel>
  );
}
