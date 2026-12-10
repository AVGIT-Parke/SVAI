import Panel from '@/components/Panel';
import LoginForm from '@/components/LoginForm';

/* SV-03 Log In: one log in for all staff (SVAI, principals, teachers). Students use the Test Log In (STUD-30) at school. */
export default function Page() {
  return (
    <Panel id="login">
      <div className="reg narrow">
        <div>
          <h2>Log <em>in</em></h2>
          <p className="lead">One log in for principals, teachers and SVAI staff. After you log in, you go straight to your own dashboard.</p>
          <p className="lfoot"><a href="/contact">Contact</a><span>·</span><a href="/privacy">Privacy and Terms</a></p>
        </div>
        <LoginForm />
      </div>
    </Panel>
  );
}
