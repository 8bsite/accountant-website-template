import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: office, phone, email and hours, plus a booking form in a black panel (placeholders) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="ct wrap grid">
        <div className="ct-copy">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-2 ct-title">Book a free <mark className="m-mark" style={{ '--mark-color': "var(--color-3)", '--mark-delay': "0s" } as CSSProperties} data-8b-motion="mark">twenty minutes</mark>.</h2>
          <p className="m-text">Tell us what the business does and what is worrying you. Your accountant calls back within one working day with a fixed price.</p>
          <dl className="ct-details m-text">
            <div>
              <dt className="m-text-5">Office</dt>
              <dd>3 Tally Wharf, Bristol BS1 0XX</dd>
            </div>
            <div>
              <dt className="m-text-5">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">0117 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@tallyhouse.example">hello@tallyhouse.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Hours</dt>
              <dd>Monday to Friday, 8:30 to 17:30</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
