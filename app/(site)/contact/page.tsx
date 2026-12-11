import Panel from '@/components/Panel';
import ContactForm from '@/components/ContactForm';

/* SV-02 Contact SVAI: anyone can send a message (questions, problems, sales). One full screen, no side menu:
   logos centred at the top, the line background behind everything, gold Home top left. Send returns to Home by itself. */
export default function Contact() {
  return (
    <Panel id="contact" inner="ccontact">
      <div className="clogos">
        <img className="cbadge" src="/img/badge.webp" alt="Silicon Valley AI veena logo" />
        <img className="cbanner" src="/img/banner.webp" alt="Silicon Valley AI" />
      </div>
      <h2>Contact <em>SVAI</em></h2>
      <p className="lead">Questions about testing, a problem with the site, or interested in bringing Silicon Valley AI to your school? Send us a message and we will reply by email.</p>
      <ContactForm />
    </Panel>
  );
}
