import Link from 'next/link';
import Panel from '@/components/Panel';

/* SV-08e Company registration (first build 12-12). Opened from About > Affiliations.
   William 12-12: Silicon Valley AI is a trade name of RAD Technology LLC (Wyoming). For now only the
   Certificate of Good Standing is shown; Articles of Organization and filing information can be added later. */
const FACTS: [string, string][] = [
  ['Legal name', 'RAD Technology LLC'],
  ['Trading as', 'Silicon Valley AI'],
  ['Type', 'Limited Liability Company'],
  ['Registered in', 'State of Wyoming, USA'],
  ['Formed', '31 March 2023'],
  ['Entity ID', '2023-001247150'],
  ['Status', 'In good standing (certificate dated 12 December 2026)'],
];
const PDF = '/docs/RAD-Technology-LLC-Certificate-of-Good-Standing.pdf';

export default function Page() {
  return (
    <Panel id="company">
      <article className="coreg">
        <div className="coregtext">
          <Link className="cvback" href="/about">&larr; Back to About</Link>
          <h2>Company <em>registration</em></h2>
          <p className="hiline" lang="hi">कंपनी पंजीकरण</p>
          <p className="corelead">Silicon Valley AI is the trade name of RAD Technology LLC, a company registered in the State of Wyoming, USA, and run from California.</p>
          <dl className="cofacts">{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="corebtns">
            <a className="btn gold small" href={PDF} target="_blank" rel="noopener">Open the certificate (PDF)</a>
          </div>
          <p className="coverify">Anyone can check this certificate on the Wyoming Secretary of State website, <a href="https://wyobiz.wyo.gov" target="_blank" rel="noopener">wyobiz.wyo.gov</a>, under Validate Certificate. Certificate ID 118577731.</p>
        </div>
        <a className="coimg" href={PDF} target="_blank" rel="noopener" aria-label="Open the Certificate of Good Standing (PDF)">
          <img src="/img/cert-good-standing.webp" alt="State of Wyoming Certificate of Good Standing for RAD Technology LLC" />
        </a>
      </article>
    </Panel>
  );
}
