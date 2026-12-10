import Panel from '@/components/Panel';
import ForgotForm from '@/components/ForgotForm';

/* SV-04 Reset your password (staff: SVAI, principals, teachers). One small card that changes in place. */
export default function Page() {
  return (
    <Panel id="forgot-password">
      <div className="reg narrow">
        <div>
          <h2>Reset your <em>password</em></h2>
          <p className="lead">For principals, teachers and SVAI staff. We email you a link to make a new password.</p>
        </div>
        <ForgotForm />
      </div>
    </Panel>
  );
}
