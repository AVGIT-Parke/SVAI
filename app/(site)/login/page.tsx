import Panel from '@/components/Panel';
import LoginForm from '@/components/LoginForm';

/* SV-03 Log In: one page for everyone. No side menu (like SV-02): logos centred, gold Home top left.
   Four boxes, then a sub-screen for each: SV-03a Principal, SV-03b Teacher, SV-03c Student (to STUD-30), SV-03d SVAI. */
export default function Page() {
  return (
    <Panel id="login" inner="ccontact clogin">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Log <em>in</em></h2>
      <p className="lead">Who are you? Choose your box.</p>
      <LoginForm />
    </Panel>
  );
}
