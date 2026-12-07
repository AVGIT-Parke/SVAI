/* Light HTML drawing of the certificate (no photo), shown on Home */
function sawPath() {
  let d = '';
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2, r = i % 2 ? 40 : 45; d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(2) + ' ' + (Math.sin(a) * r).toFixed(2); }
  return d + 'Z';
}
function qrCells() {
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const cells: [number, number][] = [];
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue; if (r() < 0.5) cells.push([x, y]); }
  return cells;
}
const Finder = ({ x, y }: { x: number; y: number }) => (<><rect x={x} y={y} width="7" height="7" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" /></>);

export default function SampleCertificate() {
  return (
    <div className="cert" aria-label="Sample certificate">
      <span className="sample">Sample</span>
      <div className="head"><img src="/img/badge.webp" alt="" /><div><small>CERTIFICATE OF EXCELLENCE</small><b>Silicon Valley AI</b></div></div>
      <div className="tri" />
      <p className="t">This certifies that</p>
      <p className="name">Ananya Sharma</p>
      <p className="what">has passed the <b>Artificial Intelligence (CBSE 417)</b> examination, Class 10, February 2027.</p>
      <div className="foot">
        <div>
          <svg className="sigline" viewBox="0 0 140 26" aria-hidden="true"><path d="M4 18 C14 4 20 4 22 14 S30 22 36 10 S46 4 48 16 S60 20 66 12 C74 4 80 20 92 14 S110 6 136 12" fill="none" stroke="#0b1033" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <div className="sig">Director, Silicon Valley AI<br />California, USA</div>
        </div>
        <svg className="seal" viewBox="-50 -50 100 100" aria-hidden="true">
          <defs>
            <radialGradient id="g" cx=".35" cy=".3"><stop offset="0" stopColor="#fbe9a6" /><stop offset=".55" stopColor="#d4af37" /><stop offset="1" stopColor="#8e6c17" /></radialGradient>
            <linearGradient id="sh" x1="0" x2="1"><stop offset=".35" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".55" /><stop offset=".65" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <clipPath id="sc"><circle r="40" /></clipPath>
          </defs>
          <path d={sawPath()} fill="url(#g)" /><circle r="40" fill="url(#g)" />
          <g clipPath="url(#sc)"><rect className="shine" x="-60" y="-60" width="120" height="120" fill="url(#sh)" /></g>
          <circle r="33" fill="none" stroke="#fffdf7" strokeWidth="1.5" strokeDasharray="2 3" />
          <text y="-2" textAnchor="middle" fontFamily="Georgia" fontSize="15" fill="#0b1033">SVAI</text>
          <text y="13" textAnchor="middle" fontFamily="Georgia" fontSize="7.5" letterSpacing="1" fill="#0b1033">CERTIFIED</text>
        </svg>
        <svg className="qr" viewBox="0 0 21 21" aria-label="QR code to check this certificate" shapeRendering="crispEdges">
          <rect width="21" height="21" fill="#fff" />
          <g fill="#0b1033">{qrCells().map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="1" height="1" />)}<Finder x={0} y={0} /><Finder x={14} y={0} /><Finder x={0} y={14} /></g>
        </svg>
      </div>
    </div>
  );
}
