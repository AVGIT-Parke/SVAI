import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';

/* SV-08 About (first build 12-09). English with Hindi under each line. Board facts from William (12-09); 12-11: William is Chair, founded 2026;
   each person approves their own card before launch. Hindi to be checked by the India partner. */
const VALUES: [string, string, string, string][] = [
  ['Fair', 'निष्पक्ष', 'The same rules and the same clock in every school.', 'हर विद्यालय में एक जैसे नियम और समय।'],
  ['Trusted', 'भरोसेमंद', 'Every certificate has a QR code that anyone can check.', 'हर प्रमाणपत्र पर QR कोड, जिसे कोई भी जाँच सकता है।'],
  ['Within reach', 'सबकी पहुँच में', 'Taken at their own school, even on weak internet.', 'अपने ही विद्यालय में, कमज़ोर इंटरनेट पर भी।'],
  ['Teachers first', 'शिक्षक पहले', 'We build to save teachers time, not add work.', 'हम शिक्षकों का समय बचाने के लिए बनाते हैं।'],
];
const BOARD: [string, string, string, string, string, string][] = [
  ['WC', 'W. Parke Cole', 'Founder and Chair of the Board', 'Entrepreneur, founder and chair of Silicon Valley AI.', 'उद्यमी, सिलिकॉन वैली AI के संस्थापक और बोर्ड के अध्यक्ष।', 'parke-cole'],
  ['PM', 'Prajjwal Mazumder', 'Board Member', 'Many years working in education in India.', 'भारत में शिक्षा के क्षेत्र में कई वर्षों का अनुभव।', 'prajjwal-mazumder'],
  ['PS', 'Peter Stockman', 'Board Member', 'Led international education at the Ford Motor Company for more than ten years.', 'फ़ोर्ड मोटर कंपनी में दस वर्ष से अधिक समय तक अंतरराष्ट्रीय शिक्षा का नेतृत्व किया।', 'peter-stockman'],
];
const JOURNEY: [string, string, string][] = [
  ['2026', 'Silicon Valley AI founded in California.', 'कैलिफ़ोर्निया में स्थापना।'],
  ['December 2026', 'First schools in India sign up.', 'भारत के पहले विद्यालय जुड़े।'],
  ['January to February 2027', 'First certification season.', 'पहला प्रमाणन सत्र।'],
  ['Next', 'Student Vision 2027: phones and classrooms.', 'स्टूडेंट विज़न 2027: फ़ोन और कक्षाएँ।'],
];

export default function Page() {
  return (
    <Panel id="about">
      <article className="about">
        <p className="kicker">About SVAI &middot; <span lang="hi">हमारे बारे में</span></p>
        <h2>Namaste, we&rsquo;re <em>Silicon Valley AI</em>.</h2>
        <p className="hiline" lang="hi">नमस्ते, हम सिलिकॉन वैली AI हैं।</p>
        <p className="mission">Every student in India deserves a fair, trusted way to prove what they know about AI.</p>
        <p className="hiline" lang="hi">भारत के हर विद्यार्थी को AI में अपना ज्ञान साबित करने का एक निष्पक्ष और भरोसेमंद तरीका मिलना चाहिए।</p>
        <div className="values">{VALUES.map(([h, hh, p, ph]) => (
          <div key={h}><h3>{h} <span lang="hi">{hh}</span></h3><p>{p}</p><p className="hiline" lang="hi">{ph}</p></div>
        ))}</div>

        <section className="aboutsec board">
          <h3 className="sech">Our board &middot; <span lang="hi">हमारा बोर्ड</span></h3>
          <div className="cards">{BOARD.map(([ini, name, role, p, ph, slug]) => (
            <div className="person" key={name}>
              <div className="ini">{ini}</div>
              <b>{name}</b><span className="role">{role}</span>
              <p>{p}</p><p className="hiline" lang="hi">{ph}</p>
              <Link className="cvlink" href={'/about/' + slug}>Read full profile &rarr;</Link>
            </div>
          ))}</div>
        </section>

        <section className="aboutsec two">
          <div>
            <h3 className="sech">Our vision &middot; <span lang="hi">हमारा विज़न</span></h3>
            <p>Start with a certificate. Grow into daily AI learning on students&rsquo; phones and in classrooms, in Hindi and English.</p>
            <p className="hiline" lang="hi">प्रमाणपत्र से शुरुआत। फिर विद्यार्थियों के फ़ोन और कक्षाओं में रोज़ AI की पढ़ाई, हिन्दी और अंग्रेज़ी में।</p>
            <Link className="btn line small" href="/student-vision-2027">See Student Vision 2027 <Arrow /></Link>
          </div>
          <div>
            <h3 className="sech">Our journey &middot; <span lang="hi">हमारी यात्रा</span></h3>
            <ol className="journey">{JOURNEY.map(([d, t, th]) => <li key={d}><b>{d}</b>{t}<span className="hiline" lang="hi">{th}</span></li>)}</ol>
          </div>
        </section>

        <section className="aboutsec">
          <h3 className="sech">Affiliations &middot; <span lang="hi">संबद्धताएँ</span></h3>
          <div className="affs">
            <div><b>Silicon Valley AI</b><span>Trade name of RAD Technology LLC, registered in Wyoming, USA; run from California. <Link className="cvlink" href="/about/company">Company registration &rarr;</Link></span></div>
            <div><b>CBSE AI syllabus</b><span>Tests follow courses 417 (Classes 9 to 10) and 843 (Classes 11 to 12).</span></div>
            <div><b>Season one partner schools</b><span>Named here only with each school&rsquo;s OK.</span></div>
          </div>
          <p className="indep">SVAI tests follow the CBSE syllabus. SVAI is independent and is not part of CBSE. <span lang="hi">SVAI स्वतंत्र है और CBSE का हिस्सा नहीं है।</span></p>
        </section>

        <div className="joinband">
          <div><b>Bring SVAI to your school.</b><span lang="hi">अपने विद्यालय में SVAI लाएँ।</span></div>
          <Link className="btn gold" href="/register-your-school">Register your school <Arrow /></Link>
          <Link className="btn line" href="/contact">Contact us</Link>
        </div>
      </article>
    </Panel>
  );
}
