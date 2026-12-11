'use client';

import { useState, type FormEvent } from 'react';

/** The contact form: submitted valid, it clears itself and shows the thank-you line. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    form.reset();
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" action="#" aria-label="Write to the studio" onSubmit={onSubmit}>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-name">Name</label>
        <input id="contact-name" className="m-field" name="name" autoComplete="name" required />
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-email">Email</label>
        <input id="contact-email" className="m-field" type="email" name="email" autoComplete="email" required />
      </div>
      <div className="contact__field">
        <label className="m-text-4" htmlFor="contact-message">What are you printing?</label>
        <textarea id="contact-message" className="m-field" name="message" rows={4} />
      </div>
      {" "}
      <button className="m-btn contact__send" type="submit">
        <span className="m-btn__label">Send</span>
      </button>
      {" "}
      <p className="contact__status" role="status" data-sent="" hidden={!sent}>Thank you. We answer within a working day.</p>
    </form>
  );
}
