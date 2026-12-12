import Panel from '@/components/Panel';
import CertCheck from '@/components/CertCheck';

/* SV-05 Check a certificate. The QR code on every certificate opens this page with its number filled in. */
export default function Page() {
  return (
    <Panel id="certificate-check">
      <div className="reg narrow">
        <div>
          <h2>Check a <em>certificate</em></h2>
          <p className="lead">Every Silicon Valley AI certificate has a number and a QR code. Parents, colleges and employers can see here that it is genuine.</p>
          <p className="hint">Try <b>SVAI-27-000123</b> (valid) or <b>SVAI-27-000999</b> (cancelled). Sample data.</p>
        </div>
        <CertCheck />
      </div>
    </Panel>
  );
}
