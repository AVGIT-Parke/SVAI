import Panel from '@/components/Panel';
import RegisterForm from '@/components/RegisterForm';

/* SV-01 Principal Registration */
export default function Register() {
  return (
    <Panel id="register-start">
      <div className="reg">
        <div>
          <h2>Register your <em>school</em> here<span className="hi" style={{ fontSize: 22, marginTop: 8 }}>अपने विद्यालय का पंजीकरण यहाँ करें</span></h2>
          <p className="lead">Enter the PIN from your SVAI invitation email and your school&rsquo;s details. We will email you a code to confirm it.</p>
          <ol className="steps3">
            <li className="now">Register<small>Today, about 5 minutes</small></li>
            <li>Confirm your email<small>Enter the code we send you</small></li>
            <li>Add students and test dates<small>From your school dashboard</small></li>
          </ol>
          <p className="onlyinv">Only principals invited by SVAI can register.<span className="hi">केवल SVAI द्वारा आमंत्रित प्रधानाचार्य ही पंजीकरण कर सकते हैं।</span></p>
        </div>
        <RegisterForm />
      </div>
    </Panel>
  );
}
