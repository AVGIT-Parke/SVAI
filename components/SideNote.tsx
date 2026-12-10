'use client';
/* Sidebar for the simple public pages (SV-04, SV-05, SV-06): short help in place of the home menu. */
const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', '#' + id);
};

export default function SideNote({ path }: { path: string }) {
  if (path === '/forgot-password') return (
    <div className="sidehelp">
      <h4>Forgot your password?</h4>
      <ol>
        <li className="now"><b>Type your email</b><span>The one you log in with.</span></li>
        <li className="now"><b>Open our email</b><span>Click the link inside. It works once, for 30 minutes.</span></li>
        <li className="now"><b>Make a new password</b><span>Then log in again.</span></li>
      </ol>
      <p className="sidenote">Students: your teacher resets a lost PIN.</p>
    </div>
  );
  if (path === '/login') return (
    <div className="sidehelp">
      <h4>Logging in</h4>
      <ol>
        <li className="now"><b>Email and password</b><span>The ones you made when you registered.</span></li>
        <li className="now"><b>Type the 6-digit code</b><span>Principals and SVAI: we email a new code every time. No email? Ask SVAI to call you.</span></li>
        <li className="now"><b>Your dashboard opens</b><span>Principals, teachers and SVAI each go to their own.</span></li>
      </ol>
      <p className="sidenote">Draft preview: any password of 8+ letters and any 6 numbers work. Emails with &ldquo;teacher&rdquo; or &ldquo;svai&rdquo; open those areas.</p>
    </div>
  );
  if (path === '/certificate-check') return (
    <div className="sidehelp">
      <h4>Checking a certificate</h4>
      <ol>
        <li className="now"><b>Scan the QR code</b><span>On the certificate. The result shows at once.</span></li>
        <li className="now"><b>Or type the number</b><span>Printed beside the QR code, like SVAI-27-000123.</span></li>
      </ol>
      <p className="sidenote">We show only what is printed on the certificate. No log in needed.</p>
    </div>
  );
  if (path === '/privacy') return (
    <div className="sidehelp sidelist">
      <h4>On this page</h4>
      <ul>
        <li><a href="#privacy" onClick={go('privacy')}>Privacy Policy</a></li>
        <li><a href="#terms" onClick={go('terms')}>Terms of Use</a></li>
        <li><a href="#consent" onClick={go('consent')}>Parent Consent</a></li>
        <li><a href="#data-contact" onClick={go('data-contact')}>Contact for data</a></li>
      </ul>
      <button className="btn line small" onClick={() => print()}>Print</button>
    </div>
  );
  return null;
}
