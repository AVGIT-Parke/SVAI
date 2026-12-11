import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

const SIX: [string, string, string][] = [
  ['Proof of real skill', 'It names the CBSE AI course and class passed, tested under exam conditions at school.', 'इसमें उत्तीर्ण CBSE AI पाठ्यक्रम और कक्षा का नाम होता है, और परीक्षा विद्यालय में परीक्षा की शर्तों में होती है।'],
  ['Anyone can check it', 'Colleges, scholarship panels and employers scan the QR code to see that it is genuine.', 'कॉलेज, छात्रवृत्ति समितियाँ और नियोक्ता QR कोड स्कैन करके देख सकते हैं कि यह असली है।'],
  ['Known beyond India', 'Issued by Silicon Valley AI in California, where much of the world’s AI is built.', 'कैलिफ़ोर्निया की सिलिकॉन वैली AI द्वारा जारी, जहाँ दुनिया का बहुत-सा AI बनता है।'],
  ['Secured by AI', 'Highly secured testing, fully verified results. Every student gets a different version of the test, with the teacher in the room.', 'अत्यंत सुरक्षित परीक्षा, पूरी तरह सत्यापित परिणाम। हर विद्यार्थी को परीक्षा का अलग संस्करण मिलता है, और कक्षा में शिक्षक मौजूद रहते हैं।'],
  ['Ready for the future', 'Shows colleges and employers that the student can work with AI, a skill every field now needs.', 'कॉलेजों और नियोक्ताओं को दिखाता है कि विद्यार्थी AI के साथ काम कर सकता है, जो आज हर क्षेत्र में ज़रूरी कौशल है।'],
  ['Theirs to keep', 'A printed certificate from the school, and a record online that does not expire. In the future, the record will be there for any HR reference.', 'विद्यालय से छपा हुआ प्रमाणपत्र, और एक ऑनलाइन रिकॉर्ड जो कभी समाप्त नहीं होता। भविष्य में यह रिकॉर्ड किसी भी एचआर संदर्भ के लिए उपलब्ध रहेगा।'],
];

export default function Certificates() {
  return (
    <Panel id="certificates">
      <h2>What the certificate <em>means</em></h2>
      <p className="intro">More than a mark sheet. It is proof, from California, that the student understands artificial intelligence. With parental consent, these AI marks may be shared with international AI companies.</p>
      <p className="consentline" lang="hi">अभिभावक की सहमति से, ये AI अंक अंतरराष्ट्रीय AI कंपनियों के साथ साझा किए जा सकते हैं।</p>
      <div className="six">{SIX.map(([h, p, ph]) => <div key={h}><h3>{h}</h3><p>{p}</p><p className="sixhi" lang="hi">{ph}</p></div>)}</div>
      <div className="nextrow">
        <Link className="btn line next" href="/testing">Find your test date <Arrow /></Link>
        <Link className="btn line next" href="/certificate-check">Verify certificate number <Arrow /></Link>
      </div>
    </Panel>
  );
}
