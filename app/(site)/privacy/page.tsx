import Panel from '@/components/Panel';

/* SV-06 Privacy and Terms. DRAFT text (SVAI-1B T14 draft v1 + the 12-09 consent line). A lawyer who knows
   Indian and US law must check it before launch. [Gold boxes] are to be filled in. */
const F = ({ children }: { children: React.ReactNode }) => <span className="fill">{children}</span>;

export default function Page() {
  return (
    <Panel id="privacy-terms">
      <article className="legal">
        <span className="tag draft">Draft &middot; to be checked by a lawyer before launch</span>
        <h2>Privacy and <em>Terms</em></h2>
        <p className="intro">How Silicon Valley AI protects student data, and the rules for schools that use SVAI.</p>

        <section id="privacy">
          <h3>Part 1. Privacy Policy</h3>
          <p className="upd">Last updated: <F>date</F></p>
          <h4>1. Who we are</h4>
          <p>Silicon Valley AI (&ldquo;SVAI&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is based in California, USA. We run an AI certification test for students of grades 9 to 12 in CBSE schools in India. For the student data described here, SVAI decides why and how it is used, so under India&rsquo;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) we act as the Data Fiduciary.</p>
          <h4>2. The data we collect</h4>
          <ul>
            <li>About students: name, school badge number, grade and section, school, test date and time slot, test answers, time taken, test result, certificate number, and test-day events (such as leaving the full-screen test).</li>
            <li>About principals, school staff and teachers: name, email, phone number, school, and log in records.</li>
            <li>About schools: school name, address, CBSE affiliation number, invoices and payments.</li>
            <li>From the Contact form: name, email and your message.</li>
          </ul>
          <p>We do not collect students&rsquo; home addresses, photos, dates of birth, phone numbers or emails. Students do not register themselves; their school enters them.</p>
          <h4>3. Why we use it</h4>
          <ul>
            <li>To run the certification test: log in, deliver the test, save answers, and stop cheating.</li>
            <li>To grade the test and give results to the student&rsquo;s school.</li>
            <li>To make certificates and let anyone check that a certificate is real (Check a certificate page).</li>
            <li>To invoice schools and record payments.</li>
            <li>To answer messages and keep the site safe.</li>
          </ul>
          <p>We never sell student data, never use it for advertising, and never track or profile students&rsquo; behaviour beyond what the test needs.</p>
          <h4 id="consent">4. Parent consent (students under 18)</h4>
          <p>Most students are under 18, so the DPDP Act requires verifiable consent from a parent or lawful guardian. The school collects signed parent consent for each student before entering them. When the principal enters students, the principal confirms to SVAI that the school holds this consent for every student listed. SVAI keeps a record of that confirmation.</p>
          <p>Sharing a student&rsquo;s certification with US and international AI companies, for future HR and recruitment reference, happens only with a separate consent for that purpose. It is never a condition of taking the test.</p>
          <p>A parent may withdraw consent at any time by contacting the school or SVAI (section 10). The student then cannot take the test, and we delete their data as described in section 6.</p>
          <h4>5. Who can see the data</h4>
          <ul>
            <li>The student&rsquo;s own school (principal and the teacher running the test session).</li>
            <li>SVAI staff who run the tests.</li>
            <li>Service providers who host or process data for us under contract and only on our instructions: <F>hosting: Vercel</F>, <F>database: Supabase</F>, <F>email: Resend / Google Workspace</F>, <F>payments: EximPe</F>.</li>
            <li>With separate consent only (section 4): US and international AI companies, for HR and recruitment reference, seeing what is printed on the certificate.</li>
            <li>Anyone holding a certificate number can see only what is printed on that certificate.</li>
            <li>Authorities, only if the law requires it.</li>
          </ul>
          <h4>6. How long we keep it</h4>
          <p>We keep test results and certificate records for <F>3</F> years so certificates can be checked, then delete them. Other student data (answers, test-day events, badge numbers) is deleted <F>12 months</F> after the testing season ends. Invoices are kept as long as tax law requires.</p>
          <h4>7. Where the data is stored</h4>
          <p>Data is stored on secure servers in <F>the USA / India</F>. Data may be sent to the USA, where SVAI is based, in line with the DPDP Act and any rules made under it.</p>
          <h4>8. How we protect it</h4>
          <ul>
            <li>All connections use encryption (HTTPS).</li>
            <li>Each school can see only its own students.</li>
            <li>SVAI staff and principals log in with a password plus a one-time code.</li>
            <li>If a data breach happens, we will tell the Data Protection Board of India and the affected schools and parents as the law requires.</li>
          </ul>
          <h4>9. Your rights</h4>
          <p>A student&rsquo;s parent or guardian, or a school, can ask us to see what data we hold, correct it, delete it, or withdraw consent. We will reply within <F>30</F> days. You may also complain to the Data Protection Board of India.</p>
          <h4 id="data-contact">10. Contact for data (grievance officer)</h4>
          <p>Grievance contact: <F>name</F>, Silicon Valley AI, <F>privacy@siliconvalleyai.tech</F>, <F>address</F>. You can also use the <a href="/contact">Contact page</a>.</p>
          <h4>11. Changes</h4>
          <p>If we change this policy, we will change the date at the top and ask principals to agree again at their next log in.</p>
        </section>

        <section id="terms">
          <h3>Part 2. Terms of Use (for schools)</h3>
          <p className="upd">Last updated: <F>date</F></p>
          <h4>1. Agreement</h4>
          <p>By registering a school on the SVAI site, the principal agrees to these terms on behalf of the school.</p>
          <h4>2. Accounts</h4>
          <ul>
            <li>Only principals invited by SVAI can register a school.</li>
            <li>The principal is responsible for every account they create (teachers) and for keeping passwords safe.</li>
            <li>The principal must enter correct student data and must hold signed parent consent for every student entered.</li>
          </ul>
          <h4>3. Fees and payment</h4>
          <ul>
            <li>SVAI emails the school a payment link in Indian rupees after the full student list is sent.</li>
            <li>The fee is <F>&#8377; ____</F> per student (the rupee value of US $50), <F>plus GST if applicable</F>.</li>
            <li>The school collects fees from students and pays SVAI by 5 January 2027 through EximPe (card or bank transfer).</li>
            <li>If payment is not received by that date, the school&rsquo;s tests may not go ahead.</li>
            <li>SVAI does not give refunds. Any refund to a student is a matter for the school.</li>
          </ul>
          <h4>4. Test rules</h4>
          <ul>
            <li>Tests are taken only at school, on computers set up for SVAI, under a teacher&rsquo;s supervision.</li>
            <li>Students must not copy, share, photograph or record test questions.</li>
            <li>SVAI may cancel a result or certificate if cheating is found.</li>
          </ul>
          <h4>5. Results and certificates</h4>
          <ul>
            <li>SVAI releases results to the principal at least 24 hours after the test.</li>
            <li>Certificates carry a QR code and number so anyone can check them on the SVAI site.</li>
            <li>The test questions, the site and the certificates belong to SVAI. Schools may not copy them.</li>
          </ul>
          <h4>6. Liability</h4>
          <p>SVAI works hard to keep the site running, but cannot promise it will never be interrupted (for example by internet problems at a school). If a test is disrupted, SVAI will offer another test time. <F>Limit of liability: to be written by the lawyer.</F></p>
          <h4>7. Law</h4>
          <p>These terms are governed by the laws of <F>India / the State of California, USA</F>, and disputes go to the courts of <F>place</F>.</p>
          <h4>8. Contact</h4>
          <p>Silicon Valley AI, <F>address</F>, wpc@siliconvalleyai.tech</p>
        </section>
      </article>
    </Panel>
  );
}
