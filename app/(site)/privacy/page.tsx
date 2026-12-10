import Panel from '@/components/Panel';
import Link from 'next/link';

/* SV-06 Privacy and Terms: William's text (26-12-10 Privacy Policy.docx), word for word. Scrolls: the page can be long.
   A lawyer who knows Indian and US law should check it before launch. */
export default function Page() {
  return (
    <Panel id="privacy-terms">
      <article className="legal">
        <h2>Privacy and <em>Terms</em></h2>
        <p className="intro">How Silicon Valley AI protects personal data, and the rules for using the SVAI testing platform.</p>

        <section id="privacy">
          <h3>Privacy Policy (Notice &amp; Consent)</h3>
          <p>&ldquo;We collect your name, email address, and learning progress to create your account and deliver courses. You can withdraw your consent at any time in Account &gt; Privacy Settings&mdash;withdrawing consent stops future processing for those purposes and is just as simple as signing up. You also have rights to access, correct, or erase your personal data, and to nominate someone to manage your rights if needed. If an issue isn&rsquo;t resolved by our grievance team, you may complain to the Data Protection Board of India.&rdquo;</p>
          <p>At no time does SVAI hand out personal information. The only accessible information to the public or the student is their certificate and the certificate&rsquo;s status.</p>
        </section>

        <section id="terms">
          <h3>Terms of Use</h3>
          <p>By using the SVAI testing platform, you agree to use the platform lawfully and not upload others&rsquo; personal data without authorization. Our handling of your personal data is governed by our Privacy Policy and India&rsquo;s Digital Personal Data Protection Act, 2025, rather than implied acceptance through these Terms. If you violate these Terms or applicable law, we may suspend or terminate your account in line with our policies.</p>
        </section>

        <section id="consent">
          <h3>Parent Consent (Under 18)</h3>
          <p>If a user is under 18, account creation or deletion is under the auspices of the school. It is the school&rsquo;s responsibility to obtain permission from a parent or legal guardian. Registration of students implies said permission has been obtained.</p>
          <p>SVAI does not track children for behavioral profiling or serve targeted advertisements to minor accounts. Parents can review or withdraw consent and request data erasure anytime.</p>
        </section>

        <section id="data-contact">
          <h3>Contact for Data (Questions &amp; Grievance Redressal)</h3>
          <p>Questions about how we process your personal data or requests to access, correct, erase, or withdraw consent: <a href="mailto:svaiprivacy@siliconvalleyai.com">svaiprivacy@siliconvalleyai.com</a> or simply press the <Link href="/contact">contact button</Link> on the home page. SVAI will respond within 24 hours.</p>
        </section>
      </article>
    </Panel>
  );
}
