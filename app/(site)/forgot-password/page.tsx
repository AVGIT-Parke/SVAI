import Panel from '@/components/Panel';
import ForgotForm from '@/components/ForgotForm';

/* SV-04 Forgot Password (principals, teachers, SVAI). Same look as SV-02 / SV-03: no side menu, logos centred, gold Home top left.
   4 screens in one card: SV-04a email, SV-04b check your email, SV-04c new password (from the email link), SV-04d saved. */
export default function Page() {
  return (
    <Panel id="forgot-password" inner="ccontact clogin cforgot">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Reset your <em>password</em></h2>
      <ForgotForm />
    </Panel>
  );
}
