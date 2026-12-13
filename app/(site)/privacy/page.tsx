import Panel from '@/components/Panel';
import Link from 'next/link';

/* SV-06 Privacy and Terms: William's text (26-12-10) with the changes he chose (SVAI-7A2 T9). Scrolls: the page can be long.
   A lawyer who knows Indian and US law should check it before launch. */
export default function Page() {
  return (
    <Panel id="privacy-terms">
      <article className="legal">
        <h2>Privacy and <em>Terms</em></h2>
        <p className="intro">How Silicon Valley AI (the trade name of RAD Technology LLC, a Wyoming company) protects personal data, and the rules for using the SVAI testing platform.</p>
        <p className="upd">Last updated: 10 December 2026</p>

        <section id="privacy">
          <h3>Privacy Policy (Notice &amp; Consent)</h3>
          <p>&ldquo;We collect your name, email address, and (for students) school, badge number, class, test answers, test result and certificate number to create your account, run the SVAI test and issue your certificate. You can withdraw your consent at any time by emailing us, through the Contact page, or (for students) through your school&mdash;withdrawing consent stops future processing for those purposes and is just as simple as signing up. You also have rights to access, correct, or erase your personal data, and to nominate someone to manage your rights if needed. If an issue isn&rsquo;t resolved by our grievance team, you may complain to the Data Protection Board of India.&rdquo;</p>
          <p>At no time does SVAI sell or hand out personal information, except:</p>
          <ul>
            <li>to the student&rsquo;s own school (the principal and the teacher running the test);</li>
            <li>to companies that host or process data for us under contract and only on our instructions (our website host, database and email service);</li>
            <li>to authorities, when the law requires it;</li>
            <li>and, only when the separate consent box has been ticked for that student, to share the student&rsquo;s certificate with US and international AI companies for HR and recruitment reference. Without that tick, nothing is shared.</li>
          </ul>
          <p>Apart from this, the only accessible information to the public or the student is their certificate and the certificate&rsquo;s status.</p>
          <p><b>Where the data is stored.</b> SVAI is based in California, so personal data is stored on secure servers in the USA.</p>
          <p><b>How long we keep it.</b> Records are kept for 10 years, so certificates can be checked, and then deleted.</p>
          <p><b>How we protect it.</b> All connections are encrypted, and each school can see only its own students. If a data breach happens, we will tell the Data Protection Board of India and the affected schools and parents.</p>
        </section>

        <section id="terms">
          <h3>Terms of Use</h3>
          <p>By using the SVAI testing platform, you agree to use the platform lawfully and not upload others&rsquo; personal data without authorization. Our handling of your personal data is governed by our Privacy Policy and India&rsquo;s Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, rather than implied acceptance through these Terms. If you violate these Terms or applicable law, we may suspend or terminate your account in line with our policies.</p>
        </section>

        <section id="consent">
          <h3>Parent Consent (Under 18)</h3>
          <p>If a user is under 18, account creation or deletion is under the auspices of the school. It is the school&rsquo;s responsibility to obtain verifiable permission from a parent or legal guardian. When the principal enters students, the principal confirms to SVAI, by ticking a box, that the school holds this permission for every student listed, and SVAI keeps a record of that confirmation.</p>
          <p>SVAI does not track children for behavioral profiling or serve targeted advertisements to minor accounts. Parents can review or withdraw consent and request data erasure anytime, through their child&rsquo;s school or by contacting SVAI (below).</p>
        </section>

        <section id="data-contact">
          <h3>Contact for Data (Questions &amp; Grievance Redressal)</h3>
          <p>Questions about how we process your personal data or requests to access, correct, erase, or withdraw consent: <a href="mailto:svaiprivacy@siliconvalleyai.tech">svaiprivacy@siliconvalleyai.tech</a> or simply press the <Link href="/contact">contact button</Link> on the home page. SVAI will confirm that we received your request within 24 hours, and answer it as soon as possible.</p>
          <p>Person responsible for data questions: the Privacy and Grievance Officer, Silicon Valley AI (RAD Technology LLC), California, USA.</p>
        </section>
      </article>
    </Panel>
  );
}
