import ContactForm from '@/components/ui/ContactForm';

/** contact: address, opening hours, email, phone and a contact form (placeholders), four drums across the foot (animation: scene:contact-landing) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap grid contact__grid">
        <div className="contact__copy">
          <h2 id="contact-title" className="m-text-2" data-8b-motion="register">Bring a file. Leave with a stack.</h2>
          <dl className="contact__details" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-4">Studio</dt>
              <dd>Unit 4, Inkwell Yard Works<br />Sheffield S0 0AA</dd>
            </div>
            <div>
              <dt className="m-text-4">Open</dt>
              <dd>Tuesday to Friday 10–6<br />Saturday 11–4</dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@dotdrum.example">hello@dotdrum.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
        <div className="contact__lanes lanes" aria-hidden="true">
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__disc m-disc" />
            </div>
          </div>
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__disc m-disc" />
            </div>
          </div>
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__disc m-disc" />
            </div>
          </div>
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__disc m-disc" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
