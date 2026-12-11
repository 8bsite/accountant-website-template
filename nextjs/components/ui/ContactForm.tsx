'use client';

import { useState, type CSSProperties, type FormEvent } from 'react';

/**
 * The booking form. It only checks the fields and shows the thank-you line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSent(true);
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" onSubmit={submit}>
      <div className="ct-pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone, if you prefer a call</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" />
      </label>
      {" "}
      <fieldset className="ct-choices">
        <legend className="m-text-5">What do you need?</legend>
        {" "}
        <label className="ct-choice" style={{ '--choice-color': "var(--color-3)" } as CSSProperties}><input type="checkbox" name="need" defaultValue="bookkeeping" />Bookkeeping</label>
        {" "}
        <label className="ct-choice" style={{ '--choice-color': "var(--color-5)" } as CSSProperties}><input type="checkbox" name="need" defaultValue="tax" />Tax returns</label>
        {" "}
        <label className="ct-choice" style={{ '--choice-color': "var(--color-4)" } as CSSProperties}><input type="checkbox" name="need" defaultValue="payroll" />Payroll</label>
      </fieldset>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What does the business do?</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn-2" type="submit" disabled={sent}>
        <span className="m-btn-2__label">Book my free call</span>
        <span className="m-btn-2__icon" aria-hidden="true">+</span>
      </button>
      {" "}
      <p className="ct-note m-text-6">We only use your details to call you back.</p>
      <p className="ct-status" role="status" hidden={!sent}>Thank you. Your accountant will call within one working day.</p>
    </form>
  );
}
