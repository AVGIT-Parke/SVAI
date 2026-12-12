import Panel from '@/components/Panel';
import AlignedStart from '@/components/AlignedStart';

export default function RegisterYourSchool() {
  return (
    <Panel id="register">
      <h2>Register your <em>school</em></h2>
      <p className="intro">Principals register once. It takes about ten minutes, and you can add students later. Have these ready:</p>
      <ul className="ticks" style={{ maxWidth: 720, marginBottom: 34 }}>
        <li>Your school&rsquo;s name, address and CBSE affiliation number</li>
        <li>Your own email address and mobile number</li>
        <li>About how many students will test, and in which classes</li>
      </ul>
      <AlignedStart />
    </Panel>
  );
}
