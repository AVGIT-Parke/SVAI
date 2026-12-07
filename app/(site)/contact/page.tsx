import Panel from '@/components/Panel';
import ContactForm from '@/components/ContactForm';

/* SV-02 Contact SVAI: anyone can send a message (questions, problems, sales). One screen, no scrolling. */
export default function Contact() {
  return (
    <Panel id="contact">
      <div className="reg">
        <div>
          <h2>Contact <em>SVAI</em></h2>
          <p className="lead">Questions about testing, a problem with the site, or interested in bringing Silicon Valley AI to your school? Send us a message and we will reply by email.</p>
          <ul className="ticks" style={{ maxWidth: 420 }}>
            <li>Principals: registration, invoices, test dates</li>
            <li>Teachers: test rooms and test day</li>
            <li>Students and parents: certificates and results</li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Panel>
  );
}
