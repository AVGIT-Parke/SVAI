'use client';
/* Sidebar for the simple public pages (SV-04, SV-05, SV-06): short help in place of the home menu. */
const go = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', '#' + id);
};

export default function SideNote({ path }: { path: string }) {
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
