import Panel from '@/components/Panel';
import RegisterForm from '@/components/RegisterForm';

/* SV-01 Principal Registration: three steps (step 1 public, steps 2 and 3 private) */
export default function Register() {
  return (
    <Panel id="register-start">
      <RegisterForm />
    </Panel>
  );
}
