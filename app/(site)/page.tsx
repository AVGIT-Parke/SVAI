import Link from 'next/link';
import Panel from '@/components/Panel';
import Arrow from '@/components/Arrow';
import SampleCertificate from '@/components/SampleCertificate';
import ReplaySplash from '@/components/ReplaySplash';

/* SV-00 Home (after SV-000 Splash on the first visit) */
export default function Home() {
  return (
    <>
      <Panel id="home" inner="home">
        <div>
          <p className="kicker">CBSE Artificial Intelligence, Classes 9 to 12</p>
          <h1>The AI certificate <em>your students earn at school</em></h1>
          <p className="lead">Silicon Valley AI tests students on the CBSE AI syllabus, on your school&rsquo;s own laptops, with a teacher in the room. Students who pass receive a certificate from California that anyone can check.</p>
          <Link className="btn gold" href="/how-it-works">See how it works <Arrow /></Link>
          <p className="season"><i />First testing season: <b>10 January to 10 February 2027</b></p>
          {/* COMING LATER marker (William 12-13): future feature, not for this season */}
          <p className="later"><span className="latertag">Coming later</span>Testing today. Practice and progress tracking all year, coming soon.</p>
        </div>
        <SampleCertificate />
      </Panel>
      <ReplaySplash />
    </>
  );
}
